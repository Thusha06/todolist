@echo off
REM Start Todo CRUD App - Frontend and Backend

echo.
echo ========================================
echo   Todo CRUD App - Starting Services
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [1/3] Installing frontend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install frontend dependencies
    pause
    exit /b 1
)

echo.
echo [2/3] Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install backend dependencies
    pause
    exit /b 1
)
cd ..

echo.
echo ========================================
echo   Starting Services
echo ========================================
echo.
echo Starting Backend on http://localhost:5000
echo Starting Frontend on http://localhost:3000
echo.
echo Press Ctrl+C to stop both services
echo ========================================
echo.

start "Todo Backend" cmd /k "cd backend && npm start"
timeout /t 2 /nobreak
start "Todo Frontend" cmd /k "npm start"

echo.
echo Services started! Open http://localhost:3000 in your browser.
echo.
pause
