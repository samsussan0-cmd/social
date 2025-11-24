@echo off
echo ============================================
echo Social Network Application Setup
echo ============================================
echo.

cd /d "%~dp0backend"

if not exist ".venv" (
    echo Creating virtual environment...
    python -m venv .venv
)

echo Activating virtual environment...
call .venv\Scripts\activate.bat

echo Installing backend dependencies...
pip install -r requirements.txt

echo.
echo Backend setup complete!
echo.
echo Next steps:
echo 1. Configure your PostgreSQL database
echo 2. Update DATABASE_URL in .env file
echo 3. Run: python manage.py migrate
echo 4. Run: python manage.py runserver
echo.
pause
