# ChromeOS and UniFi inventory comparison

This PowerShell 7.4+ reference implementation compares two local CSV exports. It writes suggestions and an audit log to a unique subdirectory of OutputRoot. No modules, credentials, API, GAM installation or controller access are needed. There is no apply mode.

## Try the fictional dataset

From this directory in PowerShell, run

```powershell
./Test-ChromeInventory.ps1
$run = ./Compare-ChromeInventory.ps1 -ChromeCsv ./fictional-samples/sample-chromeos-export.csv -UniFiCsv ./fictional-samples/sample-unifi-clients.csv -OutputRoot ./reports
Import-Csv "$run/summary.csv" | Format-Table
Import-Csv "$run/unifi-entries.csv" | Where-Object result -eq NAME_SUGGESTED
Get-Content "$run/run.log"
```

The test script uses a temporary directory. It checks every field of five expected reports plus invalid addresses, alternative adapters, empty duplicate output, missing headers, UTF-16, input integrity and the audit line. The sample has 15 device records and 13 client entries. Five suggestions cover four devices because one has two adapters.

## Prepare local inputs

Use the two fictional CSVs as column templates. Retain the header row and replace the data. Supply at least one row per file in UTF-8 or UTF-16. Export one row per device with a unique deviceId and serialNumber. Use ISO 8601 timestamps with an offset. Map client fields to Name, MAC Address and Vendor before running. This is a normalized input layout, not a promise about any vendor's current export format.

Keep real exports, reports and logs outside public repositories. Use local storage and restrict access. Reports preserve input strings. Import CSV fields as text in a spreadsheet to avoid formula execution or loss of leading zeros.

## How to read a run

1. Read run.log for completion, UTC timestamps, input filenames, SHA-256 hashes and counts. Discard partial results if the run failed.
2. Review id-corrections.csv for formatting only. Spaces and case do not distinguish IDs. Only a letters-dash-digits pattern gets a new display format.
3. Review duplicates.csv. Blank IDs and records marked [RETIRED] or in a Retired OU are excluded from active groups. A sync after the newer enrollment means REVIEW. Missing dates, tied enrollments and groups larger than two need review too. Larger groups compare each extra record with the first sorted record. A likely replacement still needs human confirmation.
4. Inspect invalid-addresses.csv and shared-addresses.csv. An ambiguous address never supplies a match. A different, unique adapter can still match. Device counts treat each input record as one device.
5. In unifi-entries.csv only NAME_SUGGESTED proposes normalizedAssetId as a name. Eligible names are blank, Chromebook, Linux PC or the entry's own MAC. Existing specific names need review. Even a unique match may be a reused adapter.
6. devices.csv prioritizes blank, retired and duplicate status before match results. For multiple matches a suggestion takes priority over a specific name, then an existing match. Check individual entries before making a decision. NOT_IN_UNIFI means no unambiguous match for an eligible record with a valid address.
7. summary.csv separates entries and devices. The run never modifies the inputs or any live system.

## Authorship

Jacob Engel defined the reporting scope. Claude prepared fictional fixtures and expected reports and wrote most of the earlier workflow scripts. OpenAI Codex wrote this standalone implementation and its tests. This is a new example for local review, not the original production code.
