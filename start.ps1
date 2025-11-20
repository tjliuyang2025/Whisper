# 念念 App 启动脚本（当前窗口）
# 用法: .\start.ps1

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "          🌟 念念 Whisper 🌟            " -ForegroundColor Cyan
Write-Host "       记录思维演变的每一刻              " -ForegroundColor Gray
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""

# 进入项目目录
$projectPath = "C:\Users\Lenovo\Desktop\ai coding projects\whisper"
Set-Location $projectPath

# 刷新环境变量
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

# 添加常见的 npm 路径
$npmPaths = @(
    "$env:APPDATA\npm",
    "$env:ProgramFiles\nodejs",
    "$env:LOCALAPPDATA\npm"
)

foreach ($path in $npmPaths) {
    if (Test-Path $path) {
        $env:Path = "$path;$env:Path"
    }
}

Write-Host "📂 当前目录: $projectPath" -ForegroundColor Gray
Write-Host ""

# 停止占用端口的进程
Write-Host "🛑 检查并停止旧进程..." -ForegroundColor Yellow
$port = 8081
$process = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique
if ($process) {
    Stop-Process -Id $process -Force -ErrorAction SilentlyContinue
    Write-Host "   ✓ 已停止端口 $port 上的进程" -ForegroundColor Green
    Start-Sleep -Seconds 1
}

Write-Host ""
Write-Host "🚀 正在启动 Expo..." -ForegroundColor Green
Write-Host ""

# 直接在当前窗口启动
& npm start

