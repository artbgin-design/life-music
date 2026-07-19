$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$csvPath = Join-Path $root "data\tracks.csv"
$rows = Import-Csv -LiteralPath $csvPath
if ($rows.Count -gt 0 -and -not ($rows[0].PSObject.Properties.Name -contains "homeDisplay")) {
  Write-Output "tracks.csv is already simplified. No changes were made."
  exit 0
}

$audioByTitle = @{
  "二人四脚" = "assets/audio/4_TEIKYOU/j-pop--ninin_yonkyaku.mp3"
  "背伸びを解けないままで" = "assets/audio/4_TEIKYOU/Anison-senobiwo-tokenaimama.mp3"
  "Dive in Deep II" = "assets/audio/4_TEIKYOU/J-pop-Omega5-Dive in deep 2.mp3"
  "感情の輪郭" = "assets/audio/1_JAPANESE/J-pop-reiko-kanjyouno-rinkaku.mp3"
  "空 光 音" = "assets/audio/4_TEIKYOU/j-pop-kagura-shiramusora.mp3"
  "アップデートボーイ" = "assets/audio/1_JAPANESE/J-pop-yuto-update_boy.mp3"
  "あなたの手の温もり" = "assets/audio/1_JAPANESE/J-pop-reiko-anatano-teno-nukumori.mp3"
  "ノイズキャンセリングブルー" = "assets/audio/4_TEIKYOU/j-pop-noise_canceling_blue.mp3"
  "境界消失" = "assets/audio/1_JAPANESE/J-pop-TRS7-kyokai_syouositsu.mp3"
  "最後のセッション" = "assets/audio/1_JAPANESE/J-pop-saigono-session.mp3"
  "月明かりの古城" = "assets/audio/4_TEIKYOU/Anison-tukiakarino-kojyou.mp3"
  "背伸びを解けないまま" = "assets/audio/4_TEIKYOU/j-pop-Noel-senobiwo-tokenaimama.mp3"
  "背伸びを解けないままで Vocaloid" = "assets/audio/4_TEIKYOU/vocaroid-senobiwo-tokenaimama.mp3"
  "BONES REWRITE THE CODE" = "assets/audio/2_YOUGAKU/UK-rock-BONES REWRITE THE CODE.mp3"
  "Sunday Turns Around" = "assets/audio/2_YOUGAKU/UK-POP-Sunday Turns Around.mp3"
  "The Glass and the Stone" = "assets/audio/2_YOUGAKU/US-anime-The_Glass_and_the_Stone.mp3"
  "No Rope No Stair" = "assets/audio/2_YOUGAKU/UK-pop-No_Rope_No_Stair.mp3"
  "Hazy Balm" = "assets/audio/2_YOUGAKU/US-POP-Hazy_Balm.mp3"
  "Above the Treeline" = "assets/audio/3_INSTRUMENTAL/Inst-Pat-Above_the_Treeline.mp3"
  "After The Last Streetlight" = "assets/audio/3_INSTRUMENTAL/Inst-Pat-After_The_Last_Streetlight.mp3"
  "Level One Picnic" = "assets/audio/3_INSTRUMENTAL/gamex-Level_One_Picnic.mp3"
  "The Slip Up Shuffle" = "assets/audio/3_INSTRUMENTAL/gamex-The_Slip_Up_Shuffle.mp3"
  "Velocity of Glass" = "assets/audio/3_INSTRUMENTAL/Inst-Pat-Velocity_of_Glass.mp3"
}

$homeOrderByTitle = @{
  "感情の輪郭" = 1
  "あなたの手の温もり" = 2
  "BONES REWRITE THE CODE" = 3
  "川べりの家" = 4
  "坂道のアポロン-Opening" = 5
  "おちゃんせんすぅす" = 6
  "八十八ヶ所巡礼" = 7
  "My Secret Holiday" = 8
  "Turn Off the Morning" = 9
}

function Normalize-Date([string]$value) {
  if ([string]::IsNullOrWhiteSpace($value)) { return "" }
  $date = [datetime]::MinValue
  if ([datetime]::TryParse($value, [ref]$date)) { return $date.ToString("yyyy-MM-dd") }
  return $value
}

$output = for ($index = 0; $index -lt $rows.Count; $index++) {
  $row = $rows[$index]
  $audio = if ($audioByTitle.ContainsKey($row.title)) { $audioByTitle[$row.title] } else { "" }
  $homeOrder = if ($homeOrderByTitle.ContainsKey($row.title)) { $homeOrderByTitle[$row.title] } else { "" }
  $review = if (-not [string]::IsNullOrWhiteSpace($row.studentReview)) { $row.studentReview } elseif (-not [string]::IsNullOrWhiteSpace($row.reviewHeadline)) { $row.reviewHeadline } else { "紹介文を準備中です。" }
  [pscustomobject][ordered]@{
    id = "track-{0:D3}" -f ($index + 1)
    publish = if ($row.publish -eq "1") { 1 } else { 0 }
    homeOrder = $homeOrder
    pickOrder = if ($row.pickDisplay -eq "1") { $row.pickOrder } else { "" }
    pickStart = if ($row.pickDisplay -eq "1") { Normalize-Date $row.pickStart } else { "" }
    pickEnd = if ($row.pickDisplay -eq "1") { Normalize-Date $row.pickEnd } else { "" }
    artist = $row.artist
    title = $row.title
    studentReview = $review
    musicOrigin = $row.musicOrigin
    genre = $row.genre
    vocalType = $row.vocalType
    region = $row.region
    audioURL = $audio
    externalURL = $row.externalURL
    officialSiteURL = $row.officialSiteURL
    coverImage = $row.coverImage
    vibeEnergetic = if ($row.vibeEnergetic -eq "1") { 1 } else { 0 }
    vibeMelancholy = if ($row.vibeMelancholy -eq "1") { 1 } else { 0 }
    vibeCool = if ($row.vibeCool -eq "1") { 1 } else { 0 }
    vibeFocus = if ($row.vibeFocus -eq "1") { 1 } else { 0 }
    vibeRelax = if ($row.vibeRelax -eq "1") { 1 } else { 0 }
    publishedAt = Normalize-Date $row.publishedAt
  }
}

$csv = $output | ConvertTo-Csv -NoTypeInformation
[System.IO.File]::WriteAllText($csvPath, ($csv -join "`r`n") + "`r`n", [System.Text.UTF8Encoding]::new($true))
Write-Output "Simplified $($output.Count) tracks."
