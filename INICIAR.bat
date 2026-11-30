@echo off
setlocal
cd /d "%~dp0"
title WMK Tank Command - Iniciar
if not exist "index.html" (
  echo ERRO: extraia o ZIP completo antes de iniciar.
  pause
  exit /b 1
)
py -3 --version >nul 2>&1
if not errorlevel 1 (
  py -3 iniciar.py
) else (
  python --version >nul 2>&1
  if errorlevel 1 (
    echo Python 3 nao encontrado. Instale em https://www.python.org/downloads/
    pause
    exit /b 1
  )
  python iniciar.py
)
if errorlevel 1 pause
