@echo off
echo --- Current IPv4 ---
ipconfig | findstr "IPv4"

echo.
echo --- Releasing and Renewing IP ---
ipconfig /release > nul
ipconfig /renew > nul

echo.
echo --- New IPv4 ---
ipconfig | findstr "IPv4"
pause
