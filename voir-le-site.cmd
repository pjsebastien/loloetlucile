@echo off
cd /d "%~dp0"
title Apercu du site Lolo et Lucile
node outils\apercu.mjs
if errorlevel 1 pause
