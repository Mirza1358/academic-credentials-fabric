@echo off
REM Switch to the script's directory (the project root)
cd /d "%~dp0"

echo ===================================================
echo Setting up Academic Credentials Web App
echo ===================================================

echo [1/2] Installing/Checking Dependencies...
if not exist "node_modules" (
    call npm install
) else (
    echo Dependencies already installed.
)

echo.
echo [2/2] Starting Web Server...
echo.
echo Open your browser to: http://localhost:3000
echo (Press Ctrl+C to stop the server)
echo ===================================================
node server.js
pause
