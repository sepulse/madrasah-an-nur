# Borang Daftar Minat → Google Sheet: arahan pemasangan

Borang pada `daftar-minat.html` menghantar maklumat ke
Google Sheet milik madrasah melalui Google Apps Script. Ia percuma dan tidak
memerlukan pelayan sendiri. Pemasangan dibuat **sekali sahaja** (lebih kurang 15 minit).

Gunakan akaun Google **madrasah** (contoh `madrasahtahfizannurgedong@gmail.com`),
bukan akaun peribadi, supaya data kekal milik madrasah.

## 1. Cipta Google Sheet

1. Log masuk ke akaun Google madrasah dan buka <https://sheets.new>.
2. Namakan fail, contoh **Daftar Minat Kemasukan 2027**.

## 2. Tampal skrip

1. Dalam Sheet itu, pilih **Extensions → Apps Script**.
2. Padam semua kod dalam `Code.gs`, kemudian salin dan tampal seluruh kandungan
   fail [`Kod.gs`](Kod.gs) dalam folder ini.
3. Klik ikon **Save** (cakera).

## 3. Deploy sebagai web app

1. Klik **Deploy → New deployment**.
2. Klik ikon gear di sebelah *Select type* → pilih **Web app**.
3. Isi:
   - *Description*: `Borang daftar minat`
   - *Execute as*: **Me** (akaun madrasah)
   - *Who has access*: **Anyone**
4. Klik **Deploy**, kemudian **Authorize access** dan pilih akaun madrasah.
   Jika muncul amaran *Google hasn't verified this app*, klik **Advanced →
   Go to … (unsafe)** — ini skrip madrasah sendiri, bukan aplikasi luar.
5. Salin **Web app URL** (berakhir dengan `/exec`).
6. Uji: tampal URL itu dalam pelayar. Ia patut memaparkan
   *Penerima borang Madrasah Tahfiz An Nur Gedong aktif.*

## 4. Sambungkan laman

Dalam `kandungan/kandungan.js`, bahagian `kemasukan`:

```js
borangAktif: true,
borangUrl: "https://script.google.com/macros/s/XXXX/exec",
```

Kemudian naikkan nilai `?v=` dalam semua fail `.html` (lihat README) dan
muat naik laman. Hantar satu borang ujian — satu baris patut muncul dalam tab
**Pendaftaran** dalam Sheet (tab ini dicipta secara automatik). Padam baris
ujian selepas itu.

Untuk menutup borang (contoh selepas pengambilan tamat), tetapkan
`borangAktif: false`. Laman akan memaparkan mesej "belum dibuka" bersama nombor
telefon Admin Madrasah.

## 5. Kongsi dengan pentadbiran madrasah

1. Dalam Sheet, klik **Share**.
2. Masukkan e-mel pentadbir yang menguruskan kemasukan sahaja.
   - **Viewer** — boleh lihat sahaja.
   - **Editor** — boleh tanda status / padam baris. Beri hanya kepada yang perlu.
3. Pastikan *General access* kekal **Restricted** — jangan pilih
   *Anyone with the link*, kerana Sheet mengandungi nama dan telefon ibu bapa.

Pilihan: untuk menerima e-mel setiap kali ada pendaftaran baharu, buka
**Tools → Notification settings → Edit notifications** dalam Sheet dan pilih
*Any changes are made* → *Email – right away*.

## Mengemas kini skrip

Jika `Kod.gs` diubah: tampal versi baharu, kemudian **Deploy → Manage
deployments → (pensel) Edit → Version: New version → Deploy**. URL kekal sama,
jadi `kandungan.js` tidak perlu diubah.

### E-mel pengesahan automatik

Jika penjaga mengisi medan **E-mel**, skrip menghantar e-mel pengesahan ringkas
daripada akaun Google madrasah (fungsi `hantarPengesahan` dalam `Kod.gs`).
Status direkodkan dalam lajur **Pengesahan e-mel** (*Dihantar* / *Tidak dihantar*).
Lajur *E-mel* dan *Pengesahan e-mel* ditambah sendiri ke baris tajuk tab
**Pendaftaran** pada hantaran pertama.

Kali pertama versi ini dipasang, skrip memerlukan kebenaran baharu untuk
menghantar e-mel:

1. Dalam editor Apps Script, pilih fungsi `doGet` dan klik **Run**.
2. Klik **Review permissions**, pilih akaun madrasah dan benarkan
   *Send email as you*.
3. Kemudian **Deploy → Manage deployments → Edit → Version: New version → Deploy**.

Had: Gmail percuma membenarkan lebih kurang 100 e-mel sehari, dan setiap alamat
hanya menerima satu e-mel pengesahan setiap 10 minit. Jika kuota habis atau
penghantaran gagal, pendaftaran tetap disimpan.

## Privasi (PDPA 2010)

- Borang mengumpul nama pelajar, peringkat, umur pelajar (2027), nama ibu bapa/penjaga (pilihan), telefon, e-mel (pilihan)
  dan mesej sahaja. Jangan tambah No. MyKad, alamat atau maklumat kesihatan.
- Penjaga mesti menandakan kotak persetujuan sebelum menghantar; lajur
  *Persetujuan PDPA* merekodkannya.
- Data disimpan di pelayan Google (di luar Malaysia). Ini dinyatakan dalam notis
  privasi pada borang (`kemasukan.notisPrivasi` dalam `kandungan.js`).
- Padam baris yang tidak lagi diperlukan selepas urusan kemasukan selesai, dan
  layan permintaan ibu bapa untuk menyemak atau memadam maklumat mereka.

## Perlindungan spam

- Medan tersembunyi (*honeypot*) `laman`: hantaran yang mengisinya diabaikan.
- Pengesahan di pelayan: medan wajib, format telefon, peringkat yang sah.
- Had kekerapan: hantaran yang sama (telefon, jenis, peringkat, umur) diterima sekali setiap 2 minit.
- Teks yang bermula dengan `=`, `+`, `-` atau `@` disimpan sebagai teks, bukan formula.
- E-mel pengesahan: satu e-mel bagi setiap alamat setiap 10 minit, maksimum 50 e-mel sehari
  (kiraan dalam *Script Properties*), dan nama dalam e-mel hanya boleh mengandungi huruf.

## Kemas kini melalui terminal (clasp)

Projek ini dihubungkan dengan clasp menggunakan pengguna bernama `madrasah`
(akaun Gmail madrasah). Akaun Google lain pada komputer yang sama tidak terjejas.

```powershell
cd docs/apps-script
npx -y @google/clasp@3 --user madrasah push --force
npx -y @google/clasp@3 --user madrasah deploy -i AKfycbyo3IUrIZxt0Rum3DJiZAPEEfu9QCpgIi0sbqdpXJKQ31CRMeqqCmiQulO_WeWJRxMPlA -d "Keterangan perubahan"
```

`deploy -i` mengemas kini deployment sedia ada, jadi URL web app kekal sama.
Log masuk kali pertama pada komputer baharu: `npx -y @google/clasp@3 login --user madrasah`
(Google Apps Script API mesti dihidupkan di <https://script.google.com/home/usersettings>).
