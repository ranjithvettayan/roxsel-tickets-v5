<#
  Roxsel Tickets v5 (QA Fixed) — One-Click Build, Verification & Netlify Zip Script
  Usage (from PowerShell):
    cd d:\Rox_ticket_documents\roxsel_v5_qa_fixed
    .\BUILD_AND_VERIFY.ps1

  Notes:
    - Keeps ..\roxsel_v4_netlify_update\ and ..\sun_6_dec\ completely UNTOUCHED (read-only).
    - Generates .\netlify_deploy\ and .\Roxsel_v5_QA_Fixed.zip.
    - Runs .\generator\verify-site.mjs to validate JS syntax, internal links,
      British English compliance, canonical UK-draft-v4 fees, dev-leak removal,
      QA regression guards, and EAN-13 / RXT1 QR credential unit tests.
#>
$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $Root

Write-Host "=== Roxsel Tickets v5 (QA Fixed) ===" -ForegroundColor Cyan

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Error "Node.js (v18+) is required on PATH. Install Node.js LTS from https://nodejs.org/ and re-run."
  exit 1
}

$nodeVer = & node -v
Write-Host "Using Node.js $nodeVer" -ForegroundColor Green

Write-Host "`n[1/2] Building static site, Netlify Functions, and zip..." -ForegroundColor Yellow
& node ".\generator\build-html-v3.mjs"
if ($LASTEXITCODE -ne 0) {
  Write-Error "Build failed with exit code $LASTEXITCODE."
  exit $LASTEXITCODE
}

Write-Host "`n[2/2] Running automated QA verification..." -ForegroundColor Yellow
& node ".\generator\verify-site.mjs"
if ($LASTEXITCODE -ne 0) {
  Write-Error "Verification failed with exit code $LASTEXITCODE."
  exit $LASTEXITCODE
}

$deployDir = Join-Path $Root "netlify_deploy"
$zipFile = Join-Path $Root "Roxsel_v5_QA_Fixed.zip"
$htmlCount = (Get-ChildItem -Path $deployDir -Recurse -Filter "*.html" | Where-Object { $_.FullName -notlike "*\assets\*" }).Count
$embedCount = (Get-ChildItem -Path (Join-Path $deployDir "assets") -Filter "*.html" -ErrorAction SilentlyContinue).Count

Write-Host "`n=== SUCCESS ===" -ForegroundColor Green
Write-Host "  App HTML screens : $htmlCount (includes root index.html redirect)"
Write-Host "  Embedded modules : $embedCount"
Write-Host "  Deploy folder    : $deployDir"
Write-Host "  Netlify zip      : $zipFile"
Write-Host "`nTo deploy to Netlify: deploy $deployDir (or drag-and-drop $zipFile onto https://app.netlify.com/drop)" -ForegroundColor Cyan
Write-Host "To run locally:       cd netlify_deploy; node serve.mjs  (then open http://127.0.0.1:4173/)" -ForegroundColor Cyan
