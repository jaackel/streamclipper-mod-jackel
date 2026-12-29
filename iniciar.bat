@echo off
rem Abre o painel do StreamClipper no navegador. Feche esta janela para desligar.
cd /d "%~dp0"
".venv\Scripts\streamclipper.exe" dashboard
pause
