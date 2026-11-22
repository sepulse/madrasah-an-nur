/**
 * Penerima borang Daftar Minat / Pertanyaan — Madrasah Tahfiz An Nur Gedong
 *
 * Tampal skrip ini dalam Google Sheet madrasah: Extensions → Apps Script.
 * Arahan penuh: docs/apps-script/ARAHAN.md
 * Tiada kunci rahsia diperlukan; skrip menulis ke Sheet tempat ia dipasang.
 */

const NAMA_TAB = "Pendaftaran";
const LAJUR = ["Masa", "Jenis", "Nama penjaga", "No. telefon", "Peringkat", "Umur anak", "Mesej", "Persetujuan PDPA", "E-mel", "Pengesahan e-mel"];
const JENIS = ["Daftar minat", "Pertanyaan kemasukan"];
const MADRASAH = "Madrasah Tahfiz An Nur Gedong";
const HAD_EMEL_SEHARI = 50; // had e-mel keluar sehari, di bawah kuota Gmail (~100)
const ADMIN_TEL = "013-950 2025";
const ADMIN_EMEL = ""; // isi alamat e-mel admin jika mahu menerima notifikasi ringkasan setiap pendaftaran
const PERINGKAT = ["Tingkatan 1", "Tingkatan 2", "Tingkatan 3"];

function doPost(e) {
  const p = (e && e.parameter) || {};

  // Perangkap spam: manusia tidak nampak medan "laman"; bot biasanya mengisinya.
  // Balas "berjaya" supaya bot tidak mencuba lagi, tetapi jangan simpan.
  if (p.laman) return balas({ ok: true });

  const nama = teks(p.nama, 100);
  const telefon = teks(p.telefon, 20);
  const peringkat = teks(p.peringkat, 30);
  const umur = teks(p.umur, 4);
  const mesej = teks(p.mesej, 1000);
  // Hanya jenis yang dikenali; nilai lain daripada klien diabaikan.
  const jenis = JENIS.indexOf(teks(p.jenis, 30)) >= 0 ? teks(p.jenis, 30) : JENIS[0];
  const emel = teks(p.emel, 120).toLowerCase();

  if (!nama || !telefon || !peringkat || p.persetujuan !== "ya") {
    return balas({ ok: false, ralat: "Sila lengkapkan semua medan wajib dan tandakan persetujuan." });
  }
  if (!/^[0-9+\-\s()]{9,20}$/.test(telefon)) return balas({ ok: false, ralat: "Nombor telefon tidak sah." });
  if (emel && !/^[^\s@<>",;]+@[^\s@<>",;]+\.[a-z]{2,}$/.test(emel)) return balas({ ok: false, ralat: "Alamat e-mel tidak sah." });
  if (PERINGKAT.indexOf(peringkat) < 0) return balas({ ok: false, ralat: "Peringkat tidak sah." });
  const nUmur = umur ? Number(umur) : "";
  if (umur && !(Number.isInteger(nUmur) && nUmur >= 5 && nUmur <= 20)) return balas({ ok: false, ralat: "Umur anak mesti antara 5 dan 20 tahun." });

  // Had kekerapan: hantaran yang sama (telefon, jenis, peringkat, umur) sekali setiap 2 minit.
  const cache = CacheService.getScriptCache();
  const kunciTel = ["dup", telefon.replace(/\D/g, ""), jenis, peringkat, nUmur].join("|");
  if (cache.get(kunciTel)) {
    return balas({ ok: false, ralat: "Maklumat dengan nombor ini baru sahaja diterima. Sila tunggu sebentar sebelum menghantar semula." });
  }

  // Simpan dahulu; e-mel pengesahan hanya dihantar selepas baris berjaya disimpan.
  const kunci = LockService.getScriptLock();
  kunci.waitLock(10000);
  let sh, baris;
  const masa = new Date();
  try {
    sh = helaian();
    // Telefon disimpan sebagai teks (awalan ') supaya sifar di hadapan tidak hilang.
    sh.appendRow([masa, selamat(jenis), selamat(nama), "'" + telefon, peringkat, nUmur, selamat(mesej), "Ya",
      selamat(emel), emel ? "Menghantar…" : ""]);
    baris = sh.getLastRow();
  } finally {
    kunci.releaseLock();
  }
  cache.put(kunciTel, "1", 120);

  let emelDihantar = false;
  if (emel) {
    emelDihantar = hantarPengesahan(cache, emel, nama, jenis, peringkat);
    sh.getRange(baris, LAJUR.length).setValue(emelDihantar ? "Dihantar" : "Tidak dihantar");
  }
  if (ADMIN_EMEL) {
    hantarNotifikasiAdmin(masa, jenis, nama, telefon, peringkat, nUmur, emel, mesej);
  }
  return balas({ ok: true, emel: emelDihantar });
}

// Tempah satu slot daripada kuota harian `emel-hari|*` di bawah LockService
// sambil membersihkan kunci hari-hari lepas daripada PropertiesService.
function tempahSlotEmelHarian() {
  const kunciHari = "emel-hari|" + Utilities.formatDate(new Date(), "Asia/Kuala_Lumpur", "yyyy-MM-dd");
  const kunci = LockService.getScriptLock();
  kunci.waitLock(10000);
  try {
    const prop = PropertiesService.getScriptProperties();
    const semua = prop.getProperties();
    Object.keys(semua).forEach((k) => {
      if (k.indexOf("emel-hari|") === 0 && k !== kunciHari) {
        prop.deleteProperty(k);
      }
    });
    const bilHari = Number(semua[kunciHari] || 0);
    if (bilHari >= HAD_EMEL_SEHARI) return null;
    if (MailApp.getRemainingDailyQuota() < 1) return null;
    prop.setProperty(kunciHari, String(bilHari + 1));
    return kunciHari;
  } finally {
    kunci.releaseLock();
  }
}

