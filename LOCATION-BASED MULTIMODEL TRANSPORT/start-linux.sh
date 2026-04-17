#!/bin/bash

# Quick Start Script for Location-Based Transport System
# This script sets up and runs the application on Linux/Mac

echo "============================================"
echo "Transport Intelligence System - Quick Start"
echo "============================================"
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "[ERROR] Python3 is not installed"
    echo "Please install Python 3.8+ using:"
    echo "  Ubuntu/Debian: sudo apt-get install python3 python3-pip"
    echo "  Fedora: sudo dnf install python3 python3-pip"
    exit 1
fi

echo "[OK] Python detected: $(python3 --version)"
echo ""

# Navigate to backend
cd backend || exit 1
echo "[INFO] Setting up backend..."
echo ""

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "[INFO] Creating Python virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install requirements
echo "[INFO] Installing dependencies..."
pip install -q -r requirements.txt

if [ $? -ne 0 ]; then
    echo "[ERROR] Failed to install dependencies"
    exit 1
fi

echo "[OK] Backend setup complete"
echo ""

# Check MySQL connection
echo "[INFO] Checking MySQL connection..."
python3 << 'EOF'
try:
    import pymysql
    pymysql.connect(
        host='localhost',
        user='root',
        password='password',
        database='transport_db'
    )
    print("[OK] MySQL connection successful")
except:
    print("[WARNING] Could not connect to MySQL")
EOF

echo ""
echo "============================================"
echo "[SUCCESS] Setup Complete!"
echo "============================================"
echo ""
echo "Starting Flask Backend..."
echo "Backend will run on: http://localhost:5000"
echo ""
echo "Open another terminal and run:"
echo "  cd frontend"
echo "  python3 -m http.server 8000"
echo ""
echo "Then open: http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

python3 app.py
