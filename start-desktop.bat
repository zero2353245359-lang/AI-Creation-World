@echo off
setlocal
cd /d "%~dp0"

if exist "node_modules\electron\dist\electron.exe" goto run_app
if exist "node_modules\electron\install.js" goto repair_runtime
goto missing_deps

:repair_runtime
echo.
echo [AI Creation World] Electron package found, runtime missing. Repairing...
set "ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/"
set "npm_config_electron_mirror=https://npmmirror.com/mirrors/electron/"
node "node_modules\electron\install.js"
if exist "node_modules\electron\dist\electron.exe" goto run_app
goto missing_deps

:run_app
call npm.cmd run desktop
exit /b %errorlevel%

:missing_deps
echo.
echo [AI Creation World] Electron runtime is not installed.
echo Please run install-deps.bat first, then run this script again.
echo.
pause
exit /b 1
