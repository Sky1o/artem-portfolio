@echo off
cd /d "%~dp0"
if not exist "node_modules\vite\bin\vite.js" (
  call npm.cmd ci --no-audit --no-fund || goto failed
)
if not exist "dist\index.html" (
  call npm.cmd run build || goto failed
)
call npm.cmd run preview -- --port 4174 --open
if errorlevel 1 goto failed
exit /b
:failed
pause
exit /b 1
