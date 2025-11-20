# 念念 App 开发启动脚本
# 用法: 
#   .\dev.ps1           # 本地网络模式
#   .\dev.ps1 -tunnel   # 隧道模式（可以在任何网络访问）

param(
    [switch]$tunnel = $false
)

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

Write-Host "📂 项目目录: $projectPath" -ForegroundColor Gray

# 检查模式
if ($tunnel) {
    Write-Host "🌐 模式: 隧道模式（可在任何网络访问）" -ForegroundColor Magenta
} else {
    Write-Host "📡 模式: 本地网络模式" -ForegroundColor Green
}

Write-Host ""
Write-Host "🧹 清除缓存..." -ForegroundColor Yellow

# 清除 .expo 缓存
if (Test-Path ".expo") {
    Remove-Item -Recurse -Force ".expo" -ErrorAction SilentlyContinue
    Write-Host "   ✓ 已清除 .expo 缓存" -ForegroundColor Gray
}

Write-Host ""
Write-Host "🚀 正在启动 Expo..." -ForegroundColor Green
Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Gray
Write-Host ""

# 根据参数启动
if ($tunnel) {
    npx expo start --clear --tunnel
} else {
    npx expo start --clear
}


