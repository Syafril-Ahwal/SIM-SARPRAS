@echo off
title Setup Domain Lokal SIM-SARPRAS (sim-sarpras.test)
echo ========================================================
echo   SETUP DOMAIN LOKAL: http://sim-sarpras.test
echo ========================================================
echo.

:: Cek apakah dijalankan sebagai Administrator
net session >nul 2>&1
if %errorLevel% neq 0 (
    echo [ERROR] Script ini HARUS dijalankan sebagai Administrator!
    echo.
    echo Cara jalankannya:
    echo   Klik kanan file "setup-domain.bat" ini
    echo   lalu pilih "Run as administrator".
    echo.
    pause
    exit /b 1
)

echo [1/4] Mengaktifkan proxy_http_module di XAMPP Apache...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$p = 'C:\xampp\apache\conf\httpd.conf';" ^
  "if (Test-Path $p) {" ^
  "  $c = [System.IO.File]::ReadAllText($p);" ^
  "  $c = $c -replace '#LoadModule proxy_module modules/mod_proxy.so', 'LoadModule proxy_module modules/mod_proxy.so';" ^
  "  $c = $c -replace '#LoadModule proxy_http_module modules/mod_proxy_http.so', 'LoadModule proxy_http_module modules/mod_proxy_http.so';" ^
  "  [System.IO.File]::WriteAllText($p, $c, (New-Object System.Text.UTF8Encoding $false));" ^
  "  Write-Host '  -> OK: httpd.conf diperbarui';" ^
  "} else { Write-Host '  -> [WARNING] C:\xampp\apache\conf\httpd.conf tidak ditemukan' }"

echo [2/4] Menambahkan VirtualHost sim-sarpras.test ke Apache...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$v = 'C:\xampp\apache\conf\extra\httpd-vhosts.conf';" ^
  "$nl = [Environment]::NewLine;" ^
  "$q = [char]34;" ^
  "if (Test-Path $v) {" ^
  "  $c = [System.IO.File]::ReadAllText($v);" ^
  "  if ($c -notmatch 'sim-sarpras\.test') {" ^
  "    $block = $nl + '# Default localhost (agar phpMyAdmin tetap jalan)' + $nl;" ^
  "    if ($c -notmatch 'ServerName\s+localhost') {" ^
  "      $block += '<VirtualHost *:80>' + $nl + '    DocumentRoot ' + $q + 'C:/xampp/htdocs' + $q + $nl + '    ServerName localhost' + $nl + '</VirtualHost>' + $nl + $nl;" ^
  "    }" ^
  "    $block += '# VirtualHost untuk SIM-SARPRAS' + $nl + '<VirtualHost *:80>' + $nl + '    ServerName sim-sarpras.test' + $nl + '    ProxyPreserveHost On' + $nl + '    ProxyPass / http://127.0.0.1:5000/' + $nl + '    ProxyPassReverse / http://127.0.0.1:5000/' + $nl + '</VirtualHost>' + $nl;" ^
  "    [System.IO.File]::WriteAllText($v, ($c + $block), (New-Object System.Text.UTF8Encoding $false));" ^
  "    Write-Host '  -> OK: VirtualHost sim-sarpras.test ditambahkan';" ^
  "  } else { Write-Host '  -> OK: VirtualHost sim-sarpras.test sudah ada' }" ^
  "} else { Write-Host '  -> [WARNING] httpd-vhosts.conf tidak ditemukan' }"

echo [3/4] Mendaftarkan sim-sarpras.test ke file hosts Windows...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$h = 'C:\Windows\System32\drivers\etc\hosts';" ^
  "$nl = [Environment]::NewLine;" ^
  "$c = [System.IO.File]::ReadAllText($h);" ^
  "if ($c -notmatch 'sim-sarpras\.test') {" ^
  "  $add = $nl + '127.0.0.1' + [char]9 + 'sim-sarpras.test' + $nl;" ^
  "  [System.IO.File]::WriteAllText($h, ($c + $add), (New-Object System.Text.UTF8Encoding $false));" ^
  "  Write-Host '  -> OK: sim-sarpras.test ditambahkan ke hosts';" ^
  "} else { Write-Host '  -> OK: sim-sarpras.test sudah ada di hosts' }"

echo [4/4] Menyegarkan cache DNS Windows...
ipconfig /flushdns >nul

echo.
echo ========================================================
echo   SELESAI! SETUP BERHASIL.
echo ========================================================
echo.
echo Langkah terakhir (Cukup sekali ini saja):
echo   1. Buka XAMPP Control Panel
echo   2. Pastikan MySQL dan Apache dalam status RUNNING
echo      (Jika Apache sudah nyala, klik Stop lalu Start ulang)
echo   3. Untuk buka aplikasinya, cukup klik 2x file:
echo      JALANKAN-SARPRAS.bat
echo.
pause