function pulangkanSlotEmelHarian(kunciHari) {
  if (!kunciHari) return;
  const kunci = LockService.getScriptLock();
  kunci.waitLock(10000);
  try {
    const prop = PropertiesService.getScriptProperties();
    const bilHari = Number(prop.getProperty(kunciHari) || 0);
    if (bilHari > 0) prop.setProperty(kunciHari, String(bilHari - 1));
  } finally {
    kunci.releaseLock();
  }
}

// E-mel pengesahan automatik kepada penjaga. Kegagalan menghantar tidak
// menggagalkan pendaftaran; status direkodkan dalam lajur "Pengesahan e-mel".
// Had: satu e-mel bagi setiap alamat setiap 10 minit, dan kuota harian Gmail.
function hantarPengesahan(cache, emel, nama, jenis, peringkat) {
  const kunciEmel = "emel|" + emel;
  if (cache.get(kunciEmel)) return false;
  const kunciHari = tempahSlotEmelHarian();
  if (!kunciHari) return false;
  // Nama hanya huruf, ruang dan . ' @ / - supaya e-mel tidak boleh membawa pautan atau teks lain.
  nama = nama.replace(/[^\p{L}\s.'@\/-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 60) || "Tuan/Puan";
  try {
    const masa = Utilities.formatDate(new Date(), "Asia/Kuala_Lumpur", "d/M/yyyy, h:mm a");
    MailApp.sendEmail({
      to: emel,
      name: MADRASAH,
      subject: "Pengesahan: " + jenis + " diterima — " + MADRASAH,
      body: [
        "Assalamualaikum " + nama + ",",
        "",
        "Terima kasih. Maklumat " + jenis.toLowerCase() + " anda untuk " + peringkat + " telah kami terima pada " + masa + ".",
        "",
        "Pihak madrasah akan menghubungi anda melalui nombor telefon yang diberikan.",
        "Untuk pertanyaan, hubungi Admin Madrasah di " + ADMIN_TEL + ".",
        "",
        "Sekian, terima kasih.",
        MADRASAH,
        "",
        "—",
        "E-mel ini dihantar secara automatik. Jika anda tidak mengisi borang ini, sila abaikan e-mel ini."
      ].join("\n")
    });
    cache.put(kunciEmel, "1", 600);
    return true;
  } catch (err) {
    pulangkanSlotEmelHarian(kunciHari);
    console.error("Gagal menghantar e-mel pengesahan: " + err);
    return false;
  }
}

// Notifikasi pilihan kepada admin apabila ADMIN_EMEL diisi.
function hantarNotifikasiAdmin(masa, jenis, nama, telefon, peringkat, nUmur, emel, mesej) {
  const kunciHari = tempahSlotEmelHarian();
  if (!kunciHari) return false;
  try {
    const masaPaparan = Utilities.formatDate(masa, "Asia/Kuala_Lumpur", "d/M/yyyy, h:mm a");
    MailApp.sendEmail({
      to: ADMIN_EMEL,
      name: MADRASAH,
      subject: "[Borang Laman] " + jenis + " baharu — " + nama,
      body: [
        "Pendaftaran / pertanyaan baharu diterima melalui laman web " + MADRASAH + ":",
        "",
        "Masa      : " + masaPaparan,
        "Jenis     : " + jenis,
        "Nama      : " + nama,
        "Telefon   : " + telefon,
        "Peringkat : " + peringkat,
        "Umur anak : " + (nUmur || "—"),
        "E-mel     : " + (emel || "—"),
        "Mesej     : " + (mesej || "—")
      ].join("\n")
    });
    return true;
  } catch (err) {
    pulangkanSlotEmelHarian(kunciHari);
    console.error("Gagal menghantar notifikasi admin: " + err);
    return false;
  }
}

// Buka URL web app dalam pelayar untuk memastikan ia aktif.
function doGet() {
  return ContentService.createTextOutput("Penerima borang Madrasah Tahfiz An Nur Gedong aktif.");
}

function helaian() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(NAMA_TAB);
  if (!sh) {
    sh = ss.insertSheet(NAMA_TAB);
    sh.appendRow(LAJUR);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, LAJUR.length).setFontWeight("bold");
  } else if (sh.getRange(1, LAJUR.length).getValue() !== LAJUR[LAJUR.length - 1]) {
    // Tab sedia ada (sebelum lajur e-mel ditambah): lengkapkan baris tajuk.
    sh.getRange(1, 1, 1, LAJUR.length).setValues([LAJUR]).setFontWeight("bold");
  }
  return sh;
}

function teks(v, had) {
  return String(v == null ? "" : v).trim().slice(0, had);
}

// Elak teks pengguna dibaca sebagai formula oleh Google Sheets (termasuk awalan tab/CR/LF atau ruang sebelum aksara formula).
function selamat(s) {
  const str = String(s == null ? "" : s);
  return /^[=+\-@\t\r\n]/.test(str) || /^[=+\-@]/.test(str.trim()) ? "'" + str : str;
}

function balas(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
