# ŞEHZADE Mobilya — Mobil Test Yerel Sunucu Başlatıcı
$ip = (Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.InterfaceAlias -notlike "*Loopback*" -and $_.IPAddress -notlike "169.254*" } | Select-Object -First 1).IPAddress
$port = 8080
$prefix = "http://*:$port/"

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)

try {
    $listener.Start()
    Write-Host "`n==================================================" -ForegroundColor Green
    Write-Host "✨ ŞEHZADE MOBİLYA YEREL SUNUCU BAŞLATILDI" -ForegroundColor Yellow
    Write-Host "📱 TELEFONDAN BAĞLANMAK İÇİN (Aynı Wi-Fi):" -ForegroundColor Cyan
    Write-Host "   http://${ip}:${port}" -ForegroundColor BrightWhite
    Write-Host "💻 BİLGİSAYARDAN:" -ForegroundColor Cyan
    Write-Host "   http://localhost:${port}" -ForegroundColor BrightWhite
    Write-Host "==================================================`n" -ForegroundColor Green
} catch {
    Write-Host "Sunucu başlatılamadı. Yönetici izinleri gerekebilir veya port kullanımda olabilir." -ForegroundColor Red
    exit
}

$root = $PSScriptRoot

while ($listener.IsListening) {
    $context = $listener.GetContext()
    $req = $context.Request
    $res = $context.Response

    $urlPath = $req.Url.AbsolutePath
    if ($urlPath -eq "/") { $urlPath = "/index.html" }
    
    $filePath = Join-Path $root ($urlPath.TrimStart('/') -replace '/', '\')

    if (Test-Path $filePath -PathType Leaf) {
        $bytes = [System.IO.File]::ReadAllBytes($filePath)
        $ext = [System.IO.Path]::GetExtension($filePath).ToLower()

        $ct = switch ($ext) {
            ".html" { "text/html; charset=utf-8" }
            ".css"  { "text/css; charset=utf-8" }
            ".js"   { "application/javascript; charset=utf-8" }
            ".jpg"  { "image/jpeg" }
            ".jpeg" { "image/jpeg" }
            ".png"  { "image/png" }
            ".svg"  { "image/svg+xml" }
            default { "application/octet-stream" }
        }

        $res.ContentType = $ct
        $res.ContentLength64 = $bytes.Length
        $res.OutputStream.Write($bytes, 0, $bytes.Length)
    } else {
        $res.StatusCode = 404
        $buffer = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
        $res.OutputStream.Write($buffer, 0, $buffer.Length)
    }
    $res.Close()
}
