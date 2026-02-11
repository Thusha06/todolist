#!/bin/bash

# Start Todo CRUD App - Frontend and Backend

echo ""
echo "========================================"
echo "  Todo CRUD App - Starting Services"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed or not in PATH"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "[1/3] Installing frontend dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "Error: Failed to install frontend dependencies"
    exit 1
fi

echo ""
echo "[2/3] Installing backend dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "Error: Failed to install backend dependencies"
    exit 1
fi
cd ..

echo ""
echo "========================================"
echo "  Starting Services"
echo "========================================"
echo ""
echo "Starting Backend on http://localhost:5000"
echo "Starting Frontend on http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop both services"
echo "========================================"
echo ""

# Start backend in background
(cd backend && npm start) &
BACKEND_PID=$!

# Wait a bit for backend to start
sleep 2

# Start frontend
npm start &
FRONTEND_PID=$!

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
