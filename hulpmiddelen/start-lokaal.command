#!/bin/bash
# Mac: dubbelklik dit bestand om de site lokaal te bekijken op http://localhost:8000
cd "$(dirname "$0")/.."
echo "De website draait op http://localhost:8000  (sluit dit venster om te stoppen)"
( sleep 1; open "http://localhost:8000" ) &
python3 -m http.server 8000
