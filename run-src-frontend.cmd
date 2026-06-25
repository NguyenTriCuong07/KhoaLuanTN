@echo off
cd /d "%~dp0src\frontend"
node node_modules\vite\bin\vite.js --host 127.0.0.1
