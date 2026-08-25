# PowerShell script to auto-update and push changes to GitHub
param(
    [string]$CommitMessage = "Update personal portfolio website"
)

# Ensure Git is in PATH if not already loaded in current session
$gitPath = "C:\Program Files\Git\cmd"
if ($env:Path -notlike "*$gitPath*") {
    $env:Path = "$gitPath;$env:Path"
}

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Aldi Portfolio - Git Push Assistant   " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan

# Check if git repository is initialized
if (-not (Test-Path ".git")) {
    Write-Host "[1/4] Menginisialisasi Git Repository..." -ForegroundColor Yellow
    git init
    git branch -M main
}

# Add all files
Write-Host "[2/4] Menambahkan semua perubahan (git add)..." -ForegroundColor Yellow
git add .

# Commit changes
Write-Host "[3/4] Melakukan commit dengan pesan: '$CommitMessage'..." -ForegroundColor Yellow
git commit -m "$CommitMessage"

# Check remote
$remoteUrl = git remote get-url origin 2>$null
if (-not $remoteUrl) {
    Write-Host "`n[!] Remote repository 'origin' belum disetel." -ForegroundColor Red
    Write-Host "Silakan masukkan URL repository GitHub kamu (contoh: https://github.com/alldyzz/aldi-personal-website.git):" -ForegroundColor White
    $inputUrl = Read-Host "URL GitHub Repo"
    if ($inputUrl) {
        git remote add origin $inputUrl
        Write-Host "Remote origin berhasil ditambahkan!" -ForegroundColor Green
    } else {
        Write-Host "Push dibatalkan karena tidak ada URL remote." -ForegroundColor Yellow
        exit
    }
}

# Push to origin
Write-Host "[4/4] Mengirim perubahan ke GitHub (git push)..." -ForegroundColor Yellow
git push -u origin main

Write-Host "`n[OK] Selesai! Website berhasil diupdate ke GitHub." -ForegroundColor Green
