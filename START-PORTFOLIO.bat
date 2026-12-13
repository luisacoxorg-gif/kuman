@echo off
title Portfolio Launcher
echo ============================================
echo   Starting your MERN portfolio
echo   (make sure MongoDB is running)
echo ============================================

cd /d "%~dp0server"
if not exist node_modules (
  echo Installing backend packages, please wait...
  call npm install
)
echo Adding starter data if the database is empty...
call npm run seed
start "Portfolio API (keep open)" cmd /k "npm run dev"

cd /d "%~dp0client"
if not exist node_modules (
  echo Installing frontend packages, please wait...
  call npm install
)
start "Portfolio Website (keep open)" cmd /k "npm run dev"

echo Opening the website...
timeout /t 8 /nobreak >nul
start http://localhost:5173

echo.
echo Done. Two black windows are running. Keep them open while you use the site.
echo Admin login: http://localhost:5173/login
pause
