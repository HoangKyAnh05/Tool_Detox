@echo off
title Push Tool_Detox to GitHub (unattended)

:: Ensure script runs in its directory
cd /d "%~dp0"

:: Verify Git is installed
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed or not in PATH.
    pause
    exit /b 1
)

:: Initialize repo if missing
if not exist ".git" (
    echo [INFO] No .git folder found. Initializing new Git repository...
    git init
    if %errorlevel% neq 0 (
        echo [ERROR] git init failed.
        pause
        exit /b 1
    )
) else (
    echo [INFO] Git repository detected.
)

:: Set remote URL (override any existing)
set "REMOTE_URL=https://github.com/HoangKyAnh05/Tool_Detox.git"
git remote remove origin >nul 2>&1
git remote add origin %REMOTE_URL%

:: Automatic commit message
set "COMMIT_MSG=Auto Commit on %date% %time%"

:: Stage all changes
git add -A

:: Commit
git commit -m "%COMMIT_MSG%"
if %errorlevel% neq 0 (
    echo [INFO] No changes to commit or commit failed.
) else (
    echo [OK] Committed successfully.
)

:: Push to remote (default branch – master)
git push -u origin master
if %errorlevel% equ 0 (
    echo [OK] Pushed to GitHub successfully.
) else (
    echo [ERROR] Push failed. Verify remote, authentication, and branch name.
)

pause
