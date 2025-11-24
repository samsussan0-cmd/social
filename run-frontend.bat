@echo off
REM Social Network Frontend Server
REM This script starts the Vite development server

cd /d "%~dp0social"

echo.
echo ============================================
echo Starting Social Network Frontend Server
echo ============================================
echo.
echo Frontend will start on: http://localhost:5173
echo.

npm run dev

pause
