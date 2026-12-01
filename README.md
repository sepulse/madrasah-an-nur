# Laman web Madrasah Tahfiz An Nur Gedong (MTANG)

Laman rasmi madrasah, **live di <https://mtag.com.my>** (dihos di Cloudflare Pages, projek
`madrasah-an-nur`). Laman statik (HTML, CSS, JavaScript biasa): tiada langkah binaan dan tiada
pangkalan data.

> **Versi live ialah versi mutlak.** `origin/main` di GitHub mesti sentiasa sama dengan apa yang
> di-deploy ke mtag.com.my. Tarik (`git pull`) sebelum mula, komit, deploy, kemudian push.

## Melihat laman secara tempatan

```powershell
npx -y serve@14 -l 8080 .
```

kemudian buka http://localhost:8080. (Konfigurasi `.claude/launch.json` menjalankan arahan yang sama.)

Pautan dalaman menggunakan URL bersih tanpa `.html` (cth. `kemasukan`, `./` untuk Beranda), sama
seperti di Cloudflare Pages. `serve` menyokong URL bersih; `python -m http.server` tidak, jadi
menu tidak akan berfungsi dengannya.

## Mengubah kandungan

Semua teks, berita, foto, hubungan dan maklumat kemasukan ada dalam **satu fail**:
`kandungan/kandungan.js`. Bahagian penting:

| Kunci | Kandungan |
|---|---|
| `hebahan` | Poster pengambilan, program pendidikan, kelebihan dan hala tuju |
| `kemasukan.dokumen` | Senarai PDF untuk dimuat turun ibu bapa (fail dalam `assets/dokumen/`) |
| `kemasukan.panduan` | Ringkasan Panduan Program Akademik 2027: struktur, kurikulum, jadual, syarat, proses, yuran, komitmen |
| `kemasukan.borangUrl` | Web app Apps Script untuk borang daftar minat (lihat `docs/apps-script/ARAHAN.md`) |
| `aktiviti`, `liputan` | Berita madrasah dan liputan media |
| `profil`, `sejarah`, `pengurusan` | Halaman Tentang Kami |

### Menambah atau mengganti dokumen muat turun

1. Letak fail PDF dalam `assets/dokumen/` dengan nama huruf kecil tanpa ruang
   (cth. `borang-permohonan-akademik-mtang-2028.pdf`).
2. Kemas kini entri dalam `kemasukan.dokumen` (tajuk, keterangan, `fail`, `saiz`). Entri
   `utama: true` dipaparkan dengan butang hijau.

### Gaya penulisan untuk laman awam

Laman sudah live: jangan paparkan teks berbunyi draf atau nota dalaman kepada pelawat, contohnya
"Sumber: …", "menurut …", "dalam rekod portal", "akan dikemas kini selepas disahkan" atau
"perlu disahkan". Nota semakan disimpan dalam medan `catatan` (hanya dipaparkan dalam mod draf).

Nombor pendaftaran rasmi mengikut borang permohonan madrasah: **Majlis Islam Sarawak MIS-SAR-49**,
**JAKIM YZH 8301**.

## Mod draf dan mod awam

- `tetapan.mod: "awam"` (tetapan semasa): tiada bar draf, label status atau nota semakan.
- `tetapan.mod: "draf"`: label status, nota `catatan`, bahagian semakan dalaman dan `semakan.html`
  dipaparkan. Butang **Pratonton laman awam** menunjukkan rupa laman selepas diterbitkan.
- `tetapan.awamIkutDraf: true` (tetapan semasa): laman awam memaparkan semua item tanpa
  menapis mengikut `status`. Tukar kepada `false` untuk hanya memaparkan item berstatus
  `rasmi`/`facebook`/`media` atau yang ditanda `diluluskan: true`.

## Kemas kini laman live

1. Selepas mengubah CSS/JS/kandungan, tukar nilai `?v=` pada pautan `gaya.css`, `kandungan.js` dan
   `app.js` dalam **semua** fail `.html` (format `?v=TTTTBBHHx`, cth. `?v=20261201a`) supaya pelayar
   memuat turun versi baharu, bukan salinan cache lama.
2. Komit perubahan.
3. Deploy (lihat bawah). **Tunggu kira-kira satu minit** sebelum menyemak
   <https://mtag.com.my>: jika fail `?v=` baharu dibuka sebelum deploy tersebar ke semua edge,
   Cloudflare boleh menyimpan salinan lama di bawah URL baharu (dihadkan 10 minit oleh `_headers`).
4. `git push origin main`.

## Deploy ke Cloudflare Pages

```powershell
cd "D:\Project\madrasah an-nur"
powershell -ExecutionPolicy Bypass -File .\skrip\deploy-cloudflare.ps1
```

