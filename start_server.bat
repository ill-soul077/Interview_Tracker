@echo off
title CS Prep and Research Studio (Local Server)
cd /d "%~dp0"
echo Starting CS Prep and Research Studio at http://127.0.0.1:8173 ...
start "" "http://127.0.0.1:8173"
python server.py
