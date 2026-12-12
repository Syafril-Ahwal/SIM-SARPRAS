@echo off
title SIM-SARPRAS Server
cd /d "%~dp0"

echo ========================================================
echo   MENJALANKAN SIM-SARPRAS (Frontend + Backend)
echo ========================================================
echo.

:: Jika frontend belum pernah di-build, build otomatis dulu
if not exist "frontend\dist\index.html" (
    echo [INFO] Menyiapkan tampilan frontend pertama kali...
    call npm run build:frontend
)

:: Cek apakah domain sim-sarpras.test sudah terdaftar di hosts
findstr /C:"sim-sarpras.test" "C:\Windows\System32\drivers\etc\hosts" >nul 2>&1
if %errorLevel% equ 0 (
    set "TARGET_URL=http://sim-sarpras.test"
) else (
    set "TARGET_URL=http://sim-sarpras.localhost:5000"
)

echo [INFO] Pastikan MySQL & Apache di XAMPP sudah Running!
echo [INFO] Membuka browser ke: %TARGET_URL%
echo [INFO] Jangan tutup jendela ini selama web digunakan.
echo.

:: Buka browser otomatis 2 detik setelah server mulai
start "" /b cmd /c "timeout /t 2 /nobreak >nul && start %TARGET_URL%"

:: Jalankan server terpadu (melayani UI + API sekaligus di port 5000)
npm run start:backend
pause
