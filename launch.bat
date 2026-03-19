@echo off
title League Remixed Launcher
color 0b

echo ==================================================
echo      League Remixed - Otters-efx-engine Tool
echo ==================================================
echo.

echo [1/3] Starting Backend Server (Port 3000)...
start "League Remixed - SERVER" cmd /k "cd server && npm run dev"

echo [2/3] Starting Game Client (Port 5173)...
start "League Remixed - CLIENT" cmd /k "cd client && npm run dev"

echo [3/3] Opening Browser...
timeout /t 4 >nul
start http://localhost:5173

echo.
echo All systems go!
echo Keep this window open or close it, servers are running in new windows.
echo.
pause
