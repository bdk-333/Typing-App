@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is required to run this app.
  echo Opening the Node.js download page...
  start "" "https://nodejs.org/"
  pause
  exit /b 1
)

if not exist node_modules (
  echo Installing dependencies...
  call npm install
  if errorlevel 1 exit /b %errorlevel%
)

echo Starting Next-Gen Touch Typing...
start "Next-Gen Touch Typing Server" /min cmd /k "cd /d ""%~dp0"" && npm run dev"

echo Opening the app in your browser...
timeout /t 3 /nobreak >nul
start "" "http://127.0.0.1:5173/"

exit /b 0
