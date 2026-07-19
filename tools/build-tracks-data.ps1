$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$csvPath = Join-Path $root "data\tracks.csv"
$outputPath = Join-Path $root "js\tracks-data.js"

$stream = [System.IO.FileStream]::new(
  $csvPath,
  [System.IO.FileMode]::Open,
  [System.IO.FileAccess]::Read,
  [System.IO.FileShare]::ReadWrite
)
try {
  $reader = [System.IO.StreamReader]::new($stream, [System.Text.UTF8Encoding]::new($false), $true)
  try {
    $csv = $reader.ReadToEnd()
  }
  finally {
    $reader.Dispose()
  }
}
finally {
  $stream.Dispose()
}
$json = ConvertTo-Json $csv -Compress
$content = "window.TRACKS_CSV = $json;`r`n"
[System.IO.File]::WriteAllText($outputPath, $content, [System.Text.UTF8Encoding]::new($false))

Write-Host "Updated js/tracks-data.js"
