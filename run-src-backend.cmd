@echo off
cd /d "%~dp0src\backend"
node node_modules\@nestjs\cli\bin\nest.js start --watch
