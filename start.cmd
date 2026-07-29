@echo off
setlocal EnableDelayedExpansion
title Gera Rapido - launcher

for /f %%E in ('powershell -NoProfile -Command "[char]27"') do set "ESC=%%E"
set "OK=%ESC%[92m"
set "ERR=%ESC%[91m"
set "WARN=%ESC%[93m"
set "INFO=%ESC%[96m"
set "DIM=%ESC%[90m"
set "RESET=%ESC%[0m"

cd /d "%~dp0"

echo.
echo %INFO%============================================================%RESET%
echo %INFO%  GERA RAPIDO - ferramentas online gratuitas%RESET%
echo %DIM%  por Lucas Lima (opZywl) - https://lucas-lima.xyz%RESET%
echo %INFO%============================================================%RESET%
echo.

echo [1/6] Verificando pre-requisitos...

where node >nul 2>&1
if errorlevel 1 (
  echo   %ERR%[X] Node.js nao encontrado.%RESET%
  echo.
  echo   Instale o Node.js 20.9.0 ou superior: https://nodejs.org/
  echo.
  pause
  exit /b 1
)

for /f "tokens=*" %%V in ('node -v') do set "NODEVER=%%V"
powershell -NoProfile -Command "$v=[version]((node -v) -replace '^v',''); if ($v -lt [version]'20.9.0') { exit 1 }" >nul 2>&1
if errorlevel 1 (
  echo   %ERR%[X] Node.js !NODEVER! e muito antigo.%RESET%
  echo.
  echo   Este projeto exige Node.js 20.9.0 ou superior: https://nodejs.org/
  echo.
  pause
  exit /b 1
)
echo   %OK%[OK]%RESET% Node.js !NODEVER!

where npm >nul 2>&1
if errorlevel 1 (
  echo   %ERR%[X] npm nao encontrado. Reinstale o Node.js.%RESET%
  echo.
  pause
  exit /b 1
)
for /f "tokens=*" %%V in ('npm -v') do set "NPMVER=%%V"
echo   %OK%[OK]%RESET% npm !NPMVER!

if not exist "package.json" (
  echo   %ERR%[X] package.json nao encontrado em %CD%.%RESET%
  echo   Rode este arquivo a partir da raiz do projeto.
  echo.
  pause
  exit /b 1
)
echo   %OK%[OK]%RESET% Projeto encontrado em %CD%

echo.
echo [2/6] Instalando dependencias...

set "NEEDINSTALL="
if not exist "node_modules" set "NEEDINSTALL=1"
if not exist "node_modules\.package-lock.json" set "NEEDINSTALL=1"
if not defined NEEDINSTALL (
  powershell -NoProfile -Command "if ((Get-Item 'package-lock.json').LastWriteTime -gt (Get-Item 'node_modules\.package-lock.json').LastWriteTime) { exit 1 }" >nul 2>&1
  if errorlevel 1 set "NEEDINSTALL=1"
)

if defined NEEDINSTALL (
  echo   %DIM%npm install em andamento, pode levar alguns minutos...%RESET%
  call npm install --no-fund --no-audit
  if errorlevel 1 (
    echo   %ERR%[X] Falha no npm install.%RESET%
    echo   Tente apagar a pasta node_modules e rodar novamente.
    echo.
    pause
    exit /b 1
  )
  echo   %OK%[OK]%RESET% Dependencias instaladas
) else (
  echo   %OK%[OK]%RESET% Dependencias ja instaladas (pulado)
)

echo.
echo [3/6] Escolhendo porta livre...

set "PORT="
for /f %%P in ('powershell -NoProfile -Command "3000..3020 | Where-Object { -not (Get-NetTCPConnection -State Listen -LocalPort $_ -ErrorAction SilentlyContinue) } | Select-Object -First 1"') do set "PORT=%%P"
if not defined PORT (
  echo   %ERR%[X] Nenhuma porta livre entre 3000 e 3020.%RESET%
  echo   Feche algum servidor em execucao e tente novamente.
  echo.
  pause
  exit /b 1
)
if not "!PORT!"=="3000" (
  echo   %WARN%[!]%RESET% Porta 3000 ocupada, usando !PORT!
) else (
  echo   %OK%[OK]%RESET% Porta !PORT! livre
)

echo.
echo [4/6] Subindo o servidor...

start "gerarapido-dev (porta !PORT!)" cmd /c "set PORT=!PORT!&& npm run dev"
echo   %DIM%Aguardando o servidor responder...%RESET%

powershell -NoProfile -Command "$deadline=(Get-Date).AddSeconds(180); while((Get-Date) -lt $deadline){ try { $r=Invoke-WebRequest -UseBasicParsing -Uri 'http://localhost:%PORT%/' -TimeoutSec 5; if($r.StatusCode -eq 200){ exit 0 } } catch {} Start-Sleep -Milliseconds 800 }; exit 1"
if errorlevel 1 (
  echo   %ERR%[X] O servidor nao respondeu em 180s.%RESET%
  echo   Veja a janela "gerarapido-dev" para o erro completo.
  echo.
  pause
  exit /b 1
)
echo   %OK%[OK]%RESET% Servidor no ar em http://localhost:!PORT!

echo.
echo [5/6] Validando rotas...

set "FAILED="
for %%R in (/ /geradores /validadores /calculadoras /conversores /sobre) do (
  powershell -NoProfile -Command "try { $r=Invoke-WebRequest -UseBasicParsing -Uri 'http://localhost:%PORT%%%R' -TimeoutSec 30; if($r.StatusCode -eq 200){ exit 0 } else { exit 1 } } catch { exit 1 }" >nul 2>&1
  if errorlevel 1 (
    echo   %ERR%[X] 	%%R%RESET%
    set "FAILED=1"
  ) else (
    echo   %OK%[200]%RESET% 	%%R
  )
)
if defined FAILED (
  echo   %WARN%[!] Algumas rotas falharam - veja a janela "gerarapido-dev".%RESET%
)

echo.
echo [6/6] Abrindo no Chrome...

set "CHROME="
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" set "CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not defined CHROME if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" set "CHROME=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if not defined CHROME if exist "%LocalAppData%\Google\Chrome\Application\chrome.exe" set "CHROME=%LocalAppData%\Google\Chrome\Application\chrome.exe"

if defined CHROME (
  start "" "!CHROME!" "http://localhost:!PORT!"
  echo   %OK%[OK]%RESET% Chrome aberto
) else (
  echo   %WARN%[!]%RESET% Chrome nao encontrado, abrindo o navegador padrao
  start "" "http://localhost:!PORT!"
)

echo.
echo %INFO%============================================================%RESET%
echo   %OK%GERA RAPIDO NO AR%RESET%
echo.
echo   Aplicacao:  %INFO%http://localhost:!PORT!%RESET%
echo   Modo:       desenvolvimento (hot reload ativo)
echo   Servidor:   janela "gerarapido-dev (porta !PORT!)"
echo.
echo   Para parar: feche a janela "gerarapido-dev" ou pressione
echo               Ctrl+C dentro dela.
echo.
echo %DIM%  Gera Rapido - por Lucas Lima (opZywl)%RESET%
echo %DIM%  https://lucas-lima.xyz - https://github.com/opZywl%RESET%
echo %INFO%============================================================%RESET%
echo.
echo Pode fechar esta janela. O servidor continua rodando na outra.
echo.
pause
endlocal
