@echo off
cd /d "%~dp0"
node server\workday.mjs
if errorlevel 1 pause
