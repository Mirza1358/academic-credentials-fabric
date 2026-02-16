@echo off
REM Switch to the script's directory (the project root)
cd /d "%~dp0"

echo ===================================================
echo Setting up Academic Credentials verification Project
echo ===================================================

echo [1/2] Installing/Checking Dependencies...
if not exist "node_modules" (
    call npm install
) else (
    echo Dependencies already installed.
)

echo.
echo [2/2] Running Blockchain Simulation...
echo ===================================================
node test/simulation.js

echo.
echo ===================================================
echo Done!
pause
