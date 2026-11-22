# Deploy laman ke Cloudflare Pages (akaun madrasah sahaja).
# Token dibaca daripada .env (CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID) oleh Wrangler.
# Hanya fail laman awam disalin; semakan.html, sumbangan.html (selagi tidak aktif),
# fail *-untuk-semak.*, .env, .git, docs dan README tidak dimuat naik.
$ErrorActionPreference = "Stop"
$repo = Split-Path -Parent $PSScriptRoot
$keluar = Join-Path $env:TEMP "madrasah-an-nur-deploy"
if (Test-Path $keluar) { Remove-Item -Recurse -Force $keluar }
New-Item -ItemType Directory -Force $keluar | Out-Null

$kandunganTeks = Get-Content (Join-Path $repo "kandungan\kandungan.js") -Raw
$sumbanganAktif = $kandunganTeks -match '(?s)sumbangan\s*:\s*\{[^}]*aktif\s*:\s*true'

$kecualiHtml = @("semakan.html")
if (-not $sumbanganAktif) {
  $kecualiHtml += "sumbangan.html"
}

Get-ChildItem -Path $repo -Filter "*.html" -File | Where-Object {
  $kecualiHtml -notcontains $_.Name
} | Copy-Item -Destination $keluar

foreach ($failMeta in @("robots.txt", "sitemap.xml")) {
  $laluanMeta = Join-Path $repo $failMeta
  if (Test-Path $laluanMeta) {
    Copy-Item $laluanMeta $keluar
  }
}

Copy-Item -Recurse (Join-Path $repo "assets") $keluar
Get-ChildItem -Path (Join-Path $keluar "assets") -Filter "*-untuk-semak.*" -Recurse -File | Remove-Item -Force
Copy-Item -Recurse (Join-Path $repo "kandungan") $keluar

Push-Location $repo
try {
  npx -y wrangler@4 pages deploy $keluar --project-name madrasah-an-nur --branch main --commit-dirty=true
} finally {
  Pop-Location
}
