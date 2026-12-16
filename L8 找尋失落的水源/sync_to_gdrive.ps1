# sync_to_gdrive.ps1
# 同步 115國文二上 第八課〈找尋失落的水源〉教材成果至 Google 雲端硬碟

$srcDir = "C:\Users\user\Documents\115國文電子書\L8 找尋失落的水源"
$gdriveBase = "G:\我的雲端硬碟\新港特教 君\課程與教學\教材庫\國文\115上 第8課 找尋失落的水源"

$targetSystem = Join-Path $gdriveBase "電子書"
$targetWorksheet = Join-Path $gdriveBase "學習單"
$targetWorksheetWord = Join-Path $targetWorksheet "Word檔"

if (-not (Test-Path $targetSystem)) { New-Item -ItemType Directory -Path $targetSystem -Force | Out-Null }
if (-not (Test-Path $targetWorksheet)) { New-Item -ItemType Directory -Path $targetWorksheet -Force | Out-Null }
if (-not (Test-Path $targetWorksheetWord)) { New-Item -ItemType Directory -Path $targetWorksheetWord -Force | Out-Null }

Write-Host "開始同步 L8〈找尋失落的水源〉教材成果至 Google 雲端硬碟..." -ForegroundColor Cyan

# 1. 電子書主檔、題庫彙整檔與資產資料夾
Copy-Item (Join-Path $srcDir "index.html") $targetSystem -Force
Copy-Item (Join-Path $srcDir "L8_找尋失落的水源_完整評量題庫彙整_可編輯檔.md") $targetSystem -Force

$targetSystemAssets = Join-Path $targetSystem "assets"
if (Test-Path $targetSystemAssets) { Remove-Item $targetSystemAssets -Recurse -Force }
Copy-Item (Join-Path $srcDir "assets") $targetSystem -Recurse -Force
Write-Host "電子書系統與預留圖資資料夾同步完成 (電子書\index.html, assets, 題庫檔)" -ForegroundColor Green

# 2. 學習單 20 份 Word 檔（詞語一、詞語二、解釋、相似字）
$wordSrcDir = Join-Path $srcDir "學習單\Word檔"
if (Test-Path $wordSrcDir) {
    Get-ChildItem "$wordSrcDir\*.docx" | ForEach-Object {
        try {
            Copy-Item $_.FullName $targetWorksheetWord -Force -ErrorAction Stop
        } catch {
            Write-Warning "略過鎖定檔案（可能正在 Word 中開啟）：$($_.Name)"
        }
    }
    Write-Host "學習單 Word 檔同步作業完成至 學習單\Word檔" -ForegroundColor Green
}

Write-Host "L8〈找尋失落的水源〉全套成果已同步至 Google 雲端硬碟！" -ForegroundColor Yellow
