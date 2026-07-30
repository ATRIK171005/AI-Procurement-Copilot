@echo off
echo ==============================================
echo  Starting AI Procurement Copilot
echo ==============================================

set "NODE_PATH=%~dp0..\Node\node-v20.11.1-win-x64"

echo Starting FastAPI Backend...
cd backend
start cmd /k "..\venv\Scripts\python.exe -m uvicorn main:app --reload"

echo Starting Vite Frontend...
cd ..\frontend
start cmd /k "set PATH=%NODE_PATH%;%%PATH%% && npm run dev -- --port 3000"

echo Done! The UI will be available at http://localhost:3000
echo The API will be available at http://127.0.0.1:8000/docs
