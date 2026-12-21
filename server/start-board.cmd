@echo off
cd /d "%~dp0\.."
node server\server.mjs
if errorlevel 1 pause
