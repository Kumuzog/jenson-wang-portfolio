<#
  一键发布：构建 → 提交 → 推送 GitHub → 等 Netlify 自动部署
  用法（在 site 文件夹里打开 PowerShell）：
      .\publish.ps1 "更新公告"
  如果提示「禁止运行脚本」，改用：
      powershell -ExecutionPolicy Bypass -File .\publish.ps1 "更新公告"
#>
param([string]$Message = "更新网站内容")

$ErrorActionPreference = 'Stop'
Set-Location -Path $PSScriptRoot

$siteUrl = 'https://fluffy-gnome-b6154e.netlify.app/'

function Get-BuildHash([string]$html) {
  if ($html -match 'assets/index-([A-Za-z0-9_-]+)\.js') { return $Matches[1] }
  return ''
}

Write-Host '[1/4] 构建中...' -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) { throw '构建失败，先看上面的报错' }

Write-Host '[2/4] 提交改动...' -ForegroundColor Cyan
git add -A
if (-not (git status --porcelain)) {
  Write-Host '没有检测到改动，不用发布。' -ForegroundColor Yellow
  exit 0
}
git commit -m $Message | Out-Null

Write-Host '[3/4] 推送到 GitHub...' -ForegroundColor Cyan
$pushed = $false
for ($i = 1; $i -le 6; $i++) {
  git push origin main
  if ($LASTEXITCODE -eq 0) { $pushed = $true; break }
  Write-Host "推送失败（第 $i 次），10 秒后重试..." -ForegroundColor Yellow
  Start-Sleep -Seconds 10
}
if (-not $pushed) { throw '推送失败：通常是 github.com 连不上，换个网络或过会儿再运行一次' }

Write-Host '[4/4] 等 Netlify 部署（一般 15~60 秒）...' -ForegroundColor Cyan
$old = Get-BuildHash((Invoke-WebRequest $siteUrl -UseBasicParsing).Content)
for ($i = 1; $i -le 40; $i++) {
  Start-Sleep -Seconds 6
  try {
    $html = (Invoke-WebRequest $siteUrl -UseBasicParsing -Headers @{ 'Cache-Control' = 'no-cache' }).Content
    $now = Get-BuildHash($html)
    if ($now -and $now -ne $old) {
      Write-Host "已上线：$siteUrl" -ForegroundColor Green
      exit 0
    }
  } catch { }
}
Write-Host '推送成功。如果这次改的是文字/样式，通常是 Netlify 还在构建；如果只改了说明文档或脚本，打包产物不变属于正常，直接刷新网站确认即可。' -ForegroundColor Yellow
exit 0
