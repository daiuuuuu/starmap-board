@echo off
echo Expose the local board server (port 8787) with Tailscale Funnel.
echo First install Tailscale and enable Funnel for this machine / tailnet.
tailscale funnel --bg 8787
if errorlevel 1 pause
tailscale funnel status
pause
