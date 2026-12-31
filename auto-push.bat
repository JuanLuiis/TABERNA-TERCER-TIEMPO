@echo off
setlocal

cd /d "%~dp0"

set "BRANCH=main"
set "GIT_BASH=C:\Program Files\Git\bin\bash.exe"

if not exist "%GIT_BASH%" (
  echo [ERROR] No se encontro Git Bash en "%GIT_BASH%".
  echo Instala Git for Windows o ajusta la ruta GIT_BASH dentro del .bat.
  pause
  exit /b 1
)

if not exist "auto-push.sh" (
  echo [ERROR] No se encontro auto-push.sh en "%CD%".
  pause
  exit /b 1
)

echo Iniciando auto-push en rama "%BRANCH%"...
"%GIT_BASH%" -lc "cd \"$(cygpath -u '%CD%')\" && BRANCH='%BRANCH%' bash ./auto-push.sh"

pause