Skrip menyalin fail HTML, `assets/` dan `kandungan/` sahaja ke folder sementara, kemudian
memuat naik dengan Wrangler ke projek Pages `madrasah-an-nur` (domain mtag.com.my, juga
<https://madrasah-an-nur.pages.dev>). Folder `docs/`, `versi-baharu/`, `.git` dan README tidak
dimuat naik.

**Akaun Cloudflare:** projek ini milik akaun Cloudflare madrasah, bukan akaun peribadi. Wrangler
perlu disahkan dengan akaun itu melalui salah satu cara:

- **Log masuk Wrangler** (cara yang digunakan sekarang). Jalankan `npx wrangler@4 login`, log masuk
  ke akaun madrasah di pelayar dan klik *Allow*. Semak dengan `npx wrangler@4 whoami`.
  Log masuk ini menggantikan akaun Wrangler lain pada komputer yang sama.
- **Token dalam `.env`** (tidak masuk git): buat fail `.env` di akar repo dengan
  `CLOUDFLARE_API_TOKEN=…` dan `CLOUDFLARE_ACCOUNT_ID=…` daripada akaun madrasah.

Jika deploy gagal dengan *"The Pages project "madrasah-an-nur" does not exist"*, Wrangler sedang
menggunakan akaun yang salah.

Apps Script (borang daftar minat → Google Sheet) dikemas kini melalui clasp. Lihat
`docs/apps-script/ARAHAN.md`.

## SEO

- Halaman awam boleh diindeks. `404.html` dan `semakan.html` kekal `noindex`, dan `semakan.html`
  tidak dimuat naik oleh skrip deploy.
- Cloudflare Pages membuang `.html` daripada URL (`/kemasukan.html` → `/kemasukan`), jadi
  `canonical`, `og:url` dan `sitemap.xml` menggunakan URL tanpa `.html`.
- `robots.txt` dan `sitemap.xml` di akar repo. Tambah halaman baharu ke `sitemap.xml` dan
  kemas kini `lastmod` apabila kandungan berubah.
- `index.html` mengandungi data berstruktur JSON-LD (`School`): nama, alamat, telefon, logo, Facebook.
- Cloudflare menambah blok "content signals" sendiri di atas `robots.txt` (tetapan *Managed robots.txt*).

## Cache dan ikon

- `_headers` menetapkan cache pelayar: CSS, JS dan `kandungan/` setahun (kerana dipanggil dengan
  `?v=`), gambar dan ikon 30 hari, PDF dalam `assets/dokumen/` sehari. **Jika mengganti gambar,
  guna nama fail baharu**, jika tidak pelawat lama mungkin melihat gambar lama sehingga 30 hari.
- Ikon tab: `favicon.ico` (akar) dan `assets/img/ikon/favicon-32.png`; ikon skrin utama telefon:
  `assets/img/ikon/apple-touch-icon.png` (180 px, latar putih). Dijana daripada
  `assets/img/logo/logo-asal-lutsinar.png`.
- Logo di laman: `logo-200.webp` (kepala dan kaki) dan `logo-400.webp` (halaman Tentang), ditetapkan
  dalam `tetapan.logo` / `tetapan.logoBesar`. PNG asal hanya untuk JSON-LD dan penjanaan ikon.
- Gambar pratonton perkongsian (`og:image`): `assets/img/foto/og-mtag-1200x630.jpg`.
- PDF besar dimampatkan sebelum dimuat naik (gambar RGB → JPEG kualiti 80, resolusi kekal). Panduan
  2027 turun daripada 5.0 MB ke 2.1 MB; asal ada dalam sejarah git.
- `_headers` juga menetapkan header keselamatan untuk semua halaman (HSTS, `X-Frame-Options`,
  `Permissions-Policy`).

- `functions/_middleware.js` (Pages Function) menghantar `www.mtag.com.my` dan
  `madrasah-an-nur.pages.dev` ke `https://mtag.com.my` dengan redirect 301. URL pratonton deploy
  (`<hash>.madrasah-an-nur.pages.dev`) tidak diredirect. Wrangler membaca folder `functions/`
  daripada akar repo semasa deploy.

## Struktur

```
index.html, tentang.html, pengajian.html, aktiviti.html, galeri.html, kemasukan.html,
daftar-minat.html, sumbangan.html, hubungi.html, semakan.html, 404.html
kandungan/kandungan.js   ← sunting kandungan di sini
assets/css/gaya.css      ← reka bentuk (warna daripada logo)
assets/js/app.js         ← enjin paparan
assets/img/              ← logo, foto dan poster hebahan
assets/dokumen/          ← PDF untuk dimuat turun (borang permohonan, panduan)
docs/apps-script/        ← penerima borang daftar minat → Google Sheet (ARAHAN.md)
skrip/                   ← skrip deploy Cloudflare
versi-baharu/            ← salinan percubaan reka bentuk (tidak di-deploy)
```

Bahan sumber penyelidikan: `D:\Sepul Lab\Madrasah Annur - Bahan Laman Web`.
