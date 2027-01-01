#requires -Version 7.4
$ErrorActionPreference = 'Stop'
$tool = Join-Path $PSScriptRoot Compare-ChromeInventory.ps1
$c = Join-Path $PSScriptRoot fictional-samples/sample-chromeos-export.csv
$u = Join-Path $PSScriptRoot fictional-samples/sample-unifi-clients.csv
$tmp = [IO.Directory]::CreateTempSubdirectory().FullName
try {
    $before = (Get-FileHash $c,$u).Hash -join ','
    $run = & $tool $c $u $tmp
    $files = @(Get-ChildItem "$PSScriptRoot/expected-results/expected-*.csv")
    if ($files.Count -ne 5) { throw 'Missing fixtures' }
    foreach ($file in $files) {
        $name = $file.Name.Substring(9)
        $expected = @(Import-Csv $file.FullName)
        $actual = @(Import-Csv "$run/$name")
        if ((ConvertTo-Json $actual -Compress) -cne (ConvertTo-Json $expected -Compress)) { throw "Mismatch in $name" }
        "PASS $name ($($actual.Count) rows)"
    }
    if ((Get-FileHash $c,$u).Hash -join ',' -ne $before) { throw 'Input changed' }
    if (!(Select-String -Path "$run/run.log" -Pattern 'Live changes made: 0')) { throw 'Missing audit line' }
    $one = @(Import-Csv $c)[0]
    $one.ethernetMacAddress = 'BAD'
    $one | Export-Csv "$tmp/c.csv" -Encoding Unicode
    $two = @(Import-Csv $u)[0,1]
    $two[1].'MAC Address' = 'invalid'
    $two | Export-Csv "$tmp/u.csv" -Encoding BigEndianUnicode
    $second = & $tool "$tmp/c.csv" "$tmp/u.csv" $tmp
    if (@(Import-Csv "$second/invalid-addresses.csv").Count -ne 2) { throw 'Invalid address handling' }
    if ((Import-Csv "$second/devices.csv").result -ne 'NAME_SUGGESTED') { throw 'Valid adapter lost' }
    if (@(Import-Csv "$second/duplicates.csv").Count) { throw 'Unexpected duplicate' }
    "PASS UTF-16 LE and BE, malformed addresses, valid alternate adapter, empty duplicate report"
    'Name,Vendor','Chromebook,Example' | Set-Content "$tmp/u.csv"
    try {
        & $tool $c "$tmp/u.csv" $tmp
        throw 'Accepted missing header'
    } catch { if ($_.Exception.Message -notlike '*missing column*MAC Address*') {throw} }
    'PASS missing header, input integrity and audit line'
} finally { Remove-Item -LiteralPath $tmp -Recurse -Force }
