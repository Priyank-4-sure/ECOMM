@echo off
REM Development setup script for Sri Siddhi project (Windows)

setlocal enabledelayedexpansion

echo.
echo 🚀 Setting up Sri Siddhi Vinayak Services Portal...
echo.

REM Check Python
echo Checking Python installation...
python --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Python 3 is not installed
    exit /b 1
)
for /f "tokens=2" %%i in ('python --version 2^>^&1') do set PYTHON_VERSION=%%i
echo ✓ Python %PYTHON_VERSION%

REM Check Node.js
echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed
    exit /b 1
)
for /f %%i in ('node --version') do set NODE_VERSION=%%i
echo ✓ Node.js %NODE_VERSION%

REM Setup backend
echo.
echo Setting up backend...
if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)

call venv\Scripts\activate.bat
pip install -r backend\requirements.txt
echo ✓ Backend dependencies installed

REM Setup frontend
echo.
echo Setting up frontend...
cd frontend
call npm install
echo ✓ Frontend dependencies installed
cd ..

echo.
echo ✓ Setup complete!
echo.
echo Next steps:
echo 1. Terminal 1: python backend/run.py
echo 2. Terminal 2: cd frontend ^&^& npm run dev
echo 3. Visit http://localhost:5173
echo.
echo Happy coding! 🎉
pause
