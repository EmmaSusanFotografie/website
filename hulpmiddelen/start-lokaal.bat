@echo off
REM Windows: dubbelklik dit bestand om de site lokaal te bekijken op http://localhost:8000
cd /d "%~dp0.."
echo De website draait op http://localhost:8000  (sluit dit venster om te stoppen)
start "" http://localhost:8000
python -m http.server 8000
