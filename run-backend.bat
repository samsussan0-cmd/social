@echo off
REM Social Network Backend Server
REM This script starts the Django development server

cd /d "%~dp0backend"

echo Activating virtual environment...
call .venv\Scripts\activate.bat

echo.
echo ============================================
echo Starting Social Network Backend Server
echo ============================================
echo.
echo Backend running on: http://localhost:8000/api/
echo Admin panel: http://localhost:8000/admin/
echo.

python manage.py runserver 0.0.0.0:8000

pause
