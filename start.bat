@echo off
setlocal EnableExtensions DisableDelayedExpansion
chcp 65001 >nul
pushd "%~dp0"
if errorlevel 1 goto :noFolder
set "MAPLE_TOOLS=%SystemRoot%\System32"
if exist "scripts\launch.js" if exist "package.json" if exist "server\app.js" goto :nodeSetup

rem A standalone copy installs only in this Windows account. Never replace a user's checkout.
popd
if not defined LOCALAPPDATA goto :noFolder
if not exist "%LOCALAPPDATA%\Maple-English\" mkdir "%LOCALAPPDATA%\Maple-English"
pushd "%LOCALAPPDATA%\Maple-English"
if errorlevel 1 goto :noFolder
if exist "app\scripts\launch.js" goto :useApp
if exist "app\" goto :badApp
if not exist "%MAPLE_TOOLS%\curl.exe" goto :noTools
if not exist "%MAPLE_TOOLS%\tar.exe" goto :noTools
:chooseStage
set "MAPLE_STAGE=setup-%RANDOM%-%RANDOM%"
if exist "%MAPLE_STAGE%" goto :chooseStage
mkdir "%MAPLE_STAGE%"
if errorlevel 1 goto :noWrite
echo 正在下载 Maple English 最新版。安装在当前 Windows 账户中，无需管理员权限。
"%MAPLE_TOOLS%\curl.exe" -q --fail --proto "=https" --retry 2 --connect-timeout 20 --max-time 180 --output "%MAPLE_STAGE%\main.tar.gz" "https://codeload.github.com/clintsun1977/maple-english/tar.gz/refs/heads/main"
if errorlevel 1 goto :appError
"%MAPLE_TOOLS%\tar.exe" -xzf "%MAPLE_STAGE%\main.tar.gz" --strip-components 1 -C "%MAPLE_STAGE%"
if errorlevel 1 goto :appError
if not exist "%MAPLE_STAGE%\scripts\launch.js" goto :appError
if not exist "%MAPLE_STAGE%\package-lock.json" goto :appError
if not exist "%MAPLE_STAGE%\server\app.js" goto :appError
del /q "%MAPLE_STAGE%\main.tar.gz"
ren "%MAPLE_STAGE%" "app" >nul 2>&1
if not exist "app\scripts\launch.js" goto :appError
if exist "%MAPLE_STAGE%\" rmdir /s /q "%MAPLE_STAGE%"

:useApp
cd /d "app"
if errorlevel 1 goto :badApp
if not exist "scripts\launch.js" goto :badApp
if not exist "package-lock.json" goto :badApp
if not exist "server\app.js" goto :badApp

:nodeSetup

rem Prefer the portable package. It does not require a system Node, npm or PowerShell.
set "MAPLE_CHECK=const [a,b]=process.versions.node.split('.').map(Number);process.exit(a>22||(a===22&&b>=12)?0:1)"
if exist ".runtime\installing.txt" goto :systemNode
if not exist ".runtime\node.exe" goto :systemNode
set "MAPLE_PREVIOUS_PATH=%PATH%"
set "PATH=%CD%\.runtime;%PATH%"
set "MAPLE_NODE=%CD%\.runtime\node.exe"
"%MAPLE_NODE%" -e "%MAPLE_CHECK%" >nul 2>&1
if not errorlevel 1 goto :launch
set "PATH=%MAPLE_PREVIOUS_PATH%"

:systemNode
for %%N in (node.exe) do set "MAPLE_NODE=%%~$PATH:N"
for %%N in (npm.cmd) do set "MAPLE_NPM=%%~$PATH:N"
if not defined MAPLE_NODE goto :install
if not defined MAPLE_NPM goto :install
"%MAPLE_NODE%" -e "%MAPLE_CHECK%" >nul 2>&1
if not errorlevel 1 goto :launch

:install
if not exist "%MAPLE_TOOLS%\curl.exe" goto :noTools
if not exist "%MAPLE_TOOLS%\certutil.exe" goto :noTools
if not exist "%MAPLE_TOOLS%\tar.exe" goto :noTools
set "MAPLE_ARCH=%PROCESSOR_ARCHITECTURE%"
if defined PROCESSOR_ARCHITEW6432 set "MAPLE_ARCH=%PROCESSOR_ARCHITEW6432%"
if /i "%MAPLE_ARCH%"=="AMD64" goto :x64
if /i "%MAPLE_ARCH%"=="ARM64" goto :arm64
echo 完整版需要 Windows x64 或 ARM64。
goto :failed

