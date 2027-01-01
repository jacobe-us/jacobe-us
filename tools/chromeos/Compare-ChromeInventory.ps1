#requires -Version 7.4
[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$ChromeCsv,
    [Parameter(Mandatory)][string]$UniFiCsv,
    [string]$OutputRoot = './reports'
)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest

function Get-LocalPath([string]$Path) {
    $full = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($Path)
    if ($full -match '^[\\/]{2}' -or $Path -match '://') { throw 'Use local filesystem paths only.' }
    return $full
}
$run = Join-Path (Get-LocalPath $OutputRoot) ("run-" + [guid]::NewGuid().ToString('N'))
[void][IO.Directory]::CreateDirectory($run)
function Write-RunLog($Line) {
    Add-Content -LiteralPath (Join-Path $run 'run.log') -Value $Line -Encoding utf8
}
function Read-Inventory($Path, $Columns) {
    $file = Get-LocalPath $Path
    $bytes = [IO.File]::ReadAllBytes($file)
    $hash = [Convert]::ToHexString([Security.Cryptography.SHA256]::HashData($bytes))
    Write-RunLog "$([IO.Path]::GetFileName($file)) SHA256 $hash"
    $enc = [Text.UTF8Encoding]::new($false,$true)
    if ($bytes.Length -ge 2) {
        if ($bytes[0] -eq 255 -or $bytes[1] -eq 0) { $enc = [Text.Encoding]::Unicode }
        elseif ($bytes[0] -eq 254 -or $bytes[0] -eq 0) { $enc = [Text.Encoding]::BigEndianUnicode }
    }
    $csv = $enc.GetString($bytes).TrimStart([char]0xfeff)
    $rows = @($csv | ConvertFrom-Csv)
    if (!$rows.Count) { throw "$file needs headers and at least one data row." }
    foreach ($column in $Columns.Split(',')) {
        if ($column -notin $rows[0].PSObject.Properties.Name) { throw "$file missing column '$column'." }
    }
    return $rows
}
function ConvertTo-Address([string]$Mac) {
    $v = $Mac.Trim().ToLowerInvariant()
    if ($v -match '^([a-f0-9]{12}|([a-f0-9]{2}[:-]){5}[a-f0-9]{2}|([a-f0-9]{4}\.){2}[a-f0-9]{4})$') {
        return ($v -replace '[:.\-]','')
    }
    return ''
}
function Get-Timestamp($Value) {
    $stamp = [datetimeoffset]::MinValue
    if ([datetimeoffset]::TryParse($Value,[cultureinfo]::InvariantCulture,[Globalization.DateTimeStyles]::AssumeUniversal,[ref]$stamp)) {
        return $stamp.UtcDateTime
    }
}
function Write-Report($Name,$Header,$Rows) {
    $file = Join-Path $run "$Name.csv"
    if (@($Rows).Count) {
        $Rows | Export-Csv -LiteralPath $file -NoTypeInformation -Encoding utf8
    } else { Set-Content -LiteralPath $file -Value $Header }
    foreach ($group in ($Rows | Group-Object result -ErrorAction SilentlyContinue)) {
        if ($group.Name) { Write-RunLog "$Name $($group.Name) $($group.Count)" }
    }
}

