$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$path = Join-Path $root "data\tracks.csv"
$rows = Import-Csv -LiteralPath $path
$headers = @("id","publish","homeOrder","pickOrder","pickStart","pickEnd","artist","title","studentReview","musicOrigin","genre","vocalType","region","audioURL","externalURL","officialSiteURL","coverImage","vibeEnergetic","vibeMelancholy","vibeCool","vibeFocus","vibeRelax","publishedAt")

function Normalize-Date([string]$value) {
  if ([string]::IsNullOrWhiteSpace($value)) { return "" }
  $date = [datetime]::MinValue
  if ([datetime]::TryParse($value, [ref]$date)) { return $date.ToString("yyyy-MM-dd") }
  return $value
}

$output = foreach ($row in $rows) {
  $item = [ordered]@{}
  foreach ($header in $headers) {
    $value = $row.$header
    if ($header -in @("pickStart","pickEnd","publishedAt")) { $value = Normalize-Date $value }
    $item[$header] = $value
  }
  [pscustomobject]$item
}

$csv = $output | ConvertTo-Csv -NoTypeInformation
[System.IO.File]::WriteAllText($path, ($csv -join "`r`n") + "`r`n", [System.Text.UTF8Encoding]::new($true))
Write-Output "Normalized $($output.Count) tracks."
