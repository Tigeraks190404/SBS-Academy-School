@echo off
echo ============================================
echo   SBS Academy Portal Server
echo ============================================
echo.
echo Starting backend server...
echo.
cd /d "%~dp0"
node portal_backend.js
pause

