@echo off
setlocal
cd /d "%~dp0"

set "ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/"
set "npm_config_electron_mirror=https://npmmirror.com/mirrors/electron/"
set "ELECTRON_BUILDER_BINARIES_MIRROR=https://npmmirror.com/mirrors/electron-builder-binaries/"

echo.
echo [AI Creation World] Installing desktop dependencies...
call npm.cmd install
if errorlevel 1 goto install_failed

if exist "node_modules\electron\dist\electron.exe" goto install_done
if not exist "node_modules\electron\install.js" goto runtime_failed

echo.
echo [AI Creation World] Downloading Electron runtime...
node "node_modules\electron\install.js"
if exist "node_modules\electron\dist\electron.exe" goto install_done
goto runtime_failed

:install_done
echo.
echo Dependencies are ready. Run start-desktop.bat to launch the app.
pause
exit /b 0

:install_failed
echo.
echo npm install failed. Check your network or proxy, then try again.
pause
exit /b 1

:runtime_failed
echo.
echo Electron runtime is still missing. Check network access to the Electron mirror.
pause
exit /b 1
