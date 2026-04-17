@echo off
REM Quick Start Script for Location-Based Transport System
REM This script sets up and runs the application on Windows

setlocal enabledelayedexpansion

echo ============================================
echo Transport Intelligence System - Quick Start
echo ============================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python is not installed or not in PATH
    echo Please install Python 3.8+ from https://www.python.org/downloads/
    pause
    exit /b 1
)

echo [OK] Python detected
echo.

REM Navigate to backend
cd backend
echo [INFO] Setting up backend...
echo.

REM Create virtual environment if it doesn't exist
if not exist "venv" (
    echo [INFO] Creating Python virtual environment...
    python -m venv venv
)

REM Activate virtual environment
call venv\Scripts\activate.bat

REM Install requirements
echo [INFO] Installing dependencies...
pip install -r requirements.txt -q

if errorlevel 1 (
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)

echo [OK] Backend setup complete
echo.

REM Check MySQL connection
echo [INFO] Checking MySQL connection...
python -c "import pymysql; pymysql.connect(host='localhost', user='root', password='password', database='transport_db')" >nul 2>&1

if errorlevel 1 (
    echo [WARNING] Could not connect to MySQL
    echo Please ensure MySQL is running and credentials are correct in .env
    echo.
    echo Run this command in MySQL:
    echo   CREATE DATABASE transport_db;
    echo   SOURCE ..\database\schema.sql;
    echo.
    pause
)

echo.
echo ============================================
echo [SUCCESS] Setup Complete!
echo ============================================
echo.
echo Starting Flask Backend...
echo Backend will run on: http://localhost:5000
echo.
echo Open another terminal and run:
echo   cd frontend
echo   python -m http.server 8000
echo.
echo Then open: http://localhost:8000
echo.
echo Press Ctrl+C to stop the server
echo.

python app.py

pause
