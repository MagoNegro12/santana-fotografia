@echo off
chcp 65001 >nul
title Deploy Santana Fotografia
echo.
echo ========================================
echo   Deploy - Santana Fotografia
echo ========================================
echo.

Set-Location "C:\Users\Day\Documents\Projetos\Orçamentos"

set PATH=C:\Program Files\Git\cmd;C:\Program Files\GitHub CLI;%PATH%

echo Adicionando arquivos...
git add -A

echo.
echo Fazendo commit...
git commit -m "Update - %date% %time%"

echo.
echo Enviando para GitHub...
git push origin main

echo.
echo ========================================
echo   Deploy concluido!
echo ========================================
echo.
echo O site ficara disponivel em:
echo https://MagoNegro12.github.io/santana-fotografia/
echo.
pause