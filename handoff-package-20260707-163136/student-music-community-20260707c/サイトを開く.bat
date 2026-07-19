@echo off
chcp 65001 > nul
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found.
  echo Please show this screen to Codex.
  pause
  exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\build-tracks-data.ps1"
if errorlevel 1 (
  echo The music data could not be prepared.
  echo Please close tracks.csv in Excel and try again.
  pause
  exit /b 1
)

start "Undiscovered Music Lab Server" /min cmd /c "cd /d ""%~dp0"" && node serve-local.js"

powershell -NoProfile -Command "$url='http://127.0.0.1:8765/js/tracks-data.js?v=20260707c'; for($i=0;$i -lt 30;$i++){try{$r=Invoke-WebRequest -UseBasicParsing -Uri $url -TimeoutSec 1;if($r.StatusCode -eq 200){exit 0}}catch{}; Start-Sleep -Milliseconds 200}; exit 1"
if errorlevel 1 (
  echo The local site could not be started.
  echo Please close old server windows and try again.
  pause
  exit /b 1
)

start "" "http://127.0.0.1:8765/?v=20260707c"
exit /b 0
