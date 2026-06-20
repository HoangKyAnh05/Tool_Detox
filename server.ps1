$port = 8000
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
try {
    $listener.Start()
    Write-Host "[AuraMind Server] Dang chay tai http://localhost:$port/ (PowerShell Server)" -ForegroundColor Green
    Write-Host "Nhan Ctrl+C hoac dong cua so nay de tat may chu." -ForegroundColor Yellow
} catch {
    Write-Host "Khong the khoi dong cong $port. Co the cong dang duoc su dung hoac can quyen admin." -ForegroundColor Red
    Exit
}

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "text/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".gif"  = "image/gif"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
}

while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $req = $context.Request
        $res = $context.Response
        
        $urlPath = $req.Url.LocalPath
        if ($urlPath -eq "/") { $urlPath = "/index.html" }
        $urlPath = [uri]::UnescapeDataString($urlPath)
        
        $filePath = Join-Path $PSScriptRoot $urlPath
        
        if (Test-Path $filePath -PathType Leaf) {
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $mime = $mimeTypes[$ext]
            if ($null -eq $mime) { $mime = "application/octet-stream" }
            
            $res.ContentType = $mime
            $res.Headers.Add("Cache-Control", "no-store, no-cache, must-revalidate")
            $res.Headers.Add("Access-Control-Allow-Origin", "*")
            $res.ContentLength64 = $bytes.Length
            $res.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $res.StatusCode = 404
            $res.ContentType = "text/html; charset=utf-8"
            $msg = "<h1>404 Khong Tim Thay</h1><p>Duong dan nay khong ton tai trong Tool_Detox.</p>"
            $bytes = [System.Text.Encoding]::UTF8.GetBytes($msg)
            $res.ContentLength64 = $bytes.Length
            $res.OutputStream.Write($bytes, 0, $bytes.Length)
        }
        $res.Close()
    } catch {
        # Handle exceptions gracefully to avoid crash
    }
}