rem Pinned from https://nodejs.org/dist/v24.24.0/SHASUMS256.txt
:x64
set "MAPLE_ARCH=x64"
set "MAPLE_SHA=97cde0e6f2bfc44422cdb37ea507ca06f257b8bd70852ee532d44684e46561fc"
goto :download

:arm64
set "MAPLE_ARCH=arm64"
set "MAPLE_SHA=e182bd1026a6811c5ef22d8380dcc0bbb78006f752ee911f830f9b418e0da22f"

:download
set "MAPLE_ZIP="
set "MAPLE_VERSION=v24.24.0"
set "MAPLE_URL=https://nodejs.org/dist/%MAPLE_VERSION%/node-%MAPLE_VERSION%-win-%MAPLE_ARCH%.zip"
if exist ".runtime\installing.txt" goto :oldRuntime
if exist ".runtime\node.exe" ".runtime\node.exe" -e "%MAPLE_CHECK%" >nul 2>&1
if exist ".runtime\node.exe" if not errorlevel 1 goto :nodeSetup
:oldRuntime
if exist ".runtime\" ren ".runtime" ".runtime.broken-%RANDOM%-%RANDOM%"
:chooseTemp
set "MAPLE_TEMP=.runtime.%RANDOM%-%RANDOM%"
if exist "%MAPLE_TEMP%" goto :chooseTemp
mkdir "%MAPLE_TEMP%"
if errorlevel 1 goto :noWrite
set "MAPLE_ZIP=%MAPLE_TEMP%\node.zip"
echo 首次运行，正在从 nodejs.org 下载便携版 Node.js %MAPLE_VERSION% 到当前目录…
"%MAPLE_TOOLS%\curl.exe" -q --fail --location --proto "=https" --proto-redir "=https" --retry 2 --connect-timeout 20 --max-time 300 --output "%MAPLE_ZIP%" "%MAPLE_URL%"
if errorlevel 1 goto :downloadError
"%MAPLE_TOOLS%\certutil.exe" -hashfile "%MAPLE_ZIP%" SHA256 | "%MAPLE_TOOLS%\findstr.exe" /I /L /X /C:"%MAPLE_SHA%" >nul
if errorlevel 1 goto :checksumError

rem A partial extraction must not be treated as a complete portable runtime.
echo 正在解压已校验的 Node.js…
"%MAPLE_TOOLS%\tar.exe" -xf "%MAPLE_ZIP%" --strip-components 1 -C "%MAPLE_TEMP%"
if errorlevel 1 goto :unpackError
if not exist "%MAPLE_TEMP%\node.exe" goto :unpackError
if not exist "%MAPLE_TEMP%\npm.cmd" goto :unpackError
if not exist "%MAPLE_TEMP%\node_modules\npm\bin\npm-cli.js" goto :unpackError
del /q "%MAPLE_ZIP%"
ren "%MAPLE_TEMP%" ".runtime" >nul 2>&1
if not exist ".runtime\node.exe" goto :unpackError
if exist "%MAPLE_TEMP%\" rmdir /s /q "%MAPLE_TEMP%"
set "PATH=%CD%\.runtime;%PATH%"
set "MAPLE_NODE=%CD%\.runtime\node.exe"

:launch
"%MAPLE_NODE%" "scripts\launch.js"
if errorlevel 1 goto :failed
popd
exit /b 0

:noTools
echo 此电脑缺少内置下载、校验或解压工具。请使用完整离线包。
goto :failed
:downloadError
echo 下载失败，请检查网络或使用完整离线包。
goto :cleanup
:checksumError
echo 文件校验未通过，已停止安装。请检查网络后重试。
goto :cleanup
:unpackError
echo 解压失败，请检查磁盘空间，或将整个项目移至较短的可写路径。
goto :cleanup
:noWrite
echo 当前目录不可写，请检查磁盘空间和文件夹权限。
goto :failed
:appError
if exist "%MAPLE_STAGE%\" rmdir /s /q "%MAPLE_STAGE%"
echo 未能下载或解压完整应用，请检查 GitHub 网络连接和磁盘空间，或使用离线包。
goto :failed
:badApp
echo 安装目录不完整，请将 "%LOCALAPPDATA%\Maple-English\app" 改名后重试。
goto :failed
:cleanup
if exist "%MAPLE_TEMP%\" rmdir /s /q "%MAPLE_TEMP%"
:failed
popd
:noFolder
echo 启动未完成。请查看上方提示，处理后重新双击 start.bat。
if /i "%BROWSER%"=="none" exit /b 1
pause
exit /b 1
