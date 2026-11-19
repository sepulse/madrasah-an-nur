# Deploy laman ke Cloudflare Pages (akaun madrasah sahaja).
# Token dibaca daripada .env (CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID) oleh Wrangler.
# Hanya fail laman disalin; .env, .git, docs dan README tidak dimuat naik.
$ErrorActionPreference = "Stop"
$repo = Split-Path -Parent $PSScriptRoot
$keluar = Join-Path $env:TEMP "madrasah-an-nur-deploy"
if (Test-Path $keluar) { Remove-Item -Recurse -Force $keluar }
New-Item -ItemType Directory -Force $keluar | Out-Null
Copy-Item (Join-Path $repo "*.html") $keluar
Copy-Item -Recurse (Join-Path $repo "assets") $keluar
Copy-Item -Recurse (Join-Path $repo "kandungan") $keluar
Push-Location $repo
try {
  npx -y wrangler@4 pages deploy $keluar --project-name madrasah-an-nur --branch main --commit-dirty=true
} finally {
  Pop-Location
}
