@echo off
title Khoi chay AuraMind - Tool Detox
cd /d "%~dp0"

echo =======================================================
echo          KHOI CHAY AURAMIND - TOOL DETOX              
echo =======================================================
echo.
echo Dang tu dong kiem tra moi truong tot nhat de chay web...
echo.

:: 1. Kiem tra xem co Python thuc su hoat dong khong (tranh truong hop Windows App Alias gia)
python -c "import sys" >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Phat hien Python. Dang khoi chay local server qua Python tren cong 8000...
    start "" "http://localhost:8000"
    python -m http.server 8000
    goto end
)

:: 2. Kiem tra xem co Node.js hoat dong khong
node -v >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Phat hien Node.js. Dang khoi chay local server qua Node.js tren cong 8000...
    start "" "http://localhost:8000"
    node server.js
    goto end
)

:: 3. Su dung PowerShell co san tren Windows lam server fallback (Khong can cai gi)
echo [!] Khong tim thay Python hoac Node.js thuc su.
echo [OK] Dang su dung PowerShell cua Windows de lam server cuc bo tren cong 8000...
start "" "http://localhost:8000"
powershell -ExecutionPolicy Bypass -File "%~dp0server.ps1"
if %errorlevel% equ 0 goto end

:: 4. Fallback cuoi cung neu tat ca cac cach tren deu loi (Chay file local index.html truc tiep)
echo.
echo [!] Khong the khoi chay local server. Mo truc tiep index.html tren trinh duyet...
echo [!] Luu y: Mot so tinh nang nhu Web Audio (nhac thien) hoac VR co the bi han che do bao mat CORS.
pause
start "" "index.html"

:end
