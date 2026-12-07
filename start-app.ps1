$ErrorActionPreference = 'Stop'
$workspacePath = Split-Path -Parent $MyInvocation.MyCommand.Path
$nodeCommand = Get-Command node -ErrorAction SilentlyContinue

if (-not $nodeCommand) {
  Write-Host 'Node.js 18 이상이 필요합니다.' -ForegroundColor Yellow
  Read-Host 'Enter를 누르면 닫힙니다'
  exit 1
}

Remove-Item Env:GEMINI_API_KEY -ErrorAction SilentlyContinue
$env:PORT = '4173'
$stdoutPath = Join-Path $env:TEMP 'constitution-app-server.log'
$stderrPath = Join-Path $env:TEMP 'constitution-app-server-error.log'
$serverProcess = Start-Process -FilePath $nodeCommand.Source -ArgumentList 'server.mjs' -WorkingDirectory $workspacePath -WindowStyle Hidden -PassThru -RedirectStandardOutput $stdoutPath -RedirectStandardError $stderrPath

Start-Sleep -Seconds 1
Start-Process 'http://127.0.0.1:4173'
Write-Host '앱은 이 PC에서만 열리며, 입력 내용은 외부 AI 서비스로 전송되지 않습니다.' -ForegroundColor Green
Write-Host '시범형 문답 도우미를 사용합니다. 사용을 마치면 Enter를 눌러 서버를 종료하세요.'
Read-Host '종료하려면 Enter'

if (-not $serverProcess.HasExited) {
  Stop-Process -Id $serverProcess.Id -Force
}


