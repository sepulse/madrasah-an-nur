# Deploy laman ke Cloudflare Pages (akaun madrasah sahaja).
# Wrangler mesti disahkan dengan akaun madrasah: `npx wrangler@4 login`, atau token dalam .env
# (CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID). Lihat README, bahagian "Deploy ke Cloudflare Pages".
# Hanya fail laman disalin; .env, .git, docs dan README tidak dimuat naik.
# Folder functions/ (middleware redirect) dibaca terus oleh Wrangler daripada akar repo.
$ErrorActionPreference = "Stop"
$repo = Split-Path -Parent $PSScriptRoot
$keluar = Join-Path $env:TEMP "madrasah-an-nur-deploy"
if (Test-Path $keluar) { Remove-Item -Recurse -Force $keluar }
New-Item -ItemType Directory -Force $keluar | Out-Null
Copy-Item (Join-Path $repo "*.html") $keluar
# semakan.html ialah halaman semakan dalaman (nota penyelidikan) — jangan terbitkan.
Remove-Item (Join-Path $keluar "semakan.html") -ErrorAction SilentlyContinue
Copy-Item (Join-Path $repo "robots.txt") $keluar
Copy-Item (Join-Path $repo "sitemap.xml") $keluar
Copy-Item (Join-Path $repo "favicon.ico") $keluar
Copy-Item (Join-Path $repo "_headers") $keluar
Copy-Item -Recurse (Join-Path $repo "assets") $keluar
Copy-Item -Recurse (Join-Path $repo "kandungan") $keluar
Push-Location $repo
try {
  npx -y wrangler@4 pages deploy $keluar --project-name madrasah-an-nur --branch main --commit-dirty=true
} finally {
  Pop-Location
}
