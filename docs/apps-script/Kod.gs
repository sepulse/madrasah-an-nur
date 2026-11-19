/**
 * Penerima borang Daftar Minat / Pertanyaan — Madrasah Tahfiz An Nur Gedong
 *
 * Tampal skrip ini dalam Google Sheet madrasah: Extensions → Apps Script.
 * Arahan penuh: docs/apps-script/ARAHAN.md
 * Tiada kunci rahsia diperlukan; skrip menulis ke Sheet tempat ia dipasang.
 */

const NAMA_TAB = "Pendaftaran";
const LAJUR = ["Masa", "Jenis", "Nama penjaga", "No. telefon", "Peringkat", "Umur anak", "Mesej", "Persetujuan PDPA"];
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
  const jenis = teks(p.jenis, 30) || "Daftar minat";

  if (!nama || !telefon || !peringkat || p.persetujuan !== "ya") {
    return balas({ ok: false, ralat: "Sila lengkapkan semua medan wajib dan tandakan persetujuan." });
  }
  if (!/^[0-9+\-\s()]{9,20}$/.test(telefon)) return balas({ ok: false, ralat: "Nombor telefon tidak sah." });
  if (PERINGKAT.indexOf(peringkat) < 0) return balas({ ok: false, ralat: "Peringkat tidak sah." });
  const nUmur = umur ? Number(umur) : "";
  if (umur && !(Number.isInteger(nUmur) && nUmur >= 5 && nUmur <= 20)) return balas({ ok: false, ralat: "Umur anak mesti antara 5 dan 20 tahun." });

  // Had kekerapan: hantaran yang sama (telefon, jenis, peringkat, umur) sekali setiap 2 minit.
  const cache = CacheService.getScriptCache();
  const kunciTel = ["dup", telefon.replace(/\D/g, ""), jenis, peringkat, nUmur].join("|");
  if (cache.get(kunciTel)) {
    return balas({ ok: false, ralat: "Maklumat dengan nombor ini baru sahaja diterima. Sila tunggu sebentar sebelum menghantar semula." });
  }

  const kunci = LockService.getScriptLock();
  kunci.waitLock(10000);
  try {
    // Telefon disimpan sebagai teks (awalan ') supaya sifar di hadapan tidak hilang.
    helaian().appendRow([new Date(), selamat(jenis), selamat(nama), "'" + telefon, peringkat, nUmur, selamat(mesej), "Ya"]);
  } finally {
    kunci.releaseLock();
  }
  cache.put(kunciTel, "1", 120);
  return balas({ ok: true });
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
  }
  return sh;
}

function teks(v, had) {
  return String(v == null ? "" : v).trim().slice(0, had);
}

// Elak teks pengguna dibaca sebagai formula oleh Google Sheets.
function selamat(s) {
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function balas(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
