# Installs the ux-first-planning plugin for every project on this computer (user scope).
# Run in PowerShell:  irm https://raw.githubusercontent.com/McJonAlds09/JM_Agents-and-Skills/main/scripts/install-windows.ps1 | iex

$repo = 'McJonAlds09/JM_Agents-and-Skills'

if (-not (Get-Command claude -ErrorAction SilentlyContinue)) {
    Write-Host "Claude Code command-line tool not found. Install it first: npm install -g @anthropic-ai/claude-code" -ForegroundColor Red
    return
}

Write-Host "1/3 Removing any old 'jm-tools' entry (safe if there is none)..."
claude plugin marketplace remove jm-tools 2>$null | Out-Null

Write-Host "2/3 Adding the marketplace from GitHub..."
claude plugin marketplace add $repo
if ($LASTEXITCODE -ne 0) {
    Write-Host "GitHub add failed (often: git not installed). Using a downloaded copy instead..." -ForegroundColor Yellow
    $dest = Join-Path $env:USERPROFILE '.claude\jm-tools-src'
    $zip  = Join-Path $env:TEMP 'jm-tools.zip'
    Invoke-WebRequest "https://github.com/$repo/archive/refs/heads/main.zip" -OutFile $zip
    Remove-Item $dest -Recurse -Force -ErrorAction SilentlyContinue
    Expand-Archive $zip -DestinationPath $dest -Force
    $src = Join-Path $dest 'JM_Agents-and-Skills-main'
    claude plugin marketplace add $src
    if ($LASTEXITCODE -ne 0) { Write-Host "Still failing. Copy the full error above and send it to Claude." -ForegroundColor Red; return }
    Write-Host "Note: to update later, run this script again (the downloaded copy doesn't update itself)." -ForegroundColor Yellow
}

Write-Host "3/3 Installing the plugin for all projects..."
claude plugin install ux-first-planning@jm-tools --scope user
claude plugin list
Write-Host "Done. Restart Claude Code, then type /plan" -ForegroundColor Green