Write-RunLog "Start $([datetime]::UtcNow.ToString('o'))"
try {
    $chrome = @(Read-Inventory $ChromeCsv 'deviceId,serialNumber,annotatedAssetId,macAddress,ethernetMacAddress,orgUnitPath,lastSync,lastEnrollmentTime')
    $clients = @(Read-Inventory $UniFiCsv 'Name,MAC Address,Vendor')
    $owners = @{}
    $bad = [Collections.Generic.List[object]]::new()
    $fixes = [Collections.Generic.List[object]]::new()
    # Keep all owners of each address. A second owner makes the address ambiguous.
    $records = @(foreach ($row in $chrome) {
        $id = [string]$row.annotatedAssetId
        $key = ($id -replace '\s','').ToUpperInvariant()
        $label = $id
        if ($key -cmatch '^([A-Z]+)-(\d+)$') {
            $label = "$($Matches[1]) - $($Matches[2])"
            if ($id -cne $label) {
                $fixes.Add([pscustomobject]@{serialNumber=$row.serialNumber;oldAssetId=$id;suggestedAssetId=$label})
            }
        }
        $state = if (!$key) {'BLANK_ASSET_ID'} elseif ($key.StartsWith('[RETIRED]') -or $row.orgUnitPath -match '/Retired/?$') {'RETIRED_RECORD'} else {'OK'}
        $record = [pscustomobject]@{row=$row;key=$key;label=$label;state=$state;addresses=@{};hits=@();invalid=$false}
        foreach ($adapter in 'wifi','ethernet') {
            $raw = if ($adapter -eq 'wifi') {$row.macAddress} else {$row.ethernetMacAddress}
            if ([string]::IsNullOrWhiteSpace($raw)) { continue }
            $mac = ConvertTo-Address $raw
            if (!$mac) {
                $record.invalid = $true
                $bad.Add([pscustomobject]@{source='ChromeOS';record=$row.serialNumber;adapter=$adapter;value=$raw;result='INVALID_ADDRESS'})
            } elseif (!$record.addresses.ContainsKey($mac)) {
                $record.addresses[$mac] = $adapter
                if (!$owners.ContainsKey($mac)) { $owners[$mac] = @() }
                $owners[$mac] += $record
            }
        }
        $record
    })
    $groups = @($records | Where-Object state -eq OK | Group-Object key | Where-Object Count -gt 1)
    $duplicates = @(foreach ($group in $groups) {
        foreach ($r in $group.Group) { $r.state = 'DUPLICATE_ASSET_ID' }
        $sorted = @($group.Group | Sort-Object { Get-Timestamp $_.row.lastEnrollmentTime })
        $first = Get-Timestamp $sorted[0].row.lastEnrollmentTime
        for ($i=1; $i -lt $sorted.Count; $i++) {
            $old = $sorted[0].row
            $new = $sorted[$i].row
            $sync = Get-Timestamp $old.lastSync
            $enroll = Get-Timestamp $new.lastEnrollmentTime
            $result = 'REVIEW'
            $reason = 'Check group size and timestamps manually'
            if ($sorted.Count -eq 2 -and $first -and $sync -and $enroll -and $first -lt $enroll) {
                if ($sync -gt $enroll) { $reason = 'Older device synced after the newer one was enrolled' }
                else {
                    $result = 'LIKELY_REPLACEMENT'
                    $reason = if ($sync -eq $enroll) {'Sync coincided with enrollment'} else {'Older device stopped syncing before the newer one was enrolled'}
                }
            }
            [pscustomobject]@{normalizedAssetId=$sorted[0].label;olderSerial=$old.serialNumber;newerSerial=$new.serialNumber
                olderLastSync=$(if ($sync) {$sync.ToString('yyyy-MM-dd')});newerLastEnrolled=$(if ($enroll) {$enroll.ToString('yyyy-MM-dd')})
                result=$result;reason=$reason}
        }
    })
    $entries = @(foreach ($client in $clients) {
        $mac = ConvertTo-Address $client.'MAC Address'
        $name = [string]$client.Name
        $serial = $adapter = $label = ''
        $result = 'NO_CHROMEOS_MATCH'
        if (!$mac) {
            $result = 'INVALID_ADDRESS'
            $bad.Add([pscustomobject]@{source='UniFi';record=$name;adapter='';value=$client.'MAC Address';result=$result})
        } elseif ($owners.ContainsKey($mac)) {
            $found = @($owners[$mac])
            $serial = ($found | ForEach-Object {$_.row.serialNumber}) -join ';'
            $adapter = ($found | ForEach-Object {$_.addresses[$mac]} | Sort-Object -Unique) -join ';'
            if ($found.Count -gt 1) { $result = 'SHARED_ADDRESS_REVIEW' }
            else {
                $r = $found[0]
                $label = $r.label
                $result = if ($r.state -ne 'OK') {$r.state}
                    elseif ($name -eq $label) {'ALREADY_MATCHES'}
                    elseif ($name.Trim() -in '','Chromebook','Linux PC' -or (ConvertTo-Address $name) -eq $mac) {'NAME_SUGGESTED'}
                    else {'SPECIFIC_NAME_REVIEW'}
                $r.hits += $result
            }
        }
        [pscustomobject]@{macAddress=$mac;currentName=$name;matchedSerial=$serial;adapter=$adapter;normalizedAssetId=$label;result=$result}
    })
    $devices = @(foreach ($r in $records) {
        $result = if ($r.state -ne 'OK') {$r.state}
            elseif ('NAME_SUGGESTED' -in $r.hits) {'NAME_SUGGESTED'}
            elseif ('SPECIFIC_NAME_REVIEW' -in $r.hits) {'SPECIFIC_NAME_REVIEW'}
            elseif ($r.hits.Count) {'ALREADY_MATCHES'}
            elseif ($r.addresses.Count) {'NOT_IN_UNIFI'}
            elseif ($r.invalid) {'INVALID_ADDRESS'}
            else {'MISSING_ADDRESS'}
        [pscustomobject]@{serialNumber=$r.row.serialNumber;normalizedAssetId=$r.label;unifiEntriesMatched=$r.hits.Count;result=$result}
    })
    $shared = @(foreach ($mac in ($owners.Keys | Sort-Object)) {
        if (@($owners[$mac]).Count -gt 1) {
            [pscustomobject]@{macAddress=$mac;serials=(($owners[$mac] | ForEach-Object {$_.row.serialNumber}) -join ';');result='SHARED_ADDRESS_REVIEW'}
        }
    })
    $counts = [ordered]@{
        'ChromeOS records'=$records.Count
        'UniFi entries'=$entries.Count
        'Duplicate asset IDs'=$groups.Count
        'Devices sharing an asset ID'=@($records | Where-Object state -eq DUPLICATE_ASSET_ID).Count
        'Asset ID corrections suggested'=$fixes.Count
        'UniFi entries with a suggested name'=@($entries | Where-Object result -eq NAME_SUGGESTED).Count
        'Devices behind those entries'=@($devices | Where-Object result -eq NAME_SUGGESTED).Count
        'Shared addresses'=$shared.Count
        'Devices with no address'=@($records | Where-Object {!$_.addresses.Count -and !$_.invalid}).Count
        'Devices with an address but not in UniFi'=@($devices | Where-Object result -eq NOT_IN_UNIFI).Count
        'Live changes made'=0
    }
    $summary = foreach ($k in $counts.Keys) {
        Write-RunLog "${k}: $($counts[$k])"
        [pscustomobject]@{measure=$k;count=$counts[$k]}
    }
    Write-Report devices '' $devices
    Write-Report unifi-entries '' $entries
    Write-Report duplicates 'normalizedAssetId,olderSerial,newerSerial,olderLastSync,newerLastEnrolled,result,reason' $duplicates
    Write-Report id-corrections 'serialNumber,oldAssetId,suggestedAssetId' $fixes.ToArray()
    Write-Report invalid-addresses 'source,record,adapter,value,result' $bad.ToArray()
    Write-Report shared-addresses 'macAddress,serials,result' $shared
    Write-Report summary '' $summary
    Write-RunLog 'Status OK'
    $run
} catch {
    Write-RunLog "Failed $($_.Exception.Message) | Live changes made: 0"
    throw
} finally { Write-RunLog "End $([datetime]::UtcNow.ToString('o'))" }
