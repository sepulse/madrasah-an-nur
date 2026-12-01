/*
 * Enjin paparan laman — membaca window.KANDUNGAN (kandungan/kandungan.js)
 * dan membina kepala, kaki serta isi setiap halaman.
 * Tidak perlu disunting untuk mengubah teks; sunting kandungan.js.
 */
(function () {
  "use strict";

  const K = window.KANDUNGAN;
  const S = K.sumber;
  const halaman = document.body.dataset.halaman;

  /* ---------------- Mod draf / awam ---------------- */
  const KUNCI_PRATONTON = "annur-pratonton";
  function bacaPratonton() {
    const p = new URLSearchParams(location.search).get("pratonton");
    try {
      if (p === "awam") localStorage.setItem(KUNCI_PRATONTON, "awam");
      if (p === "draf") localStorage.removeItem(KUNCI_PRATONTON);
      return localStorage.getItem(KUNCI_PRATONTON) === "awam";
    } catch (e) {
      return p === "awam";
    }
  }
  const modAsal = K.tetapan.mod;
  const pratontonAwam = modAsal === "draf" && bacaPratonton();
  const draf = modAsal === "draf" && !pratontonAwam;
  if (!draf) document.body.classList.add("mod-awam");
  if (modAsal === "draf") document.body.classList.add("ada-bar-draf");

  const STATUS_TERBIT = ["rasmi", "facebook", "media"];
  // Boleh dipaparkan dalam mod semasa?
  function boleh(f) {
    if (!f) return false;
    if (draf || K.tetapan.awamIkutDraf) return true;
    if (f.wajib || f.diluluskan === true) return true;
    if (f.diluluskan === false) return false;
    return STATUS_TERBIT.includes(f.status);
  }

  const LABEL = {
    rasmi: "Rekod rasmi",
    facebook: "Catatan madrasah",
    media: "Laporan media",
    sekunder: "Sumber sekunder",
    "perlu-sahkan": "Perlu disahkan",
    editorial: "Cadangan editorial"
  };

  /* ---------------- Utiliti ---------------- */
  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function sumberPertama(f) {
    return (f && f.sumber || []).map((k) => S[k]).filter(Boolean);
  }
  function lencana(f, status) {
    if (!draf || !f) return "";
    const st = status || f.status;
    // Label "Perlu disahkan" hanya dipaparkan dalam senarai semakan, bukan pada mockup
    if (st === "perlu-sahkan" && halaman !== "semakan") return "";
    const s = sumberPertama(f);
    const out = [];
    if (st) {
      const utama = s.find((x) => x.url);
      const tajuk = s.length ? "Sumber: " + s.map((x) => x.nama).join("; ") : "";
      out.push(utama
        ? `<a class="lencana lencana--${st}" href="${esc(utama.url)}" target="_blank" rel="noopener" title="${esc(tajuk)}">${LABEL[st] || st}</a>`
        : `<span class="lencana lencana--${st}" title="${esc(tajuk)}">${LABEL[st] || st}</span>`);
    }
    return out.join("");
  }
  // Status izin foto dijejak dalam senarai semakan sahaja
  function lencanaFoto() {
    return "";
  }
  function nota(t) {
    return draf && t ? `<span class="nota-draf">${esc(t)}</span>` : "";
  }
  function pautanSumber(f, kelas) {
    return sumberPertama(f).filter((s) => s.url).map((s) =>
      `<a class="${kelas || "kad-aktiviti__sumber"}" href="${esc(s.url)}" target="_blank" rel="noopener">${s.jenis === "facebook" ? "Lihat di Facebook" : esc(s.nama)} ${ikon("luar")}<span class="sr-only">(pautan luar)</span></a>`
    ).join(" ");
  }
  function $(sel, akar) { return (akar || document).querySelector(sel); }
  function $$(sel, akar) { return Array.from((akar || document).querySelectorAll(sel)); }

  /* ---------------- Ikon & motif ---------------- */
  const IKON = {
    facebook: '<path fill="currentColor" d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z"/>',
    lokasi: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/>',
    anakPanah: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6"/>',
    muatTurun: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    dokumen: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 3v5h5M9 13h6M9 17h4"/>',
    bawah: '<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M12 5v14M6 13l6 6 6-6"/>',
    atas: '<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="M12 19V5M6 11l6-6 6 6"/>',
    jeda: '<path fill="currentColor" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/>',
    main: '<path fill="currentColor" d="M8 5v14l11-7z"/>',
    menu: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h10"/>',
    tutup: '<path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/>',
    luar: '<path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    quran: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5v13"/><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M6.5 9h3M6.5 12h3M14.5 9h3M14.5 12h3"/>',
    kitab: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M5 4.5h11a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3z"/><path fill="none" stroke="currentColor" stroke-width="1.8" d="M5 17a3 3 0 0 1 3-3h11"/><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M9 8h6"/>',
    pensel: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5zM13.5 7l3 3"/>',
    bintang: '<path fill="currentColor" d="M12 2.5l2.4 3.4 4.1-.6-.6 4.1 3.4 2.4-3.4 2.4.6 4.1-4.1-.6L12 21.5l-2.4-3.4-4.1.6.6-4.1L2.7 12l3.4-2.4-.6-4.1 4.1.6z"/>',
    foto: '<rect x="3.5" y="5" width="17" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="10" r="1.8" fill="currentColor"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M4 17l5-4.5 3.5 3 3-2.5L20 17"/>',
    maklumat: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 11v5.5M12 7.6v.1"/>',
    amaran: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M12 3.5l9.5 16.5h-19z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M12 10v4.5M12 17.4v.1"/>',
    pertanyaan: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M4 5.5h16v10H10l-4.5 3.5v-3.5H4z"/><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M8 9.5h8M8 12.5h5"/>',
    hati: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    whatsapp: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M4 20l1.2-4A8 8 0 1 1 8 18.8z"/><path fill="currentColor" d="M9.2 8.3c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.4.5c-.1.1-.2.3 0 .5.6 1 1.4 1.7 2.4 2.2.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.2.4.4 0 .5-.2 1.2-.7 1.5-.6.4-1.3.5-2.1.3-1.6-.4-3.4-1.8-4.4-3.4-.6-1-.9-2-.6-2.9z"/>',
    berita: '<rect x="3.5" y="5" width="14" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" d="M17.5 9h3v8.5a1.5 1.5 0 0 1-3 0z"/><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M7 9h7M7 12h7M7 15h4"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M16 10.5l5-3v9l-5-3z"/>',
    rumah: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M4 11l8-6.5 8 6.5V20H4z"/><path fill="none" stroke="currentColor" stroke-width="1.8" d="M10 20v-5h4v5"/>'
  };
  function ikon(n) {
    return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${IKON[n] || ""}</svg>`;
  }

  // Bintang lapan bucu seperti logo (dua segi empat bertindih)
  function laluanBintang(cx, cy, R) {
    const r = R * Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8);
    const t = [];
    for (let i = 0; i < 16; i++) {
      const a = (Math.PI / 8) * i - Math.PI / 2;
      const rad = i % 2 === 0 ? R : r;
      t.push((cx + rad * Math.cos(a)).toFixed(2) + " " + (cy + rad * Math.sin(a)).toFixed(2));
    }
    return "M" + t.join("L") + "Z";
  }
  function bintangHiasan(kelas) {
    return `<svg class="bintang-hiasan ${kelas || ""}" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <path d="${laluanBintang(100, 100, 98)}" fill="none" stroke="currentColor" stroke-width="3"/>
      <path d="${laluanBintang(100, 100, 86)}" fill="currentColor" fill-opacity=".55"/>
      <path d="${laluanBintang(100, 100, 52)}" fill="none" stroke="currentColor" stroke-width="2"/>
    </svg>`;
  }

  // Motif besar seperti mandala untuk latar seksyen putih (bintang lapan berlapis)
  function motifLatar(kelas) {
    const lapis = [98, 84, 66, 48, 30].map((R, i) =>
      `<path d="${laluanBintang(100, 100, R)}" transform="rotate(${i % 2 ? 22.5 : 0} 100 100)"/>`).join("");
    return `<svg class="motif-latar ${kelas}" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" stroke-width=".6">${lapis}
        <circle cx="100" cy="100" r="74"/><circle cx="100" cy="100" r="56"/><circle cx="100" cy="100" r="12"/>
      </g></svg>`;
  }

  const MASJID = `<svg class="masjid" viewBox="0 0 440 120" aria-hidden="true" focusable="false"><g fill="#fff">
    <rect x="40" y="96" width="360" height="26"/>
    <rect x="168" y="84" width="104" height="14"/>
    <path d="M160 98C160 62 192 44 220 30c28 14 60 32 60 68z"/>
    <rect x="218.6" y="12" width="2.8" height="20"/>
    <path d="M220 1.5a6.5 6.5 0 1 0 5.6 9.8 5.2 5.2 0 1 1-5.6-9.8z"/>
    <path d="M102 100c0-20 16-30 30-36 14 6 30 16 30 36z"/>
    <path d="M278 100c0-20 16-30 30-36 14 6 30 16 30 36z"/>
    <rect x="131" y="52" width="2" height="13"/><rect x="307" y="52" width="2" height="13"/>
    <rect x="58" y="42" width="12" height="58"/><path d="M55 44l9-22 9 22z"/><rect x="53" y="60" width="22" height="4"/><rect x="63" y="8" width="2" height="15"/>
    <rect x="370" y="42" width="12" height="58"/><path d="M367 44l9-22 9 22z"/><rect x="365" y="60" width="22" height="4"/><rect x="375" y="8" width="2" height="15"/>
  </g></svg>`;
  const GELOMBANG = `<svg class="gelombang" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path fill="#fff" d="M0 90V58Q720-22 1440 58v32z"/></svg>`;

  /* ---------------- Navigasi ---------------- */
  const NAV = [
    { id: "beranda", href: "./", teks: "Beranda" },
    { id: "tentang", href: "tentang", teks: "Tentang Kami" },
    { id: "pengajian", href: "pengajian", teks: "Pengajian" },
    { id: "aktiviti", href: "aktiviti", teks: "Aktiviti & Berita" },
    { id: "galeri", href: "galeri", teks: "Galeri" },
    { id: "kemasukan", href: "kemasukan", teks: "Kemasukan" },
    { id: "daftar-minat", href: "daftar-minat", teks: "Daftar Minat" },
    { id: "sumbangan", href: "sumbangan", teks: "Sumbangan", tunjuk: () => draf || K.sumbangan.aktif },
    { id: "hubungi", href: "hubungi", teks: "Hubungi", cta: true }
  ];
  const nama = K.identiti.nama.nilai;
  const fb = K.hubungi.facebook.nilai;
  const lokasi = K.identiti.lokasiUmum.nilai;
  // Dimensi asal foto (w/h dalam kandungan.js) supaya susun atur tidak melompat semasa imej dimuat
  function dimensi(f) {
    return f && f.w && f.h ? ` width="${f.w}" height="${f.h}"` : "";
  }

  function binaBarDraf() {
    if (modAsal !== "draf") return "";
    if (draf) {
      return `<div class="bar-draf" role="region" aria-label="Mod draf"><div class="bekas">
        <span class="bar-draf__teks"><strong>Draf semakan</strong> <span>Label status, nota dan bahagian belum lengkap dipaparkan.</span></span>
        <span class="bar-draf__aksi"><a href="semakan">Senarai semakan</a><button type="button" data-tukar-mod="awam">Pratonton laman awam</button></span>
      </div></div>`;
    }
    return `<div class="bar-draf" role="region" aria-label="Mod pratonton"><div class="bekas">
      <span class="bar-draf__teks"><strong>Pratonton awam</strong> <span>Bahagian yang belum diluluskan disembunyikan.</span></span>
      <span class="bar-draf__aksi"><button type="button" data-tukar-mod="draf">Kembali ke draf</button></span>
    </div></div>`;
  }

  function binaKepala() {
    const pautan = NAV.filter((n) => !n.tunjuk || n.tunjuk()).map((n) =>
      `<a href="${n.href}"${n.cta ? ' class="nav__cta"' : ""}${n.id === halaman ? ' aria-current="page"' : ""}>${n.teks}</a>`
    ).join("");
    return `<a class="lompat" href="#utama">Langkau ke kandungan</a>
      ${binaBarDraf()}
      <header class="kepala">
        <div class="kepala__utiliti"><div class="bekas">
          <span class="arab" lang="ar">${esc(K.identiti.namaArab)}</span>
          <span class="kepala__utiliti-kanan">
            <span class="kepala__lokasi">${ikon("lokasi")} ${esc(lokasi)}</span>
            <a href="${esc(fb)}" target="_blank" rel="noopener">${ikon("facebook")} Facebook<span class="sr-only"> (pautan luar)</span></a>
          </span>
        </div></div>
        <div class="kepala__utama"><div class="bekas">
          <a class="jenama" href="./" aria-label="${esc(nama)} — Beranda">
            <img src="${esc(K.tetapan.logo)}" alt="" width="52" height="52">
            <span class="jenama__teks"><span class="jenama__kecil">Madrasah Tahfiz</span> <span class="jenama__besar">An Nur Gedong</span></span>
          </a>
          <nav class="nav" id="nav-utama" aria-label="Navigasi utama">
            <button type="button" class="butang-menu nav__tutup" aria-label="Tutup menu">${ikon("tutup")}</button>
            ${pautan}
          </nav>
          <button type="button" class="butang-menu" aria-controls="nav-utama" aria-expanded="false" aria-label="Buka menu">${ikon("menu")}</button>
        </div></div>
      </header>
      <div class="pantas" aria-label="Pautan pantas">
        <a href="${esc(fb)}" target="_blank" rel="noopener">${ikon("facebook")}<span>Facebook</span></a>
        <a href="hubungi#lokasi">${ikon("lokasi")}<span>Lokasi</span></a>
        <a href="kemasukan">${ikon("pertanyaan")}<span>Pertanyaan</span></a>
      </div>`;
  }

  function binaKaki() {
    const pautan = NAV.filter((n) => !n.tunjuk || n.tunjuk());
    const peta = K.hubungi.petaPin && K.hubungi.petaPin.pautan;
    const sosial = [
      `<a href="${esc(fb)}" target="_blank" rel="noopener" aria-label="Facebook (pautan luar)">${ikon("facebook")}</a>`,
      peta ? `<a href="${esc(peta)}" target="_blank" rel="noopener" aria-label="Google Maps (pautan luar)">${ikon("lokasi")}</a>` : "",
      `<a href="kemasukan" aria-label="Pertanyaan kemasukan">${ikon("pertanyaan")}</a>`
    ].join("");
    const sebaris = pautan.map((n) => `<li><a href="${n.href}">${n.teks}</a></li>`).join("")
      + (draf ? '<li><a href="semakan">Senarai semakan (draf)</a></li>' : "");
    return `<footer class="kaki">
      <div class="kaki__siluet" aria-hidden="true">${MASJID}${GELOMBANG}</div>
      <div class="kaki__jalur">
        <p lang="ar" dir="rtl">${esc(K.identiti.namaArab)}</p>
      </div>
      <div class="kaki__bingkai">
        <div class="kaki__kad">
          <span class="kaki__tera" aria-hidden="true">${ikon("bintang")}</span>
          <div class="kaki__atas-baris">
            <div>
              <a class="kaki__jenama" href="./">
                <img src="${esc(K.tetapan.logo)}" alt="Logo ${esc(nama)}" width="88" height="88" loading="lazy">
                <span class="kaki__nama"><span class="kaki__nama-kecil">Madrasah Tahfiz</span><span class="kaki__nama-besar">An Nur Gedong</span></span>
              </a>
              ${lencana(K.identiti.nama)}
            </div>
            <div class="kaki__hubungi">
              <div class="kaki__sosial">${sosial}</div>
              <p>${esc(lokasi)} · Bahagian Samarahan, Sarawak</p>
              <p class="kaki__baris-hubungi">
                <span>Facebook : <a href="${esc(fb)}" target="_blank" rel="noopener">${esc(K.hubungi.facebook.label)}<span class="sr-only"> (pautan luar)</span></a></span>
                ${peta ? `<span>Peta : <a href="${esc(peta)}" target="_blank" rel="noopener">Google Maps<span class="sr-only"> (pautan luar)</span></a></span>` : ""}
                <span>Pertanyaan : <a href="kemasukan">Kemasukan</a></span>
              </p>
            </div>
          </div>
          <nav class="kaki__pautan" aria-label="Pautan kaki"><ul>${sebaris}</ul></nav>
          <div class="kaki__bawah">
            <span>© ${new Date().getFullYear()} ${esc(nama)}</span>
            <span>${draf ? "Draf dalaman · kandungan disemak " + esc(K.tetapan.tarikhSemakanPenyelidikan) : ""}</span>
          </div>
          <a class="kaki__atas" href="#utama" aria-label="Kembali ke atas">${ikon("atas")}<span aria-hidden="true">ATAS</span></a>
        </div>
      </div>
    </footer>`;
  }

  /* ---------------- Komponen ---------------- */
  function heroHalaman(judul, teks, denai, arab) {
    return `<section class="hero-halaman corak">
      ${bintangHiasan()}
      <div class="bekas">
        <p class="hero-halaman__denai"><a href="./">Beranda</a> / ${esc(denai)}</p>
        ${arab ? `<p class="arab" lang="ar">${esc(arab)}</p>` : ""}
        <h1>${judul}</h1>
        ${teks ? `<p>${teks}</p>` : ""}
      </div>
    </section>`;
  }

  function notis(jenis, ik, tajuk, isi, atribut) {
    return `<div class="notis ${jenis ? "notis--" + jenis : ""}" ${atribut || ""}>${ikon(ik)}<div>${tajuk ? `<h3>${tajuk}</h3>` : ""}${isi}</div></div>`;
  }

  function tarikhAktiviti(a) {
    const thn = a.tahunDisahkan ? `<small>${esc(a.tahun)}</small>` : "";
    return `<span class="kad-aktiviti__tarikh">${esc(a.tarikh)}${thn}</span>`;
  }

  function kadAktiviti(a) {
    const f = a.foto && K.foto[a.foto];
    const media = f && boleh(f)
      ? `<img src="${esc(f.fail)}" alt="${esc(f.alt)}"${dimensi(f)} loading="lazy">`
      : `<div class="kad-aktiviti__corak corak">${ikon(a.ikon || "bintang")}</div>`;
    const sumber = pautanSumber(a);
    return `<article class="kad-aktiviti muncul" id="${esc(a.id || "")}" data-jenis="${esc(a.jenis || "madrasah")}">
      <div class="kad-aktiviti__media">${media}${f && f.kredit && boleh(f) ? `<span class="kad-aktiviti__kredit">${esc(f.kredit)}</span>` : ""}${a.tarikhPenuh ? `<span class="kad-aktiviti__tarikh">${esc(a.tarikhPenuh)}</span>` : tarikhAktiviti(a)}</div>
      <div class="kad-aktiviti__isi">
        <div>${lencana(a)}${f ? lencanaFoto(f) : ""}</div>
        <h3>${esc(a.tajuk)}</h3>
        <p>${esc(a.ringkasan)}</p>
        ${draf && a.had ? `<p class="kad-aktiviti__had">${esc(a.had)}</p>` : ""}
        ${nota(a.catatan)}
        ${sumber ? `<div class="kad-aktiviti__kaki">${sumber}</div>` : ""}
      </div>
    </article>`;
  }

  function kadPeringkat(p, i) {
    return `<article class="kad-peringkat corak muncul">
      ${bintangHiasan()}
      <div><span class="kad-peringkat__no">0${i + 1}</span><h3>${esc(p.nama)}</h3><p>${esc(p.teks)}</p>${lencana(p)}</div>
      <span class="kad-peringkat__garis"></span>
    </article>`;
  }

  function garisMasa(senarai, menegak) {
    return `<ol class="garis-masa ${menegak ? "garis-masa--menegak" : ""}">${senarai.filter(boleh).map((l) => `
      <li class="muncul">
        <time>${esc(l.tarikh)}</time>
        <p class="penerbit">${esc(l.penerbit)}</p>
        <p>${esc(l.ringkasan)}</p>
        ${nota(l.catatan)}
        ${sumberPertama(l).map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">Baca di ${esc(s.nama)} ↗<span class="sr-only"> (pautan luar)</span></a>`).join("<br>")}
      </li>`).join("")}</ol>`;
  }

  function fotoFigura(id, kelas) {
    const f = K.foto[id];
    if (!boleh(f)) return "";
    return `<figure class="foto-galeri ${kelas || ""} muncul">
      <button type="button" data-lampu="${esc(id)}" aria-label="Besarkan foto: ${esc(f.kapsyen)}"><img src="${esc(f.fail)}" alt="${esc(f.alt)}"${dimensi(f)} loading="lazy"></button>
      <figcaption>${esc(f.kapsyen)}</figcaption>
    </figure>`;
  }

  /* ---------------- Halaman: Beranda ---------------- */
  function pecahNama(n) {
    const m = /^Madrasah Tahfiz (.+?)( Gedong)?$/.exec(n);
    return m ? { atas: "Madrasah Tahfiz", besar: m[1], bawah: m[2] ? "Gedong" : "" } : { atas: "", besar: n, bawah: "" };
  }

  /* ---------------- Hebahan pengambilan ---------------- */
  function hebahanRingkas() {
    const h = K.hebahan;
    if (!h || !h.aktif) return "";
    return `<section class="hebahan seksyen--krim corak--gelap" id="hebahan" aria-labelledby="hebahan-judul">
      <div class="bekas hebahan__grid">
        <a class="hebahan__poster" href="kemasukan" aria-label="Lihat butiran pengambilan ${esc(h.sesi)}">
          <img src="${esc(h.poster)}" srcset="${esc(h.poster.replace('.webp','-640.webp'))} 640w, ${esc(h.poster)} 906w" sizes="(max-width:640px) calc(100vw - 55px), 440px" alt="${esc(h.posterAlt)}" loading="lazy" decoding="async" width="906" height="1280">
        </a>
        <div class="hebahan__isi">
          <span class="label-atas">Hebahan · ${esc(h.sesi)}</span>
          <h2 class="tajuk-seksyen" id="hebahan-judul">${esc(h.tajuk)} <span class="tajuk-sorot">${esc(h.sesi)}</span></h2>
          <p>${esc(h.peringkat)} · ${esc(h.kemasukan)}. ${esc(h.ringkasan)}</p>
          <ul class="hebahan__fakta">
            <li>${ikon("bintang")}<span><strong>Taklimat khas pengambilan</strong>${esc(h.taklimat.hari)}, ${esc(h.taklimat.tarikh)}</span></li>
            <li>${ikon("pertanyaan")}<span><strong>Pertanyaan &amp; pendaftaran</strong><a href="${esc(h.telefonHref)}">${esc(h.telefon)}</a> · ${esc(h.telefonPeranan)}</span></li>
          </ul>
          <div class="hero__aksi">
            <a class="btn btn--hijau" href="daftar-minat">Daftar minat ${ikon("anakPanah")}</a>
            <a class="btn btn--garis" href="kemasukan#muat-turun">${ikon("muatTurun")} Borang permohonan</a>
            <a class="btn btn--garis" href="kemasukan">Butiran kemasukan</a>
            <a class="btn btn--garis" href="${esc(h.poster)}" target="_blank" rel="noopener">Lihat poster penuh<span class="sr-only"> (tab baharu)</span></a>
          </div>
        </div>
      </div>
    </section>`;
  }

  function hebahanPenuh() {
    const h = K.hebahan;
    if (!h || !h.aktif) return "";
    return `<section class="blok hebahan-penuh" aria-labelledby="hebahan-penuh-judul">
      <div class="hebahan__grid">
        <figure class="hebahan__poster hebahan__poster--besar">
          <a href="${esc(h.poster)}" target="_blank" rel="noopener"><img src="${esc(h.poster)}" alt="${esc(h.posterAlt)}" decoding="async" width="906" height="1280"><span class="sr-only"> (buka poster penuh di tab baharu)</span></a>
        </figure>
        <div class="hebahan__isi">
          <span class="label-atas">${esc(h.peringkat)} · ${esc(h.sesi)} · ${esc(h.noRekod)}</span>
          <h2 id="hebahan-penuh-judul">${esc(h.tajuk)}</h2>
          <p>${esc(h.ringkasan)}</p>
          <div class="hebahan__kad">
            <div><span>Taklimat khas pengambilan</span><strong>${esc(h.taklimat.tarikh)}</strong><small>${esc(h.taklimat.hari)}</small></div>
            <div><span>Pertanyaan &amp; pendaftaran</span><strong><a href="${esc(h.telefonHref)}">${esc(h.telefon)}</a></strong><small>${esc(h.telefonPeranan)}</small></div>
            <div><span>Kemasukan</span><strong>Lelaki &amp; perempuan</strong><small>Harian sahaja</small></div>
          </div>
          <p>Alamat madrasah: ${esc(h.alamatPoster)}.</p>
          <div class="hero__aksi">
            <a class="btn btn--hijau" href="#muat-turun">${ikon("muatTurun")} Borang permohonan</a>
            <a class="btn btn--garis" href="daftar-minat">Daftar minat ${ikon("anakPanah")}</a>
            <a class="btn btn--garis" href="${esc(h.telefonHref)}">${ikon("pertanyaan")} Hubungi ${esc(h.telefon)}</a>
          </div>
        </div>
      </div>
    </section>`;
  }

  // Program pendidikan, kelebihan dan hala tuju (daripada poster hebahan) — dipaparkan selepas borang.
  function hebahanProgram() {
    const h = K.hebahan;
    if (!h || !h.aktif) return "";
    return `<section class="blok" aria-label="Program pendidikan">
      <div class="program">
        ${bintangHiasan()}
        <div class="program__kepala">
          <h3><span class="program__label">Program pendidikan<span class="sr-only">:</span></span> ${esc(h.program)}</h3>
        </div>
        <ol class="program__tiang" role="list">${h.kurikulum.map((k) => `<li><strong>${esc(k.tajuk)}</strong><span>${esc(k.teks)}</span></li>`).join("")}</ol>
      </div>

      <div class="sorotan">
        <div>
          <h3 class="sorotan__tajuk">Kelebihan pendidikan di madrasah</h3>
          <ul class="kelebihan" role="list">${h.kelebihan.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
        </div>
        <div>
          <h3 class="sorotan__tajuk">Hala tuju pendidikan pelajar</h3>
          <ul class="laluan" role="list">${h.halaTuju.map((b) => `<li><span class="laluan__nama">${esc(b.tajuk)}</span><ol class="laluan__langkah" role="list">${b.teks.split("→").map((s) => `<li><span>${esc(s.trim())}</span></li>`).join("")}</ol></li>`).join("")}</ul>
        </div>
      </div>
    </section>`;
  }

  function beranda() {
    const fHero = [K.foto["foto-bangunan"], K.foto["foto-pelajar"]].filter(boleh);
    const bahagian = pecahNama(nama);
    const intro = K.identiti.pengenalan;
    const aktiviti = K.aktiviti.filter(boleh);
    const teras = K.pengajian.teras;
    const kemudahan = K.kemudahan;
    const fSurau = K.foto["foto-surau"];
    const hebahan = K.hebahan && K.hebahan.aktif ? K.hebahan : null;

    const khatMengenali = `<span class="mengenali__khat arab" lang="ar" aria-hidden="true">النور</span>`;
    const kepalaMengenali = `<h2 class="mengenali__judul" id="mengenali-judul"><span class="mengenali__label">Mengenali</span><span class="mengenali__nama"><span class="garis">An</span> Nur</span></h2>`;
    const aktHafazan = K.aktiviti.find((a) => a.id === "hafazan-10-juzuk");
    const rekod = { status: "rasmi", sumber: ["kiswaSenarai", "jais"],
      catatan: "Jangan tulis sebagai pendaftaran kekal atau diiktiraf sepenuhnya. Semak surat kelulusan semasa." };

    function mengenaliBento() {
      const agama = K.pengajian.teras[1];
      const koko = K.pengajian.teras[3];
      return `
    <section class="mengenali corak atas-gelap" aria-labelledby="mengenali-judul">
      ${khatMengenali}
      <div class="bekas">
        ${kepalaMengenali}
        <div class="bento">
          <article class="bento__petak bento__petak--sorot">
            <h3 class="bento__label">Hafazan Al-Quran</h3>
            <p class="bento__angka"><span>10</span> juzuk</p>
            <p class="bento__teks">Seorang pelajar kelas sepenuh masa tamat hafazan 10 juzuk, Oktober 2026.</p>
            ${boleh(aktHafazan) ? `<div>${lencana(aktHafazan)}</div>${nota(aktHafazan.had)}` : ""}
            <p class="bento__kaki">Pentaksiran dalaman: ujian al-Quran dan ujian hafazan. ${lencana(teras[0])}</p>
          </article>
          <article class="bento__petak bento__petak--agama">
            <h3 class="bento__label">Pengajian Agama</h3>
            <p class="bento__tajuk">5 bidang pengajian</p>
            <ul class="bento__bidang" role="list">${["Tasawuf", "Feqah", "Sirah", "Hadith", "Tauhid"].map((b) => `<li>${b}</li>`).join("")}</ul>
            <dl class="bento__meta">
              <div><dt>Fardu ain</dt><dd>Pentaksiran dalaman</dd></div>
              <div><dt>Bahasa pengantar</dt><dd>Melayu</dd></div>
            </dl>
            <div>${lencana(agama)}</div>
          </article>
          <article class="bento__petak bento__petak--kemudahan">
            ${boleh(fSurau) ? `<img class="bento__foto" src="${esc(fSurau.fail)}" alt=""${dimensi(fSurau)} loading="lazy">` : ""}
            <h3 class="bento__label">Kemudahan</h3>
            <ul class="bento__senarai" role="list">
              <li><strong>Pembelajaran</strong> Bilik kelas (2), perpustakaan, bilik mesyuarat</li>
              <li><strong>Ibadah</strong> Surau dan tempat wuduk</li>
              <li><strong>Asrama</strong> Asrama lelaki, dewan makan / kantin</li>
            </ul>
            <div>${lencana(kemudahan)}</div>${nota(kemudahan.catatan)}
          </article>
          <article class="bento__petak bento__petak--koko">
            <h3 class="bento__label">Kokurikulum</h3>
            <p class="bento__tajuk">Qasidah Sautun Nur</p>
            <p class="bento__teks">Persembahan dalam majlis tilawah peringkat Bahagian Samarahan.</p>
            <p class="bento__tag">Qasidah <span aria-hidden="true">·</span> Futsal</p>
            <div>${lencana(koko)}</div>
          </article>
          <div class="bento__rekod">
            <h3 class="bento__label">Pendaftaran</h3>
            <dl>
              <div><dt>JAKIM</dt><dd>YZH 8301</dd></div>
              <div><dt>Majlis Islam Sarawak</dt><dd>MIS-SAR-49</dd></div>
              <div><dt>Jenis</dt><dd>Tahfiz swasta</dd></div>
            </dl>
            <div>${lencana(rekod)}</div>${nota(rekod.catatan)}
          </div>
        </div>
      </div>
    </section>`;
    }

    return `
    <section class="hero" aria-labelledby="hero-judul">
      <div class="hero__latar ${fHero.length ? "" : "corak"}">${fHero.map((f, i) => `<img src="${esc(f.fail)}" alt=""${dimensi(f)}${i ? ' decoding="async"' : ' fetchpriority="high" class="aktif zum"'}>`).join("")}</div>
      <div class="hero__bingkai" aria-hidden="true"></div>
      <div class="hero__isi">
        <p class="hero__arab arab" lang="ar">${esc(K.identiti.namaArab)}</p>
        <h1 class="hero__judul" id="hero-judul">
          ${bahagian.atas ? `<span class="hero__judul-kecil">${esc(bahagian.atas)}</span>` : ""}
          <span class="hero__judul-besar">${esc(bahagian.besar)}</span>
          ${bahagian.bawah ? `<span class="hero__judul-lokasi">${esc(bahagian.bawah)}</span>` : ""}
        </h1>
        <div>${lencana(K.identiti.nama)}</div>
        <p class="hero__lokasi">${ikon("lokasi")} ${esc(lokasi)} · Bahagian Samarahan</p>
        <div class="hero__aksi">
          ${hebahan ? `<a class="btn btn--kuning" href="#hebahan">Pengambilan ${esc(hebahan.sesi.replace(/^Sesi\s+/i, ""))} dibuka ${ikon("anakPanah")}</a>` : ""}
          <a class="btn ${hebahan ? "btn--garis-putih" : "btn--kuning"}" href="pengajian">Lihat pengajian ${ikon("anakPanah")}</a>
          <a class="btn btn--garis-putih" href="${esc(fb)}" target="_blank" rel="noopener">${ikon("facebook")} Facebook madrasah<span class="sr-only"> (pautan luar)</span></a>
        </div>
      </div>
      <a class="hero__tatal" href="${hebahan ? "#hebahan" : "#kenali"}" aria-label="Tatal ke bawah">${ikon("bawah")}</a>
      <div class="hero__siluet" aria-hidden="true">${MASJID}${GELOMBANG}</div>
    </section>

    ${aktiviti.length ? `<section class="ticker" aria-label="Aktiviti terkini">
      <span class="ticker__label">${ikon("bintang").replace("<svg", '<svg style="width:16px;height:16px"')}<span>Terkini</span></span>
      <div class="ticker__jalur"><ul class="ticker__senarai">
        ${[0, 1].map((salinan) => aktiviti.map((a) => `<li${salinan ? ' aria-hidden="true"' : ""}><a href="aktiviti#${esc(a.id)}"${salinan ? ' tabindex="-1"' : ""}><time>${esc(a.tarikh)}</time>${esc(a.tajuk)}</a></li>`).join("")).join("")}
      </ul></div>
      <button type="button" class="ticker__jeda" aria-label="Jeda tatalan">${ikon("jeda")}</button>
    </section>` : ""}

    ${hebahanRingkas()}

    <section class="seksyen" id="kenali">
      <div class="bekas pengenalan">
        <div class="wordmark muncul" aria-hidden="true">
          ${bintangHiasan()}
          <p class="wordmark__teks">An<span>Nur</span></p>
          <p class="wordmark__arab arab" lang="ar">النور</p>
        </div>
        <div class="pengenalan__teks muncul">
          <span class="label-atas">Tentang madrasah</span>
          <p class="besar">Institusi tahfiz swasta di ${esc(lokasi)}, Bahagian Samarahan, bagi peringkat rendah, menengah dan lepasan SPM. ${lencana({ status: "rasmi", sumber: ["jais", "kiswaSenarai"] })}</p>
          ${boleh(intro) ? `<p>${esc(intro.nilai)} ${lencana(intro)}</p>${nota(intro.catatan)}` : ""}
          <p>${esc(K.pengajian.teras[1].teks)}</p>
          <a class="pautan-anak-panah" href="tentang">Profil institusi ${ikon("anakPanah")}</a>
        </div>
      </div>
    </section>

    ${mengenaliBento()}

    <section class="seksyen">
      <div class="bekas">
        <div class="kepala-seksyen">
          <div><span class="label-atas">Peringkat pengajian</span><h2 class="tajuk-seksyen">Peringkat <span class="tajuk-sorot">pengajian</span></h2></div>
          <a class="pautan-anak-panah" href="pengajian">Semua tentang pengajian ${ikon("anakPanah")}</a>
        </div>
        <div class="peringkat">${K.pengajian.peringkat.filter(boleh).map(kadPeringkat).join("")}</div>
        ${draf ? `<p style="margin-top:18px;color:var(--teks-lembut);font-size:15px">${esc(K.pengajian.peringkatCatatan)}</p>` : ""}
      </div>
    </section>

    ${aktiviti.length ? `<section class="seksyen seksyen--krim corak--gelap" id="terkini">
      <div class="bekas">
        <div class="kepala-seksyen">
          <div><span class="label-atas">Aktiviti & berita</span><h2 class="tajuk-seksyen">Terkini dari <span class="tajuk-sorot">madrasah</span></h2></div>
          <a class="pautan-anak-panah" href="aktiviti">Semua aktiviti ${ikon("anakPanah")}</a>
        </div>
        <div class="grid-aktiviti">${aktiviti.slice(0, 3).map(kadAktiviti).join("")}</div>
      </div>
    </section>` : ""}

    <section class="seksyen seksyen--hijau atas-gelap corak">
      <div class="bekas">
        <div class="kepala-seksyen">
          <div><span class="label-atas">Liputan luar</span><h2 class="tajuk-seksyen">Dalam <span class="tajuk-sorot">berita</span></h2></div>
          <a class="pautan-anak-panah" href="aktiviti#liputan">Semua liputan ${ikon("anakPanah")}</a>
        </div>
        ${garisMasa(K.liputan)}
        ${draf ? `<p style="margin-top:28px;font-size:14px;color:rgba(255,255,255,.7)">${esc(K.liputanCatatan)}</p>` : ""}
      </div>
    </section>

    <section class="seksyen cta corak--gelap">
      ${bintangHiasan()}
      <div class="bekas cta__grid">
        <div>
          <span class="label-atas" style="color:var(--hijau-900)">Ibu bapa & masyarakat</span>
          <h2>Ingin mengetahui lebih lanjut?</h2>
          <p>Ikuti perkembangan madrasah di Facebook atau hubungi kami untuk pertanyaan kemasukan.</p>
        </div>
        <div class="cta__pilihan">
          <a href="kemasukan"><span><strong>Pertanyaan kemasukan</strong><span>Pengambilan sesi 2027 &amp; borang permohonan</span></span>${ikon("anakPanah")}</a>
          <a href="${esc(fb)}" target="_blank" rel="noopener"><span><strong>Facebook madrasah</strong><span>Aktiviti dan pengumuman terkini</span></span>${ikon("luar")}</a>
          ${draf || K.sumbangan.aktif ? `<a href="sumbangan"><span><strong>Sumbangan</strong><span>${K.sumbangan.aktif ? "Saluran yang disahkan" : "Draf — menunggu butiran disahkan"}</span></span>${ikon("anakPanah")}</a>` : ""}
        </div>
      </div>
    </section>`;
  }

  /* ---------------- Halaman: Tentang ---------------- */
  function tentang() {
    const profil = K.profil.filter(boleh);
    const pengurusan = K.pengurusan.senarai.filter(boleh);
    const projek = K.sumbangan.projek;
    return heroHalaman("Tentang <em>Kami</em>", "Profil, sejarah penubuhan dan pengurusan madrasah.", "Tentang Kami", K.identiti.namaArab) + `
    <div class="seksyen"><div class="bekas dua-lajur">
      <aside class="dua-lajur__sisi">
        <span class="label-atas">Profil</span>
        <h2>${esc(nama)}</h2>
        <p style="color:var(--teks-lembut)">${esc(lokasi)} · Bahagian Samarahan</p>
        ${lencana(K.identiti.nama)}${nota(K.identiti.nama.catatan)}
        <img src="${esc(K.tetapan.logoBesar || K.tetapan.logo)}" alt="Logo ${esc(nama)}: bintang lapan kuning dengan bangunan hijau, jaringan geometri biru dan khat nama madrasah." width="200" height="200" style="width:200px;height:auto;margin-top:24px">
        ${nota(K.tetapan.logoCatatan)}
      </aside>
      <div>
        <section class="blok">
          <span class="label-atas">Tentang kami</span>
          <h2>Profil <span class="tajuk-sorot">institusi</span></h2>
          
          <table class="jadual-fakta"><tbody>
            ${profil.map((r) => `<tr><th scope="row">${esc(r.label)}</th><td><strong>${esc(r.nilai)}</strong><br>${lencana(r)}${nota(r.catatan)}</td></tr>`).join("")}
          </tbody></table>
        </section>

        ${boleh(K.sejarah) && K.sejarah.nilai ? `<section class="blok">
          <span class="label-atas">Tentang kami</span>
          <h2>Sejarah <span class="tajuk-sorot">penubuhan</span></h2>
          <p>${esc(K.sejarah.nilai)}</p>
          ${K.sejarah.atribusi ? `<p style="color:var(--teks-lembut)">${esc(K.sejarah.atribusi)}</p>` : ""}
          ${K.sejarah.perenggan.map((p) => `<p>${esc(p)}</p>`).join("")}
          <p><strong>Moto:</strong> ${esc(K.sejarah.moto)}</p>
          <h3 style="font-size:19px;margin:24px 0 12px">Program madrasah</h3>
          <ul class="senarai-semak senarai-semak--ada">${K.sejarah.program.map((r) => `<li><strong>${esc(r.tajuk)}.</strong> ${esc(r.teks)}</li>`).join("")}</ul>
          ${lencana(K.sejarah)}${nota(K.sejarah.catatan)}
        </section>` : ""}

        ${pengurusan.length ? `<section class="blok">
          <span class="label-atas">Tentang kami</span>
          <h2>Pengurusan</h2>
          <div class="pengurusan">${pengurusan.map((p) => `<figure class="profil-orang">
            ${p.foto ? `<img src="${esc(p.foto)}" alt="Potret ${esc(p.nama)}" width="600" height="987" loading="lazy">` : ""}
            <figcaption><span class="profil-orang__jawatan">${esc(p.jawatan)}</span><strong>${esc(p.nama)}</strong><span class="profil-orang__org">${esc(nama)}</span>${p.keterangan ? `<span style="display:block;margin-top:10px;font-size:14px;line-height:1.55">${esc(p.keterangan)}</span>` : ""}${lencana(p)}${nota(p.catatan)}</figcaption>
          </figure>`).join("")}</div>
          ${nota(K.pengurusan.catatan)}
        </section>` : ""}

        ${draf && boleh(projek) ? `<section class="blok" data-draf-sahaja>
          <span class="label-atas">Tentang kami</span>
          <h2>${esc(projek.tajuk)}</h2>
          <p>${esc(projek.teks)}</p>${lencana(projek)}${nota(projek.catatan)}
        </section>` : ""}

        ${draf ? `<section class="blok" data-draf-sahaja>
          ${notis("draf", "amaran", "Jangan tercampur", `<p>Madrasah Darul Uloom Tahfizul Quran Gedong (MIS-IPIP-14, Lot 732, Kampung Lot Baru Gedong) ialah institusi berasingan. Hasil carian An Nur di Gedong Tataan, Lampung (Indonesia) dan An Nur di Puchong juga tidak berkaitan.</p>${lencana({ status: "rasmi", sumber: ["darulUloom"] })}`)}
        </section>` : ""}

        <section class="blok" id="liputan">
          <span class="label-atas">Liputan luar</span>
          <h2>Liputan <span class="tajuk-sorot">media</span></h2>
          <p>Ringkasan laporan luar yang menyebut madrasah. Baca laporan penuh di laman penerbit.</p>
          <div class="atas-gelap" style="background:var(--hijau-900);border-radius:var(--radius);padding:32px 28px 4px">${garisMasa(K.liputan, true)}</div>
          ${draf ? `<p style="margin-top:14px;font-size:14px;color:var(--teks-lembut)">${esc(K.liputanCatatan)}</p>` : ""}
        </section>
      </div>
    </div></div>`;
  }

  /* ---------------- Halaman: Pengajian ---------------- */
  function pengajian() {
    const p = K.pengajian;
    const fSurau = K.foto["foto-surau"];
    return heroHalaman("Pengajian <em>&</em> Kokurikulum", boleh(p.ringkasan) ? esc(p.ringkasan.nilai) + " " + lencana(p.ringkasan) : "Hafazan al-Quran, pengajian agama dan kokurikulum berdasarkan profil institusi.", "Pengajian", "تحفيظ القرآن") + `
    <div class="seksyen"><div class="bekas">
      <section class="blok">
        <div class="kepala-seksyen" style="margin-bottom:28px"><div><span class="label-atas">Teras pengajian</span><h2 class="tajuk-seksyen">Apa yang <span class="tajuk-sorot">dipelajari</span></h2></div></div>
        <div class="grid-teras">
          ${p.teras.filter(boleh).map((t) => `<article class="kad-teras muncul">
            <h3>${esc(t.tajuk)}</h3>
            <p>${esc(t.teks)}</p>
            ${t.senarai ? `<ul class="mengenali__cip">${t.senarai.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
            ${lencana(t)}${nota(t.catatan)}
            ${draf && t.tambahan ? `<p class="kad-teras__tambahan" data-draf-sahaja>${esc(t.tambahan)}</p>` : ""}
          </article>`).join("")}
        </div>
        <p style="margin-top:18px;color:var(--teks-lembut);font-size:15px">Bahasa pengantar: Melayu. Pentaksiran ialah ujian dalaman al-Quran, fardu ain dan hafazan. ${lencana({ status: "rasmi", sumber: ["kiswaProfil"] })}</p>
      </section>

      <section class="blok">
        <div class="kepala-seksyen" style="margin-bottom:28px"><div><span class="label-atas">Peringkat</span><h2 class="tajuk-seksyen">Peringkat <span class="tajuk-sorot">pengajian</span></h2></div></div>
        <div class="peringkat">${p.peringkat.filter(boleh).map(kadPeringkat).join("")}</div>
        ${draf ? notis("", "maklumat", "", `<p>${esc(p.peringkatCatatan)} Butiran ini tidak membuktikan penawaran SPM, KSSM atau sijil kebangsaan.</p>`, 'style="margin-top:20px"') : ""}
      </section>

      <section class="blok" id="kemudahan">
        <div class="kepala-seksyen" style="margin-bottom:28px"><div><span class="label-atas">Kemudahan</span><h2 class="tajuk-seksyen">Kemudahan di <span class="tajuk-sorot">madrasah</span></h2></div></div>
        <div class="susun-kemudahan">
          <div>
            <ul class="grid-kemudahan">${K.kemudahan.senarai.map((k) => `<li>${esc(k)}</li>`).join("")}</ul>
            <p style="margin-top:14px">${lencana(K.kemudahan)}</p>${nota(K.kemudahan.catatan)}
          </div>
          ${fotoFigura("foto-surau")}
        </div>
      </section>

      ${draf ? `<section class="blok" data-draf-sahaja>
        <h2>Maklumat yang akan ditambah</h2>
        <p>Bahagian ini dipaparkan dalam draf sahaja.</p>
        <ul class="senarai-semak">${p.belumAda.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      </section>` : ""}
    </div></div>`;
  }

  /* ---------------- Halaman: Aktiviti ---------------- */
  function aktiviti() {
    const ak = K.aktiviti.filter(boleh).map((a) => Object.assign({ jenis: "madrasah" }, a));
    const li = K.liputan.filter(boleh).map((l, i) => ({
      id: "liputan-" + i, jenis: "media", ikon: "berita", tarikhPenuh: l.tarikh,
      foto: l.foto, tajuk: l.penerbit, ringkasan: l.ringkasan, catatan: l.catatan, status: l.status, sumber: l.sumber
    }));
    return heroHalaman("Aktiviti <em>&</em> Berita", "Aktiviti terkini madrasah dan liputan media.", "Aktiviti & Berita") + `
    <div class="seksyen"><div class="bekas">
      <div class="penapis" role="group" aria-label="Tapis mengikut jenis">
        <button type="button" aria-pressed="true" data-tapis="semua">Semua</button>
        <button type="button" aria-pressed="false" data-tapis="madrasah">Catatan madrasah</button>
        <button type="button" aria-pressed="false" data-tapis="media">Liputan media</button>
      </div>
      <h2 class="sr-only">Catatan madrasah</h2>
      <div class="grid-aktiviti" id="senarai-aktiviti">${ak.map(kadAktiviti).join("")}</div>
      <div class="kepala-seksyen" style="margin:72px 0 28px" data-kumpulan="media"><div><span class="label-atas">Liputan luar</span><h2 class="tajuk-seksyen" id="liputan">Liputan <span class="tajuk-sorot">media</span></h2></div></div>
      <div class="grid-aktiviti" data-kumpulan="media">${li.map(kadAktiviti).join("")}</div>
      ${draf ? `<p style="margin-top:18px;font-size:14px;color:var(--teks-lembut)" data-kumpulan="media">${esc(K.liputanCatatan)}</p>` : ""}
      <div class="blok" style="margin-top:56px">
        <h2>Ikuti di Facebook</h2><p>Aktiviti terkini dikongsikan di Facebook madrasah.</p><a class="btn btn--hijau" href="${esc(fb)}" target="_blank" rel="noopener">${ikon("facebook")} Buka Facebook<span class="sr-only"> (pautan luar)</span></a>
      </div>
    </div></div>`;
  }

  /* ---------------- Halaman: Galeri ---------------- */
  function galeri() {
    const foto = K.galeri.filter((id) => boleh(K.foto[id]));
    const video = K.video.filter(boleh);
    return heroHalaman("Galeri", "Foto aktiviti dan ruang madrasah beserta kapsyen.", "Galeri") + `
    <div class="seksyen"><div class="bekas">
      ${foto.length ? `<div class="grid-galeri">${foto.map((id) => fotoFigura(id)).join("")}</div>`
        : notis("hijau", "foto", "Galeri akan dikemas kini", `<p>Foto akan dipaparkan selepas diluluskan untuk penerbitan. Lihat foto terkini di Facebook madrasah.</p><a class="btn btn--hijau" href="${esc(fb)}photos" target="_blank" rel="noopener">${ikon("facebook")} Galeri Facebook<span class="sr-only"> (pautan luar)</span></a>`)}

      ${draf ? `<section class="blok" data-draf-sahaja style="margin-top:56px">
        <h2>Ruang foto yang diperlukan</h2>
        <p>Minta fail asal daripada pengurusan. Jangan gantikan dengan foto madrasah lain atau imej janaan.</p>
        <div class="grid-galeri">${K.galeriDiperlukan.map((g) => `<div class="ruang-foto corak--gelap">${ikon("foto")}<strong>${esc(g)}</strong><small>Menunggu foto diluluskan</small></div>`).join("")}</div>
      </section>` : ""}

      ${video.length ? `<section class="blok" style="margin-top:56px">
        <span class="label-atas">Galeri</span>
        <h2>Video</h2>
        <p>Video madrasah dikongsikan di Facebook. ${draf ? "Tiada saluran YouTube rasmi ditemui setakat ini." : ""}</p>
        <div class="grid-hubungi">${video.map((v) => `<article class="kad-hubungi">
          <span class="kad-hubungi__ikon">${ikon("video")}</span>
          <h3>${esc(v.tajuk)}</h3><p>${esc(v.teks)}</p>${lencana(v)}
          ${sumberPertama(v).map((s) => `<a class="btn btn--garis" href="${esc(s.url)}" target="_blank" rel="noopener">Tonton di Facebook ${ikon("luar")}<span class="sr-only"> (pautan luar)</span></a>`).join("")}
        </article>`).join("")}</div>
      </section>` : ""}
    </div></div>`;
  }

  /* ---------------- Kemasukan: dokumen muat turun & panduan Program Akademik ---------------- */
  function dokumenMuatTurun() {
    const d = K.kemasukan.dokumen || [];
    if (!d.length) return "";
    return `<section class="blok" id="muat-turun" aria-labelledby="muat-turun-judul">
      <span class="label-atas">Program Akademik · Sesi 2027</span>
      <h2 id="muat-turun-judul">Muat turun <span class="tajuk-sorot">borang</span></h2>
      <p>Cetak borang permohonan, isi dengan lengkap menggunakan HURUF BESAR, dan bawa bersama dokumen sokongan semasa sesi temu duga. Panduan program boleh dibaca terlebih dahulu.</p>
      <ul class="dokumen" role="list">${d.map((x) => `<li class="dokumen__item${x.utama ? " dokumen__item--utama" : ""}">
        <span class="dokumen__ikon">${ikon("dokumen")}</span>
        <div class="dokumen__isi"><h3>${esc(x.tajuk)}</h3><p>${esc(x.keterangan)}</p><small>${esc(x.saiz)}</small></div>
        <div class="dokumen__aksi">
          <a class="btn ${x.utama ? "btn--hijau" : "btn--garis"}" href="${esc(x.fail)}" download>${ikon("muatTurun")} Muat turun<span class="sr-only"> ${esc(x.tajuk)} (PDF)</span></a>
          <a class="dokumen__lihat" href="${esc(x.fail)}" target="_blank" rel="noopener">Buka di tab baharu<span class="sr-only">: ${esc(x.tajuk)}</span></a>
        </div>
      </li>`).join("")}</ul>
    </section>`;
  }

  function panduanAkademik() {
    const p = K.kemasukan.panduan;
    if (!p) return "";
    const j = p.jadual;
    const t = j.tetap;
    const sel = (teks, kelas) => `<td${kelas ? ` class="${kelas}"` : ""}>${esc(teks)}</td>`;
    const barisJadual = j.hari.map((h, i) => `<tr><th scope="row">${esc(h.hari)}</th>${i === 0
      ? `<td rowspan="${j.hari.length}" class="jadual-minggu__tetap">${esc(t.awal)}</td><td rowspan="${j.hari.length}" class="jadual-minggu__quran">${esc(t.quran)}</td><td rowspan="${j.hari.length}" class="jadual-minggu__diniyyah">${esc(t.diniyyah)}</td>`
      : ""}${sel(h.subjek[0])}${i === 0 ? `<td rowspan="${j.hari.length}" class="jadual-minggu__tetap">${esc(t.rehat)}</td>` : ""}${sel(h.subjek[1])}${sel(h.subjek[2])}${i === 0 ? `<td rowspan="${j.hari.length}" class="jadual-minggu__tetap">${esc(t.akhir)}</td>` : ""}</tr>`).join("");

    return `
      <section class="blok" aria-labelledby="pa-pengenalan">
        <span class="label-atas">Program Akademik MTANG 2027</span>
        <h2 id="pa-pengenalan">Pengenalan <span class="tajuk-sorot">program</span></h2>
        <p>${esc(p.pengenalan)}</p>
        <div class="pa-matlamat">
          <div><h3>Matlamat</h3><p>${esc(p.matlamat)}</p></div>
          <div><h3>Objektif</h3><ul class="kelebihan" role="list">${p.objektif.map((o) => `<li>${esc(o)}</li>`).join("")}</ul></div>
        </div>
      </section>

      <section class="blok" aria-labelledby="pa-struktur">
        <span class="label-atas">Struktur &amp; pelaksanaan</span>
        <h2 id="pa-struktur">Mengikut <span class="tajuk-sorot">tahap</span></h2>
        <p>Dilaksanakan mengikut tahap pendidikan dan keperluan pelajar, dengan keseimbangan akademik, Al-Quran dan pendidikan diniyyah.</p>
        <div class="pa-struktur">${p.struktur.map((s) => `<article class="pa-struktur__kad"><h3>${esc(s.tajuk)} <small>${esc(s.sub)}</small></h3><p>Fokus utama:</p><ul role="list">${s.fokus.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></article>`).join("")}</div>
      </section>

      <section class="blok" aria-labelledby="pa-kurikulum">
        <span class="label-atas">Kurikulum</span>
        <h2 id="pa-kurikulum">Komponen <span class="tajuk-sorot">pengajian</span></h2>
        <div class="pa-kurikulum">${p.kurikulum.map((k) => `<article class="pa-kurikulum__kad"><h3>${esc(k.tajuk)}</h3><ol role="list">${k.senarai.map((s) => `<li>${esc(s)}</li>`).join("")}</ol></article>`).join("")}</div>
        <p class="pa-kurikulum__nota">Pendidikan Akademik merangkumi ${p.kurikulum[0].senarai.length} mata pelajaran.</p>
      </section>

      <section class="blok" aria-labelledby="pa-jadual">
        <span class="label-atas">Jadual mingguan</span>
        <h2 id="pa-jadual">Waktu <span class="tajuk-sorot">pembelajaran</span></h2>
        <div class="jadual-bungkus" tabindex="0" role="region" aria-label="Jadual waktu pembelajaran Isnin hingga Khamis">
          <table class="jadual-data jadual-minggu">
            <thead><tr><th scope="col">Hari</th>${j.masa.map((m) => `<th scope="col">${esc(m)}</th>`).join("")}</tr></thead>
            <tbody>${barisJadual}</tbody>
          </table>
        </div>
        <p class="pa-kurikulum__nota">${esc(j.nota)}</p>
      </section>

      <section class="blok" aria-labelledby="pa-syarat">
        <span class="label-atas">Kelayakan</span>
        <h2 id="pa-syarat">Syarat <span class="tajuk-sorot">kemasukan</span></h2>
        <ol class="pa-syarat" role="list">${p.syarat.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
      </section>

      <section class="blok" aria-labelledby="pa-proses">
        <span class="label-atas">Permohonan</span>
        <h2 id="pa-proses">Proses <span class="tajuk-sorot">kemasukan</span></h2>
        <ol class="pa-proses" role="list">${p.proses.map((s, i) => `<li><span class="pa-proses__no">Langkah ${i + 1}</span><h3>${esc(s.tajuk)}</h3><p>${esc(s.teks)}${i === 1 ? ` <a href="#muat-turun">Muat turun borang</a>` : ""}</p></li>`).join("")}</ol>
      </section>

      <section class="blok" aria-labelledby="pa-dokumen">
        <span class="label-atas">Bersama borang</span>
        <h2 id="pa-dokumen">Dokumen <span class="tajuk-sorot">sokongan</span></h2>
        <ul class="senarai-semak senarai-semak--ada" role="list">${p.dokumenSokongan.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
      </section>

      <section class="blok" aria-labelledby="pa-yuran">
        <span class="label-atas">Kewangan</span>
        <h2 id="pa-yuran">Yuran <span class="tajuk-sorot">pengajian</span></h2>
        <div class="pa-yuran">${p.yuran.map((y) => `<div class="pa-yuran__kad"><span>${esc(y.tajuk)}</span><strong>${esc(y.jumlah)}</strong></div>`).join("")}</div>
        <p>${esc(p.yuranNota)}</p>
        <div class="pengumuman">${ikon("maklumat")}<div><h3>Bantuan Baitulmal</h3><p>${esc(p.baitulmal)}</p></div></div>
      </section>

      <section class="blok" aria-labelledby="pa-komitmen">
        <span class="label-atas">Kerjasama</span>
        <h2 id="pa-komitmen">Komitmen pelajar &amp; <span class="tajuk-sorot">ibu bapa</span></h2>
        <div class="pa-matlamat">${p.komitmen.map((k) => `<div><h3>${esc(k.tajuk)}</h3><ul class="kelebihan" role="list">${k.senarai.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>`).join("")}</div>
      </section>`;
  }

  /* ---------------- Halaman: Kemasukan ---------------- */
  function kemasukan() {
    const km = K.kemasukan;
    return heroHalaman("Kemasukan", "Pengambilan pelajar baharu sesi 2027, borang permohonan dan panduan Program Akademik.", "Kemasukan") + `
    <div class="seksyen"><div class="bekas">
      ${hebahanPenuh()}
      ${dokumenMuatTurun()}
      ${hebahanProgram()}
      <div class="blok">
        ${km.pengambilanDibuka && km.pengumuman
          ? `<div class="pengumuman">${ikon("maklumat")}<div><h3>Pengumuman pengambilan</h3><p>${esc(km.pengumuman)}</p></div></div>`
          : `<h2>Pertanyaan kemasukan</h2><p>Untuk pertanyaan tentang sesi, syarat atau yuran kemasukan, hubungi madrasah melalui Facebook.</p><a class="btn btn--hijau" href="${esc(fb)}" target="_blank" rel="noopener">${ikon("facebook")} Hubungi melalui Facebook<span class="sr-only"> (pautan luar)</span></a>`}
      </div>

      ${panduanAkademik()}

      ${draf ? `<section class="blok" data-draf-sahaja>
        <h2>Perlu disahkan sebelum membuka permohonan</h2>
        <ul class="senarai-semak">${km.perluDisahkan.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      </section>` : ""}

      <section class="blok" id="borang">
        <span class="label-atas">Kemasukan</span>
        <h2>Daftar minat &amp; <span class="tajuk-sorot">pertanyaan</span></h2>
        <p>Untuk pengambilan pelajar baharu, isi borang daftar minat. Untuk soalan lain, hubungi ${esc(K.hebahan.telefonPeranan)} di <a href="${esc(K.hebahan.telefonHref)}">${esc(K.hebahan.telefon)}</a>.</p>
        <div class="hero__aksi">
          <a class="btn btn--hijau" href="daftar-minat">Daftar minat ${ikon("anakPanah")}</a>
          <a class="btn btn--garis" href="${esc(K.hebahan.telefonHref)}">${ikon("pertanyaan")} Hubungi ${esc(K.hebahan.telefon)}</a>
        </div>
      </section>
    </div></div>`;
  }

  /* ---------------- Borang daftar minat / pertanyaan → Google Sheet ---------------- */
  function borangMinat(jenis, labelMesej) {
    const km = K.kemasukan;
    const h = K.hebahan;
    const pautanTel = `<a href="${esc(h.telefonHref)}">${esc(h.telefon)}</a>`;
    if (!(km.borangAktif && km.borangUrl)) {
      return notis("", "pertanyaan", "Pendaftaran dalam talian belum dibuka",
        `<p>Buat masa ini, sila hubungi ${esc(h.telefonPeranan)} di ${pautanTel} untuk pertanyaan dan pendaftaran.</p>
        <a class="btn btn--hijau" href="${esc(h.telefonHref)}">${ikon("pertanyaan")} Hubungi ${esc(h.telefon)}</a>`)
        + (draf ? notis("draf", "amaran", "Untuk pentadbir laman", "<p>Borang dipaparkan selepas <code>kemasukan.borangUrl</code> diisi dengan URL web app Apps Script dan <code>kemasukan.borangAktif</code> ditetapkan kepada <code>true</code> dalam <code>kandungan/kandungan.js</code>. Arahan: <code>docs/apps-script/ARAHAN.md</code>.</p>", 'style="margin-top:16px"') : "");
    }
    return `<form class="borang" data-borang-minat novalidate>
      <input type="hidden" name="jenis" value="${esc(jenis)}">
      <div class="borang__perangkap" aria-hidden="true"><label for="b-laman">Jangan isi medan ini</label><input id="b-laman" name="laman" tabindex="-1" autocomplete="off"></div>
      <div class="medan"><label for="b-nama">Nama pelajar <span class="wajib" aria-hidden="true">*</span></label><input id="b-nama" name="nama" autocomplete="off" maxlength="100" required></div>
      <div class="borang__baris">
        <div class="medan"><label for="b-peringkat">Peringkat diminati <span class="wajib" aria-hidden="true">*</span></label><select id="b-peringkat" name="peringkat" required><option value="">Pilih</option>${km.pilihanPeringkat.map((p) => `<option>${esc(p)}</option>`).join("")}</select></div>
        <div class="medan"><label for="b-umur">Umur pelajar pada 2027</label><input id="b-umur" name="umur" type="number" inputmode="numeric" min="5" max="20" placeholder="cth. 13"></div>
      </div>
      <div class="borang__baris">
        <div class="medan"><label for="b-penjaga">Nama ibu bapa / penjaga <span class="medan__nota">(pilihan)</span></label><input id="b-penjaga" name="namaPenjaga" autocomplete="name" maxlength="100"></div>
        <div class="medan"><label for="b-tel">No. telefon ibu bapa / penjaga <span class="wajib" aria-hidden="true">*</span></label><input id="b-tel" name="telefon" type="tel" autocomplete="tel" inputmode="tel" maxlength="20" placeholder="cth. 012-345 6789" required></div>
      </div>
      <div class="medan"><label for="b-emel">E-mel ibu bapa / penjaga <span class="medan__nota">(pilihan, untuk menerima pengesahan)</span></label><input id="b-emel" name="emel" type="email" autocomplete="email" inputmode="email" maxlength="120" placeholder="cth. nama@gmail.com"></div>
      <div class="medan"><label for="b-mesej">${esc(labelMesej)}</label><textarea id="b-mesej" name="mesej" rows="4" maxlength="1000"></textarea></div>
      <div class="medan medan--semak"><input id="b-setuju" name="persetujuan" type="checkbox" value="ya" required><label for="b-setuju">${esc(km.persetujuan)} <span class="wajib" aria-hidden="true">*</span></label></div>
      <p class="borang__privasi">${esc(km.notisPrivasi)}</p>
      <button class="btn btn--hijau" type="submit">Hantar</button>
      <p class="borang__mesej" role="status" aria-live="polite" hidden></p>
    </form>`;
  }

  /* ---------------- Halaman: Daftar Minat ---------------- */
  function daftarMinat() {
    const h = K.hebahan;
    return heroHalaman("Daftar Minat", `Isi maklumat ringkas di bawah dan pihak madrasah akan menghubungi anda tentang pengambilan ${esc(h.sesi)}.`, "Daftar Minat") + `
    <div class="seksyen"><div class="bekas">
      <section class="blok">
        <h2>${esc(h.tajuk)} ${esc(h.sesi)}</h2>
        <p>${esc(h.peringkat)} · ${esc(h.kemasukan)}. Taklimat khas pengambilan pada ${esc(h.taklimat.hari)}, ${esc(h.taklimat.tarikh)}. <a href="kemasukan">Butiran kemasukan</a></p>
        ${borangMinat("Daftar minat", "Mesej (pilihan)")}
      </section>
    </div></div>`;
  }

  /* ---------------- Halaman: Sumbangan ---------------- */
  function sumbangan() {
    const sb = K.sumbangan;
    if (!draf && !sb.aktif) {
      return heroHalaman("Sumbangan", "", "Sumbangan") + `<div class="seksyen"><div class="bekas">
        ${notis("", "hati", "Sumbangan kepada madrasah", `<p>Untuk menyalurkan sumbangan, sila hubungi ${esc(K.hebahan.telefonPeranan)} di <a href="${esc(K.hebahan.telefonHref)}">${esc(K.hebahan.telefon)}</a> atau madrasah melalui Facebook.</p><a class="btn btn--hijau" href="${esc(fb)}" target="_blank" rel="noopener">${ikon("facebook")} Hubungi melalui Facebook<span class="sr-only"> (pautan luar)</span></a>`)}
      </div></div>`;
    }
    return heroHalaman("Sumbangan", "Bahagian draf — tiada butang bayaran atau akaun dipaparkan sehingga butiran tabung diluluskan.", "Sumbangan") + `
    <div class="seksyen"><div class="bekas">
      <div class="blok">${notis("draf", "amaran", "Belum aktif", "<p>Halaman ini disembunyikan daripada navigasi laman awam sehingga <code>sumbangan.aktif</code> ditetapkan kepada <code>true</code> dalam fail kandungan.</p>")}</div>
      <section class="blok">
        <h2>Butiran yang perlu diluluskan</h2>
        <ul class="senarai-semak">${sb.perluDisahkan.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
      </section>
      <section class="blok">
        <h2>Saluran yang ditemui dalam carian</h2>
        <p>Untuk semakan pengurusan sahaja — bukan saluran yang disyorkan.</p>
        ${sb.saluranDitemui.map((s) => `<article class="kad-teras"><h3>${esc(s.nama)}</h3><p>${esc(s.teks)}</p>${lencana(s)}</article>`).join("")}
      </section>
      ${boleh(sb.projek) ? `<section class="blok">
        <h2>${esc(sb.projek.tajuk)}</h2><p>${esc(sb.projek.teks)}</p>${lencana(sb.projek)}${nota(sb.projek.catatan)}
      </section>` : ""}
      <section class="blok">${notis("draf", "maklumat", "Tentang poster lama", `<p>${esc(sb.catatan)}</p>`)}</section>
    </div></div>`;
  }

  /* ---------------- Halaman: Hubungi ---------------- */
  function hubungi() {
    const h = K.hubungi;
    const sah = h.alamatDisahkan;
    const pin = boleh(h.petaPin) && h.petaPin.lat ? h.petaPin : null;
    return heroHalaman("Hubungi <em>Kami</em>", "Hubungi madrasah melalui telefon Admin Madrasah atau Facebook.", "Hubungi") + `
    <div class="seksyen"><div class="bekas">
      <h2 class="sr-only">Saluran hubungan</h2>
      <div class="grid-hubungi blok">
        <article class="kad-hubungi kad-hubungi--utama">
          <span class="kad-hubungi__ikon">${ikon("facebook")}</span>
          <h3>Facebook</h3><p>${esc(h.facebook.label)} — aktiviti, pengumuman dan mesej.</p>${lencana(h.facebook)}
          <a class="btn btn--kuning" href="${esc(h.facebook.nilai)}" target="_blank" rel="noopener">Buka Facebook ${ikon("luar")}<span class="sr-only"> (pautan luar)</span></a>
        </article>
        <article class="kad-hubungi" id="lokasi">
          <span class="kad-hubungi__ikon">${ikon("lokasi")}</span>
          <h3>Lokasi</h3>
          <p>${sah ? esc(sah.alamat) : esc(lokasi)}<br>Mukim Gedong, Daerah Simunjan, Bahagian Samarahan</p>${sah && sah.atribusi ? `<p style="font-size:14px">${esc(sah.atribusi)}</p>` : ""}${lencana(sah || K.identiti.lokasiUmum)}
          ${pin && pin.lat ? `<p style="font-size:14px">Kod Plus: ${esc(pin.kodPlus)}</p>
          <a class="btn btn--garis" href="https://www.google.com/maps/dir/?api=1&destination=${pin.lat},${pin.lng}" target="_blank" rel="noopener">Dapatkan arah ${ikon("luar")}<span class="sr-only"> (pautan luar)</span></a>` : ""}
          ${draf ? nota(sah ? pin.catatan : "Alamat penuh ditahan — rekod bercanggah (lihat jadual di bawah).") : ""}
        </article>
        ${h.whatsapp.aktif && h.whatsapp.nilai ? `<article class="kad-hubungi">
          <span class="kad-hubungi__ikon">${ikon("whatsapp")}</span><h3>WhatsApp</h3><p>Pertanyaan urusan.</p>
          <a class="btn btn--hijau" href="https://wa.me/${esc(h.whatsapp.nilai)}" target="_blank" rel="noopener">Hantar mesej</a>
        </article>` : `<article class="kad-hubungi">
          <span class="kad-hubungi__ikon">${ikon("pertanyaan")}</span><h3>Telefon</h3>
          <p>Pertanyaan dan pendaftaran: <a href="${esc(K.hebahan.telefonHref)}">${esc(K.hebahan.telefon)}</a> (${esc(K.hebahan.telefonPeranan)}).</p>${nota(h.whatsapp.catatan)}
          <a class="btn btn--hijau" href="${esc(K.hebahan.telefonHref)}">Hubungi ${esc(K.hebahan.telefon)}</a>
        </article>`}
      </div>

      ${pin ? `<section class="blok peta">
        <iframe src="https://maps.google.com/maps?q=${pin.lat},${pin.lng}&z=16&output=embed" title="Peta lokasi ${esc(nama)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        <a class="pautan-anak-panah" href="${esc(pin.pautan)}" target="_blank" rel="noopener">Buka di Google Maps ${ikon("luar")}<span class="sr-only"> (pautan luar)</span></a>
      </section>` : draf ? `<section class="blok" data-draf-sahaja>
        <div class="peta-ganti corak--gelap"><div><strong>Ruang peta</strong>${esc(h.petaPin.catatan)}</div></div>
      </section>` : ""}

      ${draf ? `<section class="blok" data-draf-sahaja>
        <h2>Rekod hubungan yang bercanggah</h2>
        ${notis("draf", "amaran", "Jangan pilih satu secara senyap", `<p>${esc(h.rekodCatatan)}</p>`, 'style="margin-bottom:20px"')}
        <div class="jadual-bungkus"><table class="jadual-data">
          <thead><tr><th scope="col">Sumber</th><th scope="col">Alamat</th><th scope="col">Telefon</th><th scope="col">E-mel</th></tr></thead>
          <tbody>${h.rekod.map((r) => `<tr>
            <td><strong>${esc(r.sumberNama)}</strong><br>${lencana({ status: S[r.sumber[0]].jenis, sumber: r.sumber })}</td>
            <td>${esc(r.alamat) || "—"}${nota(r.catatan)}</td><td>${esc(r.telefon) || "—"}</td><td>${esc(r.emel) || "—"}</td>
          </tr>`).join("")}</tbody>
        </table></div>
      </section>` : ""}
    </div></div>`;
  }

  /* ---------------- Halaman: Semakan (draf sahaja) ---------------- */
  function semakan() {
    if (!draf) {
      return heroHalaman("Senarai semakan", "", "Semakan") + `<div class="seksyen"><div class="bekas">${notis("", "maklumat", "Halaman dalaman", "<p>Halaman ini hanya dipaparkan dalam mod draf.</p>")}</div></div>`;
    }
    const baris = [];
    const tambah = (kump, label, f, nilai) => baris.push({ kump, label, nilai: nilai != null ? nilai : f.nilai, f });
    tambah("Identiti", "Nama paparan", K.identiti.nama);
    tambah("Identiti", "Lokasi umum", K.identiti.lokasiUmum);
    tambah("Identiti", "Pengenalan", K.identiti.pengenalan);
    K.profil.forEach((p) => tambah("Profil", p.label, p));
    K.pengurusan.senarai.forEach((p) => tambah("Pengurusan", p.jawatan, p, p.nama));
    K.pengajian.teras.forEach((t) => tambah("Pengajian", t.tajuk, t, t.teks));
    K.pengajian.peringkat.forEach((p) => tambah("Peringkat", p.nama, p, p.teks));
    tambah("Kemudahan", "Senarai kemudahan", K.kemudahan, K.kemudahan.senarai.join(", "));
    K.aktiviti.forEach((a) => tambah("Aktiviti", a.tarikh + " " + a.tahun, a, a.tajuk + (a.had ? " — " + a.had : "")));
    K.liputan.forEach((l) => tambah("Liputan", l.tarikh, l, l.ringkasan));
    Object.keys(K.foto).forEach((id) => tambah("Foto", id, Object.assign({ status: K.foto[id].diluluskan ? "facebook" : "perlu-sahkan" }, K.foto[id]), K.foto[id].kapsyen));
    K.video.forEach((v) => tambah("Video", v.tajuk, v, v.teks));
    K.sumbangan.saluranDitemui.forEach((s) => tambah("Sumbangan", s.nama, s, s.teks));
    tambah("Sumbangan", K.sumbangan.projek.tajuk, K.sumbangan.projek, K.sumbangan.projek.teks);

    const kiraan = {};
    baris.forEach((b) => { kiraan[b.f.status] = (kiraan[b.f.status] || 0) + 1; });
    const terbit = baris.filter((b) => { const f = b.f; return K.tetapan.awamIkutDraf || f.wajib || f.diluluskan === true || (f.diluluskan !== false && STATUS_TERBIT.includes(f.status)); }).length;

    const medan = [
      ["Sebelum laman diterbitkan", ["Ejaan rasmi nama", "Poskod rasmi (Google Maps 94700 / KISWA & JAIS 94800)", "WhatsApp (telefon 013-950 2025 daripada poster 12 Nov 2026 telah dipaparkan)", "E-mel urusan", "Pegawai yang menjawab pertanyaan", "Izin penerbitan foto (terutama imej pelajar)"]],
      ["Sebelum membuka permohonan", K.kemasukan.perluDisahkan],
      ["Sebelum memaparkan sumbangan", K.sumbangan.perluDisahkan],
      ["Untuk Tentang Kami", ["Visi/misi yang diluluskan", "Pengurusan terkini", "Nombor dan tempoh kelulusan", "Pengesahan pengurusan bagi sejarah dan program (kini menurut Media Gedong)"]],
      ["Untuk Pengajian", K.pengajian.belumAda],
      ["Untuk statistik", ["Jumlah pelajar dan guru semasa", "Alumni", "Bilangan tamat hafazan", "Tarikh rujukan setiap statistik"]],
      ["Untuk kemudahan & keselamatan", ["Kapasiti asrama", "Penyelia", "Makan minum", "Peraturan lawatan", "Dokumen berkaitan keselamatan", "Foto terkini"]]
    ];

    return heroHalaman("Senarai <em>semakan</em>", "Fakta yang digunakan, sumbernya, andaian reka bentuk dan medan yang masih menunggu pengesahan. Halaman ini tidak dipaparkan di laman awam.", "Semakan") + `
    <div class="seksyen"><div class="bekas">
      <section class="blok">
        <h2>Ringkasan</h2>
        <div class="ringkasan-status">
          <div><strong>${baris.length}</strong>Item kandungan dijejak</div>
          <div><strong>${terbit}</strong>Boleh terbit sekarang</div>
          ${Object.keys(LABEL).map((k) => kiraan[k] ? `<div><strong>${kiraan[k]}</strong><span class="lencana lencana--${k}">${LABEL[k]}</span></div>` : "").join("")}
        </div>
        ${notis("", "maklumat", "Cara mengubah", `<p>Semua teks, berita, foto dan hubungan berada dalam <code>kandungan/kandungan.js</code>. Tetapkan <code>diluluskan: true</code> pada item yang sudah disahkan, dan tukar <code>tetapan.mod</code> kepada <code>"awam"</code> sebelum diterbitkan. Gunakan butang “Pratonton laman awam” untuk melihat hasilnya.</p>`)}
      </section>

      <section class="blok">
        <h2>Fakta yang digunakan</h2>
        <div class="jadual-bungkus"><table class="jadual-data">
          <thead><tr><th scope="col">Kumpulan</th><th scope="col">Medan</th><th scope="col">Nilai</th><th scope="col">Status & sumber</th><th scope="col">Nota</th></tr></thead>
          <tbody>${baris.map((b) => `<tr>
            <td>${esc(b.kump)}</td><td><strong>${esc(b.label)}</strong></td><td>${esc(b.nilai)}</td>
            <td>${lencana(b.f)}<br>${sumberPertama(b.f).map((s) => s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.nama)}</a>` : esc(s.nama)).join("<br>")}</td>
            <td>${esc(b.f.catatan || b.f.had || "")}</td>
          </tr>`).join("")}</tbody>
        </table></div>
      </section>

      <section class="blok">
        <h2>Medan menunggu pengesahan</h2>
        ${medan.map(([t, s]) => `<h3 style="font-size:19px;margin:28px 0 12px">${esc(t)}</h3><ul class="senarai-semak">${s.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`).join("")}
      </section>

      <section class="blok">
        <h2>Rekod hubungan bercanggah</h2>
        <p>Lihat jadual penuh di <a href="hubungi">halaman Hubungi</a>. ${esc(K.hubungi.rekodCatatan)}</p>
      </section>

      <section class="blok">
        <h2>Andaian reka bentuk</h2>
        <ul class="senarai-semak senarai-semak--ada">${K.andaian.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
      </section>

      <section class="blok">
        <h2>Bahan yang sengaja tidak digunakan</h2>
        <div class="jadual-bungkus"><table class="jadual-data">
          <thead><tr><th scope="col">Bahan</th><th scope="col">Sebab</th></tr></thead>
          <tbody>${K.tidakDigunakan.map((t) => `<tr><td><strong>${esc(t.bahan)}</strong></td><td>${esc(t.sebab)}</td></tr>`).join("")}</tbody>
        </table></div>
      </section>
    </div></div>`;
  }

  /* ---------------- Halaman: 404 ---------------- */
  function halaman404() {
    return heroHalaman("Halaman <em>tidak ditemui</em>", "Maaf, halaman yang anda cari tiada atau telah dipindahkan.", "404") + `
    <div class="seksyen"><div class="bekas">
      ${notis("", "maklumat", "Pautan tidak ditemui", `<p>Sila kembali ke beranda atau pilih halaman di bawah.</p>
        <div class="hero__aksi">
          <a class="btn btn--hijau" href="./">${ikon("rumah")} Kembali ke Beranda</a>
          <a class="btn btn--garis" href="kemasukan">Kemasukan</a>
          <a class="btn btn--garis" href="hubungi">Hubungi</a>
        </div>`)}
    </div></div>`;
  }

  /* ---------------- Pasang ---------------- */
  const PEMBINA = { beranda, tentang, pengajian, aktiviti, galeri, kemasukan, "daftar-minat": daftarMinat, sumbangan, hubungi, semakan, "404": halaman404 };
  $("#kepala").innerHTML = binaKepala();
  $("#utama").innerHTML = (PEMBINA[halaman] || beranda)();
  $("#kaki").innerHTML = binaKaki();
  // 404.html memakai <base href="/">: pautan #anchor perlu laluan semasa supaya kekal dalam halaman ini
  if (halaman === "404") $$('a[href^="#"]').forEach((a) => a.setAttribute("href", location.pathname + a.getAttribute("href")));
  // Kotak lampu foto dikongsi: dijana pada mana-mana halaman yang ada butang besarkan foto
  if ($("[data-lampu]")) {
    document.body.insertAdjacentHTML("beforeend", `<div class="kotak-lampu" role="dialog" aria-modal="true" aria-label="Paparan foto">
      <button type="button" aria-label="Tutup paparan foto">${ikon("tutup")}</button>
      <img alt=""><p></p>
    </div>`);
  }

  /* ---------------- Interaksi ---------------- */
  // Latar hero beranda bertukar perlahan; tiada pertukaran jika pengguna memilih kurang gerakan
  (function () {
    const gambar = $$(".hero__latar img");
    if (gambar.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    // Nyahkod imej awal supaya pertukaran tidak tersangkut
    Promise.all(gambar.map((g) => (g.decode ? g.decode().catch(() => {}) : null)));
    setInterval(() => {
      if (document.hidden) return;
      const lama = gambar[i];
      i = (i + 1) % gambar.length;
      const baru = gambar[i];
      gambar.forEach((g) => g.classList.remove("keluar"));
      lama.classList.remove("aktif");
      lama.classList.add("keluar");
      baru.classList.remove("zum");
      void baru.offsetWidth; // mulakan semula zum dari awal
      baru.classList.add("aktif", "zum");
      setTimeout(() => { if (lama !== baru) lama.classList.remove("keluar", "zum"); }, 2200);
    }, 6500);
  })();
  // Motif latar seksyen putih: berputar dan beralih perlahan ketika ditatal
  const seksyenPutih = $$("#utama .seksyen").filter((el) => !/corak|seksyen--|cta/.test(el.className));
  const motif = [];
  seksyenPutih.forEach((el) => {
    const bil = Math.max(1, Math.round(el.offsetHeight / 1100));
    el.classList.add("ada-motif");
    for (let k = 0; k < bil; k++) {
      el.insertAdjacentHTML("afterbegin", motifLatar(k % 2 ? "motif-latar--kiri" : "motif-latar--kanan"));
      const m = el.firstElementChild;
      m.style.top = ((k + 0.5) / bil * 100) + "%";
      motif.push({ m, el, arah: k % 2 ? -1 : 1 });
    }
  });
  if (motif.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let menunggu = false;
    const gerak = () => {
      menunggu = false;
      const t = window.innerHeight;
      motif.forEach(({ m, el, arah }) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > t + 200) return;
        const kemajuan = (t - r.top) / (t + r.height);
        m.style.transform = `translateY(calc(-50% + ${((kemajuan - 0.5) * -120).toFixed(1)}px)) rotate(${(kemajuan * 90 * arah).toFixed(2)}deg)`;
      });
    };
    gerak();
    window.addEventListener("scroll", () => { if (!menunggu) { menunggu = true; requestAnimationFrame(gerak); } }, { passive: true });
    window.addEventListener("resize", gerak);
  }

  // Tukar mod draf / pratonton awam
  $$("[data-tukar-mod]").forEach((b) => b.addEventListener("click", () => {
    const u = new URL(location.href);
    u.searchParams.set("pratonton", b.dataset.tukarMod);
    location.href = u.toString();
  }));

  // Kepala: pekat apabila ditatal (beranda)
  const kepala = $(".kepala");
  if (document.body.classList.contains("ada-hero")) {
    const kemas = () => kepala.classList.toggle("kepala--pekat", window.scrollY > 40);
    kemas();
    window.addEventListener("scroll", kemas, { passive: true });
  }

  // Menu mudah alih
  const nav = $("#nav-utama");
  const bukaMenu = $('.butang-menu[aria-controls="nav-utama"]');
  const tutupMenu = $(".nav__tutup");
  function setMenu(buka, fokus = true) {
    nav.classList.toggle("terbuka", buka);
    bukaMenu.setAttribute("aria-expanded", String(buka));
    document.body.style.overflow = buka ? "hidden" : "";
    if (!fokus) return;
    if (buka) tutupMenu.focus(); else bukaMenu.focus();
  }
  bukaMenu.addEventListener("click", () => setMenu(true));
  tutupMenu.addEventListener("click", () => setMenu(false));
  // Tutup apabila pautan dipilih (penting untuk pautan #anchor pada halaman yang sama)
  nav.addEventListener("click", (e) => { if (e.target.closest("a") && nav.classList.contains("terbuka")) setMenu(false, false); });
  document.addEventListener("keydown", (e) => {
    if (!nav.classList.contains("terbuka")) return;
    if (e.key === "Escape") { setMenu(false); return; }
    // Kekalkan fokus Tab di dalam menu semasa terbuka
    if (e.key === "Tab") {
      const boleh = $$("button, a", nav);
      const pertama = boleh[0], akhir = boleh[boleh.length - 1];
      if (e.shiftKey && document.activeElement === pertama) { e.preventDefault(); akhir.focus(); }
      else if (!e.shiftKey && document.activeElement === akhir) { e.preventDefault(); pertama.focus(); }
    }
  });
  // Reset menu jika skrin dilebarkan ke paparan desktop semasa menu terbuka
  window.matchMedia("(min-width: 1161px)").addEventListener("change", (e) => { if (e.matches) setMenu(false, false); });

  // Ticker: jeda / main
  const ticker = $(".ticker");
  if (ticker) {
    const btn = $(".ticker__jeda", ticker);
    const kurang = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const set = (jeda) => {
      ticker.classList.toggle("jeda", jeda);
      btn.innerHTML = ikon(jeda ? "main" : "jeda");
      btn.setAttribute("aria-label", jeda ? "Mainkan tatalan" : "Jeda tatalan");
    };
    set(kurang);
    btn.addEventListener("click", () => set(!ticker.classList.contains("jeda")));
  }

  // Penapis aktiviti
  $$(".penapis button").forEach((b) => b.addEventListener("click", () => {
    const j = b.dataset.tapis;
    $$(".penapis button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $$("#senarai-aktiviti .kad-aktiviti").forEach((k) => { k.hidden = j === "media"; });
    $$('[data-kumpulan="media"]').forEach((k) => { k.hidden = j === "madrasah"; });
  }));

  // Kotak lampu galeri
  const lampu = $(".kotak-lampu");
  if (lampu) {
    let asal = null;
    const tutup = () => { lampu.classList.remove("terbuka"); document.body.style.overflow = ""; if (asal) asal.focus(); };
    $$("[data-lampu]").forEach((b) => b.addEventListener("click", () => {
      const f = K.foto[b.dataset.lampu];
      asal = b;
      $("img", lampu).src = f.fail;
      $("img", lampu).alt = f.alt;
      $("p", lampu).textContent = f.kapsyen;
      lampu.classList.add("terbuka");
      document.body.style.overflow = "hidden";
      $("button", lampu).focus();
    }));
    $("button", lampu).addEventListener("click", tutup);
    lampu.addEventListener("click", (e) => { if (e.target === lampu) tutup(); });
    document.addEventListener("keydown", (e) => {
      if (!lampu.classList.contains("terbuka")) return;
      if (e.key === "Escape") tutup();
      // Hanya satu kawalan boleh difokus (butang tutup): kekalkan fokus padanya
      else if (e.key === "Tab") { e.preventDefault(); $("button", lampu).focus(); }
    });
  }

  // Borang daftar minat / pertanyaan → Apps Script → Google Sheet
  $$("[data-borang-minat]").forEach((f) => {
    const mesej = $(".borang__mesej", f);
    const butang = $("button[type=submit]", f);
    const telHtml = `<a href="${esc(K.hebahan.telefonHref)}">${esc(K.hebahan.telefon)}</a>`;
    function papar(jenis, html) {
      mesej.className = "borang__mesej borang__mesej--" + jenis;
      mesej.innerHTML = html;
      mesej.hidden = false;
    }
    // Tanda medan yang salah (aria-invalid) dan buang tanda apabila pengguna membetulkannya
    const medanBorang = $$("input:not([type=hidden]), select, textarea", f);
    const tandaSalah = () => medanBorang.forEach((m) => {
      if (m.checkValidity()) m.removeAttribute("aria-invalid"); else m.setAttribute("aria-invalid", "true");
    });
    f.addEventListener("input", (e) => e.target.removeAttribute("aria-invalid"));
    f.addEventListener("change", (e) => e.target.removeAttribute("aria-invalid"));
    f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const tel = f.elements.telefon;
      tel.setCustomValidity(/^[0-9+\-\s()]{9,20}$/.test(tel.value.trim()) || !tel.value ? "" : "Nombor telefon tidak sah");
      tandaSalah();
      if (!f.checkValidity()) {
        const salah = $(":invalid:not(fieldset)", f);
        papar("ralat", salah === tel && tel.value
          ? "Nombor telefon tidak sah. Gunakan nombor sahaja, cth. 012-345 6789."
          : salah === f.elements.emel
            ? "Alamat e-mel tidak sah. Semak semula, atau kosongkan medan ini."
          : salah === f.elements.umur
            ? "Umur pelajar mesti nombor bulat antara 5 dan 20 tahun."
            : "Sila lengkapkan medan bertanda * dan tandakan kotak persetujuan.");
        if (salah) salah.focus();
        return;
      }
      butang.disabled = true;
      papar("hantar", "Menghantar…");
      try {
        const r = await fetch(K.kemasukan.borangUrl, { method: "POST", body: new URLSearchParams(new FormData(f)) });
        const d = await r.json();
        if (!d.ok) {
          papar("ralat", `${esc(d.ralat || "Maklumat tidak dapat disimpan.")} Jika masalah berterusan, hubungi ${telHtml}.`);
          return;
        }
        f.reset();
        papar("ok", "Terima kasih! Maklumat anda telah diterima. Pihak madrasah akan menghubungi anda." + (d.emel ? " Pengesahan telah dihantar ke e-mel anda." : ""));
      } catch (err) {
        papar("ralat", `Maaf, maklumat tidak dapat dihantar. Semak sambungan internet dan cuba lagi, atau hubungi ${telHtml}.`);
      } finally {
        butang.disabled = false;
      }
    });
  });

  // Animasi muncul semasa ditatal
  const unsur = $$(".muncul");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((ent) => ent.forEach((x) => {
      if (x.isIntersecting) { x.target.classList.add("kelihatan"); io.unobserve(x.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    unsur.forEach((u) => io.observe(u));
  } else {
    unsur.forEach((u) => u.classList.add("kelihatan"));
  }

  // Lompat ke anchor selepas kandungan dibina
  if (location.hash) {
    const sasaran = document.getElementById(location.hash.slice(1));
    if (sasaran) setTimeout(() => sasaran.scrollIntoView(), 50);
  }
})();
