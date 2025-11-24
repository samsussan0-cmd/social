@echo off
echo ============================================
echo Social Network Frontend Setup
echo ============================================
echo.

cd /d "%~dp0social"

echo Installing frontend dependencies...
npm install

echo.
echo Frontend setup complete!
echo.
echo To start the development server:
echo npm run dev
echo.
pause
