/*
 * KANDUNGAN LAMAN — Madrasah Tahfiz An Nur Gedong
 * ------------------------------------------------
 * Ini satu-satunya fail yang perlu disunting untuk mengubah teks, berita, foto dan hubungan.
 *
 * Setiap fakta menyimpan:
 *   nilai      : teks yang dipaparkan
 *   status     : "rasmi" | "facebook" | "media" | "sekunder" | "perlu-sahkan" | "editorial"
 *   sumber     : senarai kunci daripada SUMBER di bawah
 *   catatan    : nota semakan (dipaparkan dalam mod draf sahaja)
 *   diluluskan : true apabila pengurusan sudah mengesahkan — fakta "perlu-sahkan",
 *                "sekunder" dan "editorial" hanya muncul di laman awam jika diluluskan: true
 *
 * Mod laman (tetapan.mod):
 *   "draf" — label status, bahagian belum lengkap dan halaman Semakan dipaparkan
 *   "awam" — hanya kandungan yang boleh diterbitkan; tiada label atau suis draf
 */

window.KANDUNGAN = {
  tetapan: {
    mod: "awam",
    // true  → laman awam memaparkan kandungan yang sama seperti draf (termasuk foto dan item
    //         belum disahkan), cuma tanpa label, nota dan bahagian semakan dalaman.
    // false → laman awam hanya memaparkan item berstatus rasmi/facebook/media atau diluluskan: true.
    awamIkutDraf: true,
    tarikhSemakanPenyelidikan: "22 Oktober 2026",
    logo: "assets/img/logo/logo-200.webp",      // kepala & kaki (52–88 px)
    logoBesar: "assets/img/logo/logo-400.webp", // halaman Tentang (200 px)
    // Sumber asal: assets/img/logo/logo-asal-lutsinar.png (juga untuk JSON-LD dan ikon).
    // Logo asal pengguna (latar putih dibuang). Versi kemas AI ada di assets/img/logo/ tetapi
    // khat dan ejaannya belum disemak — jangan tukar ke versi itu sebelum diluluskan.
    logoCatatan: "Logo asal pengguna. Versi kemas AI belum diluluskan sebagai aset rasmi."
  },

  /* ------------------------------------------------------------------ */
  /* SUMBER — setiap fakta merujuk kunci di sini                         */
  /* ------------------------------------------------------------------ */
  sumber: {
    facebook: { nama: "Facebook Madrasah Tahfiz An-Nur", jenis: "facebook", url: "https://www.facebook.com/asia.zalnirah/" },
    jais: { nama: "Senarai IPIP JAIS Sarawak", jenis: "rasmi", url: "https://jais.sarawak.gov.my/web/subpage/webpage_view/169" },
    jaisLampiran: { nama: "Lampiran senarai JAIS", jenis: "rasmi", url: "https://jais.sarawak.gov.my/web/attachment/show/?docid=aGliOVpGTGRHeVp2QjFyL1hJQnQ2Zz09OjqDup9KBWVZ0xNP7_xyZJC8" },
    kiswaSenarai: { nama: "Senarai IPIP KISWA", jenis: "rasmi", url: "https://kiswa.sarawak.gov.my/kiswa/pddk/ipip/list_ajax/?order_by=&page=3&search_district=&search_division=&search_mukim=&search_txt=&sort=" },
    kiswaProfil: { nama: "Profil institusi KISWA", jenis: "rasmi", url: "https://kiswa.sarawak.gov.my/kiswa/pddk/ipip/p_view/V2VJSzVRUnFvdWhRWDJ3M1R3Slpmdz09Ojr08e2NEEillXm0Q0sz37EV" },
    eduagama: { nama: "Direktori EduAgama", jenis: "sekunder", url: "https://eduagama.my/sekolah/madrasah-tahfiz-an-nur-gedong-samarahan/" },
    fbUjianAkhir: { nama: "Facebook madrasah — Ujian Akhir Tahun 2026", jenis: "facebook", url: "https://www.facebook.com/asia.zalnirah/posts/pfbid0t4nAhNvprSHF24q3ayH9ziZRGsaUiZyoDXCJGDD6T9pXMwVm6pFPr7SyULghDp7fl" },
    fbMaulidMingguan: { nama: "Facebook madrasah — Maulid Mingguan", jenis: "facebook", url: "https://www.facebook.com/asia.zalnirah/posts/pfbid0DSE15SnaRT7n6YSvFsrKdw12L24BJci5YvkHDoTHHse2hqrgVqn2zftTts1MA6DXl" },
    fbYasin: { nama: "Facebook madrasah — Majlis Bacaan Yasin 7 Mubin", jenis: "facebook", url: "https://www.facebook.com/asia.zalnirah/posts/pfbid02yjcNHdBAaXF6ApB8A85GKb6zVUNVRRSQvxfd9qVtoiAPqbMDzgrt8zhAos2Q43cnl" },
    fbKesihatan: { nama: "Facebook madrasah — pemeriksaan kesihatan dan kebersihan", jenis: "facebook", url: "https://www.facebook.com/asia.zalnirah/posts/pfbid02wz9ufM2Y87WPuJ1FyGt4oSSKYmanXk1Z8tjUHz1p7sA9mtHBtXpDdXgb4GZo4Zmrl" },
    fbBomba: { nama: "Catatan Facebook — pemeriksaan bomba", jenis: "facebook", url: "https://www.facebook.com/asia.zalnirah/posts/pfbid02XtnyqF7J1gPsVQbNsmsfBXHg1KYzMWya4tBWa6knWAn5RRfaayxxn1LwH6KL9WLzl" },
    fbHafazan: { nama: "Catatan Facebook — hafazan 10 juzuk", jenis: "facebook", url: "https://www.facebook.com/asia.zalnirah/posts/pfbid0bvqBDYmP6nvGebMpmffA6U6ChFR9i1QF9h3nst7qJ7DofjYck9iPikn5dAL9QBc7l" },
    fbBacaan: { nama: "Catatan Facebook — bacaan Al-Kahfi", jenis: "facebook", url: "https://www.facebook.com/asia.zalnirah/posts/pfbid0KvSFzfmH2f7xdK3Frg7pEhsbG5qKVFQkHnx9yvnoUZ1Uuv3qWbvE8i8gSWNk5gAdl" },
    fbMaulid: { nama: "Catatan Facebook — majlis maulid", jenis: "facebook", url: "https://www.facebook.com/asia.zalnirah/posts/pfbid0CgXLYeSwHmP2UtSKTWuZ7gPL5hMktBfgwP2AYXdhfhDWv23Q1PxPboL5nrt7rtKml" },
    fbZiarah: { nama: "Catatan Facebook — ziarah mahabbah", jenis: "facebook", url: "https://www.facebook.com/asia.zalnirah/posts/pfbid0fJ6hfvER2G7mpuFR4kVdFHhbN8kbU5zaKyvY3PPJCquuVFNCZJwTivRdLregwQiEl" },
    fbAdab: { nama: "Catatan Facebook — adab memasuki kawasan", jenis: "facebook", url: "https://www.facebook.com/asia.zalnirah/posts/pfbid02Rt5u6tbotXZz8xpXSkodJcnopnnA4FJQiibVkhd75y145W6Vk9eW2veaDJyxbgKHl" },
    tbs: { nama: "Tabung Baitulmal Sarawak", jenis: "media", url: "https://www.tbs.org.my/www/?news=4178" },
    dayakdaily: { nama: "DayakDaily", jenis: "media", url: "https://dayakdaily.com/premier-sungkei-with-gedong-constituents-on-day-3-of-ramadan/" },
    utusan2023: { nama: "Utusan Borneo", jenis: "media", url: "https://www.utusanborneo.com.my/2023/03/26/abang-johari-luang-masa-berbuka-puasa-bersama-penduduk-dun-gedong" },
    tribune: { nama: "Sarawak Tribune", jenis: "media", url: "https://www.sarawaktribune.com/abang-johari-distributes-sacrificial-cows-in-gedong/" },
    utusan2024: { nama: "Utusan Borneo", jenis: "media", url: "https://www.utusanborneo.com.my/2024/11/24/anak-anak-sarawak-termasuk-di-gedong-perlu-menilai-kepimpinan-premier" },
    ukas: { nama: "UKAS Sarawak", jenis: "media", url: "https://ukas.sarawak.gov.my/web/subpage/news_view/18005" },
    jiwabakti: { nama: "Jiwa Bakti", jenis: "media", url: "https://jiwabakti.com.my/sedia-hadapi-perubahan-pembangunan/" },
    darulUloom: { nama: "Profil KISWA — Darul Uloom Tahfizul Quran Gedong", jenis: "rasmi", url: "https://kiswa.sarawak.gov.my/kiswa/pddk/ipip/p_view/YS9vTlVyUWFDVEZrL3B1NFRnM1hXdz09OjpJnHAvS35x-n9pisKt7eJa" },
    fotoMaulid: { nama: "Foto Facebook — majlis maulid", jenis: "facebook", url: "https://www.facebook.com/photo/?fbid=1662965372007934&set=pcb.1662965748674563" },
    fotoBomba: { nama: "Foto Facebook — lawatan bomba", jenis: "facebook", url: "https://www.facebook.com/photo/?fbid=1668458931458578&set=pcb.1668459351458536" },
    fotoRuang: { nama: "Foto Facebook — pemeriksaan ruang", jenis: "facebook", url: "https://www.facebook.com/photo/?fbid=1668459081458563&set=pcb.1668459351458536" },
    fotoPelajar: { nama: "Foto Facebook — pelajar di ruang surau", jenis: "facebook", url: "https://www.facebook.com/photo/?fbid=1662965455341259" },
    fotoBangunan: { nama: "Foto Facebook — bangunan madrasah", jenis: "facebook", url: "https://www.facebook.com/photo/?fbid=1246462213658254" },
    posterWakaf: { nama: "Poster projek wakaf (Facebook, 30 Nov 2023)", jenis: "facebook", url: "https://www.facebook.com/photo/?fbid=902934651344347&set=a.104212634549890" },
    infaqpay: { nama: "Halaman InfaqPay (Direct Debit)", jenis: "sekunder", url: "https://infaqpay.my/go/madrasahtahfizannurgedong" },
    googleMaps: { nama: "Penyenaraian Google Maps", jenis: "sekunder", url: "https://www.google.com/maps/place/MADRASAH+TAHFIZ+ANNUR+GEDONG/data=!4m2!3m1!1s0x0:0x63a4f3310ab89875" },
    fbReels: { nama: "Galeri Reels Facebook madrasah", jenis: "facebook", url: "https://www.facebook.com/asia.zalnirah/reels_tab" },
    fbVideoJemput: { nama: "Video Facebook — Jemput Hadir Semua", jenis: "facebook", url: "https://www.facebook.com/asia.zalnirah/videos/jemput-hadir-semua/1303089271949572/" },
    fbReelZiarah: { nama: "Reel — Ziarah ke Ma’ahad Darul Falah", jenis: "facebook", url: "https://www.facebook.com/reel/4100472510095613/" },
    fbMediaGedongWarisan: { nama: "Media Gedong (dikongsi madrasah) — Warisan Pembangunan Gedong, 20 Nov 2026", jenis: "media", url: "https://www.facebook.com/permalink.php?story_fbid=pfbid02MXVwX5yzCFx4cz3AzQAYYg8py99WmRKby9M6U8paeENtrnMnmeYT4amnrZCjZfjdl&id=61594755470710" },
    fbMediaGedongTokoh: { nama: "Media Gedong (dikongsi madrasah) — Tokoh Inspirasi Gedong", jenis: "media", url: "https://www.facebook.com/permalink.php?story_fbid=pfbid0jEarn6rve2qBtnskwqR1Lv2Y4M9sFmUAF5or4Do4fW9cAo6aAP4RnvhPh6yvzXQBl&id=61594755470710" },
    fbPosterPengambilan: { nama: "Facebook madrasah — poster pengambilan pelajar baharu, 12 Nov 2026", jenis: "facebook", url: "https://www.facebook.com/asia.zalnirah/" },
    posterMaulid2026: { nama: "Poster Maulidur Rasul 2026 madrasah (diberikan pengguna)", jenis: "facebook", url: "" },
    laporan: { nama: "Laporan penyelidikan dalaman (22 Okt 2026)", jenis: "editorial", url: "" }
  },

  /* ------------------------------------------------------------------ */
  /* IDENTITI                                                            */
  /* ------------------------------------------------------------------ */
  identiti: {
    nama: {
      nilai: "Madrasah Tahfiz An Nur Gedong",
      status: "perlu-sahkan",
      sumber: ["kiswaProfil", "jais"],
      wajib: true,
      catatan: "Ejaan berbeza antara logo (Annur), Facebook (An-Nur) dan rekod institusi (An Nur). Pengurusan perlu memilih ejaan jenama akhir."
    },
    namaPendek: "An Nur",
    namaArab: "مدرسة تحفيظ النور",
    lokasiUmum: { nilai: "Gedong, Sarawak", status: "rasmi", sumber: ["jais", "kiswaProfil"] },
    pengenalan: {
      nilai: "Madrasah Tahfiz An Nur Gedong ialah sebuah institusi pengajian tahfiz di Gedong, Sarawak. Laman ini menghimpunkan maklumat pengajian, aktiviti dan perkembangan madrasah untuk rujukan ibu bapa serta masyarakat.",
      status: "editorial",
      sumber: ["laporan"],
      catatan: "Ringkasan editorial berdasarkan rekod JAIS dan aktiviti Facebook — bukan petikan rasmi. Perlu kelulusan pengurusan."
    }
  },

  /* ------------------------------------------------------------------ */
  /* PROFIL INSTITUSI (Tentang Kami)                                     */
  /* ------------------------------------------------------------------ */
  profil: [
    { label: "Jenis institusi", nilai: "Tahfiz swasta", status: "rasmi", sumber: ["jais"] },
    { label: "Peringkat pengajian", nilai: "Rendah, menengah dan lepasan SPM", status: "rasmi", sumber: ["kiswaSenarai"],
      catatan: "JAIS menyenaraikan rendah dan menengah; KISWA menambah lepasan SPM. “Lepasan SPM” ialah peringkat pelajar, bukan penawaran peperiksaan SPM." },
    { label: "Bahagian", nilai: "Samarahan", status: "rasmi", sumber: ["jais", "kiswaProfil"] },
    { label: "Daerah / mukim", nilai: "Simunjan / Gedong", status: "rasmi", sumber: ["kiswaProfil"] },
    { label: "Bahasa pengantar", nilai: "Bahasa Melayu", status: "rasmi", sumber: ["kiswaProfil"] },
    { label: "Ditubuhkan", nilai: "2015", status: "media", sumber: ["fbMediaGedongWarisan"],
      catatan: "Disiarkan Media Gedong (20 Nov 2026) dan dikongsi madrasah." },
    { label: "Pendaftaran", nilai: "Majlis Islam Sarawak: MIS-SAR-49 · JAKIM: YZH 8301", status: "media", sumber: ["fbMediaGedongWarisan"],
      catatan: "Nombor pendaftaran mengikut borang permohonan rasmi madrasah (2027)." },
    { label: "Kemasukan", nilai: "Lelaki dan perempuan", status: "sekunder", sumber: ["eduagama"],
      catatan: "Profil fasiliti KISWA hanya merekodkan asrama lelaki. Pengurusan perlu menjelaskan." },
    { label: "Sesi", nilai: "Pagi hingga petang", status: "sekunder", sumber: ["eduagama"] }
  ],

  sejarah: {
    nilai: "Madrasah swasta di Gedong, Sarawak ini ditubuhkan pada 2015 untuk menyediakan pendidikan berteraskan Al-Quran dan ilmu agama.",
    status: "media",
    sumber: ["fbMediaGedongWarisan"],
    atribusi: "",
    perenggan: [
      "Penubuhan madrasah ialah inisiatif Ahli-Ahli Keluarga Allahyarham Hj. Bujang Pit Bin Mahmud, diketuai oleh Dato’ Ismaili Bujang Pit.",
      "Pembangunan dilaksanakan dengan sumber kewangan sendiri daripada pihak keluarga serta bantuan geran kerajaan, di atas tanah milik sendiri keluarga.",
      "Madrasah berdaftar dengan Majlis Islam Sarawak (MIS-SAR-49) dan JAKIM (YZH 8301)."
    ],
    moto: "Melahirkan Generasi Huffaz Berilmu, Berakhlak dan Berdaya Saing.",
    program: [
      { tajuk: "Hafazan Al-Quran", teks: "Bimbingan hafazan dan murajaah dengan sasaran hingga 30 juzuk." },
      { tajuk: "Pendidikan Akademik", teks: "Berteraskan Kurikulum Standard Sekolah Menengah (KSSM)." },
      { tajuk: "Pendidikan Diniyyah dan Amali Ibadah", teks: "Pengukuhan ilmu agama dan penghayatan amali ibadah." },
      { tajuk: "Pembentukan Sahsiah dan Akhlak", teks: "Penekanan kepada disiplin, pembentukan peribadi dan akhlak." }
    ],
    catatan: "Sejarah, pengasas/inisiatif, pendaftaran dan program daripada Media Gedong (20 Nov 2026, dikongsi madrasah); dipaparkan dengan atribusi, bukan pengesahan rasmi JAKIM atau kelulusan. Visi dan misi yang diluluskan masih belum diperoleh dan kekal tersembunyi."
  },

  pengurusan: {
    senarai: [
      { nama: "Dato’ Hj Ismaili Bin Hj Bujang Pit", jawatan: "Pengerusi", foto: "assets/img/foto/pengerusi-dato-ismaili.webp", status: "facebook", sumber: ["posterMaulid2026", "jiwabakti", "fbMediaGedongTokoh"], diluluskan: true,
        keterangan: "Pengerusi Tahfiz Annur Gedong; bekas Pengarah APMM Sarawak; dianugerahkan Indera Mahkota Pahang pada Januari 2018.",
        catatan: "Nama penuh dan jawatan disahkan melalui poster Maulidur Rasul 2026 madrasah yang diberikan pengguna (22 Okt 2026). Potret dipotong daripada poster itu dan dikemas dengan alat AI (Astra) atas permintaan pengguna — gantikan dengan foto asal jika ada." }
    ],
    catatan: "Nama dalam rekod tauliah KISWA (Asaad Arifin Taufikuridwan, Mohammad Sazali) dan nama dalam ruangan mudir JAIS tidak dimasukkan — tiada bukti jawatan semasa. Jangan bina carta organisasi berdasarkan nama sahaja."
  },

  /* ------------------------------------------------------------------ */
  /* PENGAJIAN                                                           */
  /* ------------------------------------------------------------------ */
  pengajian: {
    ringkasan: {
      nilai: "Pengajian berteraskan hafazan al-Quran, disokong pengajian agama dan asas membaca, menulis serta mengira.",
      status: "editorial", sumber: ["kiswaProfil"],
      catatan: "Ayat ringkasan editorial yang dirumus daripada profil KISWA."
    },
    teras: [
      { id: "hafazan", tajuk: "Hafazan Al-Quran", ikon: "quran",
        teks: "Pentaksiran dalaman merangkumi ujian al-Quran dan hafazan.",
        status: "rasmi", sumber: ["kiswaProfil"],
        tambahan: "Jadual harian, sasaran hafazan dan kaedah tasmi’/murajaah belum diperoleh." },
      { id: "agama", tajuk: "Pengajian Agama", ikon: "kitab",
        teks: "Tasawuf, feqah, sirah, hadith dan tauhid, serta pentaksiran dalaman fardu ain.",
        senarai: ["Tasawuf", "Feqah", "Sirah", "Hadith", "Tauhid"],
        status: "rasmi", sumber: ["kiswaProfil"] },
      { id: "asas", tajuk: "Asas 3M", ikon: "pensel",
        teks: "Asas membaca, menulis dan mengira dalam bahasa pengantar Melayu.",
        status: "rasmi", sumber: ["kiswaProfil"],
        catatan: "Bukan bukti penawaran SPM, KSSM atau sijil kebangsaan." },
      { id: "kokurikulum", tajuk: "Kokurikulum", ikon: "bintang",
        teks: "Qasidah dan futsal. Kumpulan qasidah madrasah, Sautun Nur, pernah membuat persembahan dalam majlis tilawah peringkat Bahagian Samarahan.",
        status: "rasmi", sumber: ["kiswaProfil", "ukas"] }
    ],
    peringkat: [
      { nama: "Rendah", teks: "Pelajar peringkat sekolah rendah.", status: "rasmi", sumber: ["jais", "kiswaSenarai"] },
      { nama: "Menengah", teks: "Pelajar peringkat sekolah menengah.", status: "rasmi", sumber: ["jais", "kiswaSenarai"] },
      { nama: "Lepasan SPM", teks: "Pelajar lepasan SPM.", status: "rasmi", sumber: ["kiswaSenarai"] }
    ],
    peringkatCatatan: "Peringkat di atas ialah rekod portal. Penawaran semasa, umur, tempoh dan pilihan pengajian perlu disahkan pengurusan.",
    belumAda: ["Jadual harian", "Sasaran hafazan", "Kaedah tasmi’ dan murajaah", "Silibus", "Peperiksaan luar (jika ada)", "Pilihan pengajian dan tempoh"]
  },

  kemudahan: {
    senarai: ["Bilik kelas (2)", "Surau", "Tempat wuduk", "Perpustakaan", "Dewan makan / kantin", "Bilik mesyuarat", "Pejabat", "Stor", "Asrama lelaki", "Tandas lelaki & perempuan"],
    status: "rasmi", sumber: ["kiswaProfil"],
    catatan: "Ruangan asrama perempuan dalam profil KISWA kosong — kekosongan bukan bukti kemudahan itu tiada. Kapasiti asrama, penyelia dan makan minum belum diperoleh."
  },

  /* ------------------------------------------------------------------ */
  /* AKTIVITI (Facebook) — tahun 2026 disahkan pengurusan */
  /* ------------------------------------------------------------------ */
  aktiviti: [
    { id: "ujian-akhir-2026", tarikh: "20 Nov", tahun: "2026", tahunDisahkan: true,
      tajuk: "Ujian Akhir Tahun 2026 MTANG",
      ringkasan: "Ujian Akhir Tahun 2026 berlangsung pada 16 hingga 20 November 2026, Isnin hingga Jumaat, 5.00 petang hingga 9.00 malam. Ujian Fardu Ain Kelas Kitab diadakan pada 16 hingga 18 November: Tauhid pada Isnin, Feqah pada Selasa dan Tasawwuf pada Rabu.",
      foto: "foto-ujian-akhir-2026", ikon: "kitab", status: "facebook", sumber: ["fbUjianAkhir"] },
    { id: "maulid-mingguan", tarikh: "12 Nov", tahun: "2026", tahunDisahkan: true,
      tajuk: "Maulid Mingguan setiap Khamis",
      ringkasan: "Maulid Mingguan diadakan setiap Khamis selepas Maghrib hingga selesai di Surau An-Nur MTANG. Aturcara: solat Maghrib berjemaah, bacaan Maulid (Ad Dhiya’ulami), qasidah, tazkirah, solat Isyak dan jamuan.",
      had: "Aturcara tentatif mengikut poster madrasah.",
      foto: "poster-maulid-mingguan", ikon: "bintang", status: "facebook", sumber: ["fbMaulidMingguan"] },
    { id: "bacaan-yasin-7-mubin", tarikh: "5 Nov", tahun: "2026", tahunDisahkan: true,
      tajuk: "Majlis Bacaan Yasin 7 Mubin bersama Taman Elmu",
      ringkasan: "Majlis Bacaan Yasin 7 Mubin diadakan bersama rombongan Pusat Pengajian Taman Elmu Kuching yang tiba dengan dua bas, di madrasah pada 3 November 2026.",
      foto: "foto-yasin-7-mubin", ikon: "quran", status: "facebook", sumber: ["fbYasin"] },
    { id: "pemeriksaan-kesihatan", tarikh: "5 Nov", tahun: "2026", tahunDisahkan: true,
      tajuk: "Pemeriksaan kesihatan dan kebersihan",
      ringkasan: "Pemeriksaan Kesihatan dan Kebersihan oleh Pejabat Kesihatan Simunjan dijalankan pada Khamis 22 Oktober 2026 untuk pembaharuan IPIP 2027.",
      had: "Tidak membuktikan kelulusan atau pembaharuan telah diberikan.",
      foto: "foto-pemeriksaan-kesihatan", ikon: "maklumat", status: "facebook", sumber: ["fbKesihatan"] },
    { id: "pemeriksaan-bomba", tarikh: "14 Okt", tahun: "2026", tahunDisahkan: true,
      tajuk: "Pemeriksaan keselamatan oleh Bomba",
      ringkasan: "Madrasah mengumumkan selesainya pemeriksaan keselamatan dan bangunan oleh Balai Bomba Siburan / Bomba Zon 2 Samarahan.",
      had: "Tidak membuktikan kelulusan atau sijil keselamatan dikeluarkan.",
      foto: "foto-bomba", status: "facebook", sumber: ["fbBomba"] },
    { id: "hafazan-10-juzuk", tarikh: "11 Okt", tahun: "2026", tahunDisahkan: true,
      tajuk: "Tahniah: tamat hafazan 10 juzuk",
      ringkasan: "Seorang pelajar kelas sepenuh masa menamatkan hafazan 10 juzuk.",
      had: "Pencapaian individu; bukan statistik keseluruhan. Nama pelajar sengaja tidak dipaparkan.",
      foto: "foto-hafazan", status: "facebook", sumber: ["fbHafazan"] },
    { id: "bacaan-al-kahfi", tarikh: "9 Okt", tahun: "2026", tahunDisahkan: true,
      tajuk: "Bacaan Al-Kahfi & Dalailul Khairat",
      ringkasan: "Bacaan Surah Al-Kahfi dan Selawat Dalailul Khairat di surau madrasah.",
      had: "Bukan jadual tetap yang disahkan.",
      foto: "foto-kahfi", status: "facebook", sumber: ["fbBacaan"] },
    { id: "majlis-maulid", tarikh: "8 Okt", tahun: "2026", tahunDisahkan: true,
      tajuk: "Suasana majlis maulid",
      ringkasan: "Perkongsian suasana majlis maulid bersama pelajar di surau madrasah.",
      foto: "foto-maulid", status: "facebook", sumber: ["fbMaulid"] },
    { id: "ziarah-mahabbah", tarikh: "5 Okt", tahun: "2026", tahunDisahkan: true,
      tajuk: "Ziarah mahabbah ke Ma’ahad Darul Falah",
      ringkasan: "Perkongsian semula ziarah mahabbah selepas Ijtima’ Sarawak.",
      had: "Kandungan asal daripada institusi tuan rumah; bukan pengumuman kerjasama rasmi.",
      foto: "foto-ziarah", status: "facebook", sumber: ["fbZiarah"] },
    { id: "adab-kawasan", tarikh: "5 Okt", tahun: "2026", tahunDisahkan: true,
      tajuk: "Panduan adab memasuki kawasan madrasah",
      ringkasan: "Madrasah berkongsi panduan adab memasuki kawasan madrasah. Rujuk catatan asal untuk isi penuh.",
      had: "Isi penuh belum dibaca — peraturan tidak disalin ke laman ini.",
      foto: "foto-papan-adab", status: "facebook", sumber: ["fbAdab"] }
  ],

  /* ------------------------------------------------------------------ */
  /* LIPUTAN MEDIA — ringkasan sahaja; pautan asal dikekalkan            */
  /* ------------------------------------------------------------------ */
  liputan: [
    { tarikh: "25 Apr 2022", foto: "liputan-tbs", penerbit: "Tabung Baitulmal Sarawak", sumber: ["tbs"], status: "media",
      ringkasan: "Penyerahan bantuan kewangan kepada pelajar Tahfiz & Madrasah An-Nur di Masjid Al-Khawthar, Gedong, dalam Program Kasih Ramadan." },
    { tarikh: "25 Mac 2023", foto: "liputan-dayakdaily", penerbit: "DayakDaily · Utusan Borneo", sumber: ["dayakdaily", "utusan2023"], status: "media",
      ringkasan: "Pelajar Tahfiz An-Nur Gedong hadir dalam majlis berbuka puasa di Masjid Al-Kawthar.",
      catatan: "20 pelajar ialah kehadiran acara, bukan jumlah enrolmen." },
    { tarikh: "18 Jun 2024", foto: "liputan-tribune", penerbit: "Sarawak Tribune", sumber: ["tribune"], status: "media",
      ringkasan: "Madrasah disenaraikan menerima seekor lembu dalam agihan korban di Gedong." },
    { tarikh: "24 Nov 2024", foto: "liputan-utusan2024", penerbit: "Utusan Borneo", sumber: ["utusan2024"], status: "media",
      ringkasan: "Madrasah disenaraikan antara lima institusi/NGO penerima sumbangan dalam Majlis Tautan Kasih GPK di Bintulu. Foto berita memaparkan cek RM2,000 bertarikh 23 November 2024.",
      catatan: "Rekod acara lalu — bukan bukti dana semasa atau tajaan berterusan. Foto milik Utusan Borneo; perlu izin sebelum disalin." },
    { tarikh: "16 Mei 2025", foto: "liputan-ukas", penerbit: "UKAS", sumber: ["ukas"], status: "media",
      ringkasan: "Kumpulan qasidah Sautun Nur membuat persembahan dalam majlis tilawah peringkat Bahagian Samarahan.",
      catatan: "Persembahan, bukan kemenangan pertandingan." }
  ],
  liputanCatatan: "Bantuan pada masa lalu tidak membuktikan penajaan tetap, hubungan rasmi semasa atau pengendorsan politik.",

  /* ------------------------------------------------------------------ */
  /* FOTO                                                                */
  /* ------------------------------------------------------------------ */
  foto: {
    // Latar hero beranda — dari album Facebook madrasah, belum disahkan pengurusan secara khusus.
    "foto-bangunan": {
      fail: "assets/img/foto/foto-bangunan-madrasah.webp", w: 1600, h: 1200,
      alt: "Bangunan dua tingkat madrasah berwarna putih dengan balkoni berpanel kerawang bintang lapan, dilihat dari bawah dengan langit biru.",
      kapsyen: "Bangunan Madrasah Tahfiz An-Nur Gedong.",
      status: "facebook", sumber: ["fotoBangunan"],
      catatan: "Dimuat turun daripada album Facebook madrasah; minta kebenaran pengurusan sebelum laman diterbitkan."
    },
    // Slaid kedua hero beranda — pelajar dilihat dari jauh/belakang; wajah tidak dikenal pasti.
    "foto-pelajar": {
      fail: "assets/img/foto/foto-pelajar-mengaji.webp", w: 1600, h: 1200,
      alt: "Pelajar berpakaian putih dan berserban duduk bersila di ruang surau madrasah menghadap guru yang mengetuai majlis bacaan.",
      kapsyen: "Pelajar mengikuti majlis bacaan di surau madrasah.",
      status: "facebook", sumber: ["fotoPelajar"],
      catatan: "Dimuat turun daripada album Facebook madrasah (Mobile uploads); minta kebenaran pengurusan sebelum laman diterbitkan."
    },
    // Foto disahkan pengurusan untuk penerbitan.
    "foto-maulid": {
      fail: "assets/img/foto/foto-majlis-maulid.webp", w: 1600, h: 1200,
      alt: "Peserta berkopiah dan berserban putih duduk mengikuti majlis di ruang surau madrasah, dengan rak buku dan ruang hadapan berwarna hijau kuning.",
      kapsyen: "Suasana majlis maulid yang dikongsikan oleh Madrasah Tahfiz An-Nur Gedong, 8 Oktober 2026.",
      sumber: ["fotoMaulid"], diluluskan: true,
      catatan: "Jangan namakan individu."
    },
    "foto-bomba": {
      fail: "assets/img/foto/foto-lawatan-bomba.webp", w: 1600, h: 1317,
      alt: "Lima orang bergambar bersama di pintu masuk bangunan madrasah, termasuk pegawai bomba beruniform.",
      kapsyen: "Lawatan pemeriksaan keselamatan dan bangunan oleh pihak bomba, 14 Oktober 2026.",
      sumber: ["fotoBomba"], diluluskan: true,
      catatan: "Bukan bukti sijil atau kelulusan keselamatan."
    },
    "foto-ujian-akhir-2026": {
      fail: "assets/img/foto/foto-ujian-akhir-2026.webp", w: 1600, h: 1200,
      alt: "Beberapa pelajar berpakaian putih dan berkopiah duduk bersila menulis di atas meja lipat biru di ruang surau berkarpet semasa ujian.",
      kapsyen: "Suasana Ujian Akhir Tahun 2026 di madrasah, 16 hingga 20 November 2026.",
      sumber: ["fbUjianAkhir"], diluluskan: true,
      catatan: "Jangan namakan individu."
    },
    "poster-maulid-mingguan": {
      fail: "assets/img/foto/poster-maulid-mingguan.webp", w: 1080, h: 720,
      alt: "Poster Maulid Mingguan Madrasah Tahfiz An-Nur Gedong: setiap Khamis selepas Maghrib hingga selesai di Surau An-Nur MTANG, dengan aturcara tentatif dan gambar bangunan madrasah.",
      kapsyen: "Poster Maulid Mingguan yang dikongsikan madrasah, 12 November 2026.",
      sumber: ["fbMaulidMingguan"], diluluskan: true,
      catatan: "Poster rasmi madrasah; aturcara tentatif."
    },
    "foto-yasin-7-mubin": {
      fail: "assets/img/foto/foto-yasin-7-mubin.webp", w: 1280, h: 720,
      alt: "Ramai peserta wanita berbaju gelap dan berselendang hijau duduk berkumpul beramai-ramai di ruang surau madrasah semasa majlis bacaan Yasin 7 Mubin.",
      kapsyen: "Peserta Majlis Bacaan Yasin 7 Mubin bersama rombongan Taman Elmu, 3 November 2026.",
      sumber: ["fbYasin"], diluluskan: true,
      catatan: "Jangan namakan individu."
    },
    "foto-pemeriksaan-kesihatan": {
      fail: "assets/img/foto/foto-pemeriksaan-kesihatan.webp", w: 1536, h: 1024,
      alt: "Dua pegawai berpakaian seragam semak dokumen di meja rendah bersama seorang wanita bertudung di ruang pejabat, dengan carta dan sijil di dinding.",
      kapsyen: "Pemeriksaan kesihatan dan kebersihan oleh Pejabat Kesihatan Simunjan, 22 Oktober 2026.",
      sumber: ["fbKesihatan"], diluluskan: true,
      catatan: "Bukan bukti kelulusan atau pembaharuan pendaftaran."
    },
    "foto-papan-adab": {
      fail: "assets/img/foto/papan-adab-kawasan.webp", w: 720, h: 540,
      alt: "Papan tanda Adab Memasuki Kawasan Madrasah di dinding luar madrasah, dengan lima ikon panduan berwarna.",
      kapsyen: "Papan tanda adab memasuki kawasan madrasah.",
      sumber: ["fbAdab"], diluluskan: true,
      catatan: "Foto papan tanda milik madrasah daripada catatan Facebook rasmi (5 Okt 2026); tiada individu dalam foto."
    },
    "foto-hafazan": {
      fail: "assets/img/foto/tahniah-hafazan-10-juzuk.webp", w: 526, h: 789,
      alt: "Poster tahniah madrasah bergambar seorang pelajar sepenuh masa berpakaian putih memegang Al-Quran, bagi penamat hafazan 10 juzuk.",
      kapsyen: "Poster tahniah madrasah untuk pelajar yang menamatkan hafazan 10 juzuk.",
      sumber: ["fbHafazan"], diluluskan: true,
      catatan: "Poster daripada catatan Facebook rasmi (11 Okt 2026); disiarkan atas keputusan mesyuarat madrasah."
    },
    "foto-kahfi": {
      fail: "assets/img/foto/bacaan-kahfi-surau.webp", w: 590, h: 443,
      alt: "Dua orang berserban putih membaca dari kitab di surau madrasah, berlatarkan langsir hijau kuning dan kalimah Allah.",
      kapsyen: "Bacaan Al-Kahfi dan Selawat Dalailul Khairat di surau madrasah.",
      sumber: ["fbBacaan"], diluluskan: true,
      catatan: "Foto daripada catatan Facebook rasmi (9 Okt 2026); disiarkan atas keputusan mesyuarat madrasah."
    },
    "foto-ziarah": {
      fail: "assets/img/foto/ziarah-mahabbah-darul-falah.webp", w: 544, h: 350,
      alt: "Dua lelaki berserban berbual di hadapan sebuah bangunan semasa ziarah mahabbah madrasah.",
      kapsyen: "Ziarah mahabbah ke Ma’ahad Darul Falah.",
      sumber: ["fbZiarah"], diluluskan: true,
      catatan: "Tangkapan daripada video kongsi semula di Facebook rasmi (5 Okt 2026); resolusi rendah, ganti dengan foto asal bila ada."
    },
    "liputan-tbs": {
      fail: "assets/img/foto/liputan-tbs-kasih-ramadan-2022.webp", w: 600, h: 450,
      alt: "Pelajar berpakaian putih dan hitam memegang sampul bantuan di dalam masjid semasa Program Kasih Ramadan.",
      kredit: "Foto: Tabung Baitulmal Sarawak",
      sumber: ["tbs"], status: "media", diluluskan: true,
      catatan: "Foto liputan media; hak cipta penerbit asal, disiarkan dengan kredit dan pautan sumber. Tidak membuktikan hubungan rasmi semasa."
    },
    "liputan-dayakdaily": {
      fail: "assets/img/foto/liputan-dayakdaily-berbuka-2023.webp", w: 800, h: 522,
      alt: "Sekumpulan tetamu berpakaian Melayu bersalaman di bawah khemah semasa majlis berbuka puasa di Gedong.",
      kredit: "Foto: DayakDaily",
      sumber: ["dayakdaily"], status: "media", diluluskan: true,
      catatan: "Foto liputan media; hak cipta penerbit asal, disiarkan dengan kredit dan pautan sumber. Tidak membuktikan hubungan rasmi semasa."
    },
    "liputan-tribune": {
      fail: "assets/img/foto/liputan-tribune-korban-2024.webp", w: 1024, h: 683,
      alt: "Sekumpulan orang menyediakan daging korban di bawah khemah dalam agihan korban di Gedong.",
      kredit: "Foto: Sarawak Tribune",
      sumber: ["tribune"], status: "media", diluluskan: true,
      catatan: "Foto liputan media; hak cipta penerbit asal, disiarkan dengan kredit dan pautan sumber. Tidak membuktikan hubungan rasmi semasa."
    },
    "liputan-utusan2024": {
      fail: "assets/img/foto/liputan-utusan-tautan-kasih-2024.webp", w: 1000, h: 613,
      alt: "Wakil institusi menerima cek sumbangan di pentas Majlis Tautan Kasih GPK di Bintulu.",
      kredit: "Foto: Utusan Borneo",
      sumber: ["utusan2024"], status: "media", diluluskan: true,
      catatan: "Foto liputan media; hak cipta penerbit asal, disiarkan dengan kredit dan pautan sumber. Tidak membuktikan hubungan rasmi semasa."
    },
    "liputan-ukas": {
      fail: "assets/img/foto/liputan-ukas-tilawah-2025.webp", w: 800, h: 450,
      alt: "Penerima dan pegawai berdiri di pentas Majlis Tilawah Al-Quran peringkat Bahagian Samarahan.",
      kredit: "Foto: UKAS Sarawak",
      sumber: ["ukas"], status: "media", diluluskan: true,
      catatan: "Foto liputan media; hak cipta penerbit asal, disiarkan dengan kredit dan pautan sumber. Tidak membuktikan hubungan rasmi semasa."
    },
    "foto-surau": {
      fail: "assets/img/foto/foto-pemeriksaan-ruang-surau.webp", w: 1536, h: 2048,
      alt: "Pegawai bomba memeriksa peralatan di siling sebuah ruang berkarpet dengan tiang hijau muda.",
      kapsyen: "Pemeriksaan ruang berkarpet di madrasah oleh pihak bomba, 14 Oktober 2026.",
      sumber: ["fotoRuang"], diluluskan: true,
      catatan: "Jangan dakwa kapasiti atau status pensijilan berdasarkan foto."
    }
  },
  galeri: ["foto-maulid", "foto-bomba", "foto-surau"],
  // Ruang foto yang perlu diminta daripada pengurusan — dipaparkan dalam mod draf sahaja
  galeriDiperlukan: ["Hadapan kampus (landskap)", "Kelas hafazan", "Asrama (tanpa barang peribadi)", "Dewan makan", "Guru / pengurusan", "Qasidah Sautun Nur", "Kegiatan pelajar"],

  // Tiada saluran YouTube rasmi ditemui — jangan semat video institusi lain yang berkongsi nama An Nur.
  video: [
    { tajuk: "Galeri Reels madrasah", sumber: ["fbReels"], status: "facebook", diluluskan: true,
      teks: "Video aktiviti yang dikongsikan di Facebook madrasah." },
    { tajuk: "Jemput Hadir Semua (16 saat, 25 Mei 2026)", sumber: ["fbVideoJemput"], status: "perlu-sahkan",
      teks: "Video jemputan di Facebook madrasah." },
    // Ziarah ke Ma’ahad Darul Falah (fbReelZiarah) dibuang: video milik akaun institusi lain.
  ],

  /* ------------------------------------------------------------------ */
  /* HUBUNGI — rekod bercanggah; jangan pilih satu secara senyap        */
  /* ------------------------------------------------------------------ */
  hubungi: {
    facebook: { nilai: "https://www.facebook.com/asia.zalnirah/", label: "Madrasah Tahfiz An-Nur", status: "facebook", sumber: ["facebook"], diluluskan: true },
    whatsapp: { nilai: "", aktif: false, catatan: "Poster pengambilan tidak menyebut WhatsApp. Aktifkan hanya selepas penggunaan WhatsApp disahkan." },
    // Pin daripada penyenaraian Google Maps (disemak 22 Okt 2026; foto penyenaraian menunjukkan papan tanda madrasah)
    petaPin: {
      lat: 1.2400449, lng: 110.6916969, kodPlus: "6MRR+2M Simunjan, Sarawak",
      pautan: "https://www.google.com/maps/place/MADRASAH+TAHFIZ+ANNUR+GEDONG/@1.2400449,110.6916969,17z/data=!4m6!3m5!1s0x31fb8d0025c92c63:0x63a4f3310ab89875!8m2!3d1.2400449!4d110.6916969",
      sumber: ["googleMaps"], diluluskan: true,
      catatan: "Pin dipilih pengguna daripada Google Maps. Poskod Google Maps (94700) berbeza daripada KISWA/JAIS (94800)."
    },
    rekod: [
      { sumberNama: "Poster pengambilan madrasah (12 Nov 2026)", sumber: ["fbPosterPengambilan"],
        alamat: "Lot 844, Blok 20, Kg Tengah Gedong, 94820 Gedong", telefon: "013-950 2025 (Admin)", emel: "",
        catatan: "Sumber paling terkini; digunakan di laman awam." },
      { sumberNama: "Profil KISWA", sumber: ["kiswaProfil"],
        alamat: "Lot 844, Blok 20, Kampung Tengah Gedong, Jalan Gedong, 94800, Sarawak",
        telefon: "019-818 0210", emel: "komplektahfizannur@gmail.com" },
      { sumberNama: "Senarai JAIS", sumber: ["jais", "jaisLampiran"],
        alamat: "Lot 391 Blok 20 Sedilu Gedong Simunjan, 94800 Simunjan",
        telefon: "013-806 6879", emel: "" },
      { sumberNama: "Halaman InfaqPay", sumber: ["infaqpay"],
        alamat: "Lot 391, Blok 20, Sedilu Gedong, 94800 Simunjan",
        telefon: "013-808 1148", emel: "komplektahfizannur@gmail.com" },
      { sumberNama: "Google Maps", sumber: ["googleMaps"],
        alamat: "94700 Simunjan, Sarawak (poskod berbeza)", telefon: "013-950 2025", emel: "",
        catatan: "Belum pasti diselenggara pengurusan. “Open 24 hours” bukan waktu pejabat; pin bukan lokasi lawatan yang disahkan." },
      { sumberNama: "Poster wakaf 2023 (rujukan dalaman)", sumber: ["posterWakaf"],
        alamat: "Lot 844 Blok 20 Sedilu Gedong Land District (tapak projek)", telefon: "Tiga nombor individu — lihat poster", emel: "",
        catatan: "Nombor 013-808 1148 dan 019-818 0210 pada poster sepadan dengan InfaqPay dan KISWA." },
      { sumberNama: "Direktori EduAgama (sekunder)", sumber: ["eduagama"],
        alamat: "", telefon: "", emel: "madrasahtahfizannurgedong@gmail.com" }
    ],
    rekodCatatan: "Alamat (Lot 844, Blok 20, Kg Tengah Gedong, 94820 Gedong) dan telefon (013-950 2025, Admin) di laman awam diambil daripada poster pengambilan madrasah bertarikh 12 Nov 2026. Rekod lama (KISWA, JAIS, InfaqPay, Google Maps, poster wakaf 2023) masih memaparkan alamat (Lot 844 / Lot 391), poskod (94800 / 94700) dan telefon berbeza; belum disahkan sama ada rekod itu telah dikemas kini. E-mel dan WhatsApp masih ditahan.",
    // Alamat daripada poster pengambilan madrasah (12 Nov 2026). Pin peta kekal mengikut Google Maps.
    alamatDisahkan: {
      alamat: "Lot 844, Blok 20, Kg Tengah Gedong, 94820 Gedong",
      status: "facebook", sumber: ["fbPosterPengambilan"],
      atribusi: ""
    },
  },

  /* ------------------------------------------------------------------ */
  /* KEMASUKAN & SUMBANGAN — draf sehingga butiran diluluskan            */
  /* ------------------------------------------------------------------ */
  kemasukan: {
    pengambilanDibuka: true,
    pengumuman: "Pengambilan pelajar baharu Tingkatan 1, 2 & 3 (Menengah Rendah) sesi 2027 telah dibuka. Taklimat khas pengambilan diadakan pada Ahad, 29 November 2026. Pertanyaan dan pendaftaran: 013-950 2025 (Admin Madrasah).",
    perluDisahkan: ["Pengambilan yang benar-benar dibuka", "Umur dan jantina", "Pelajar harian atau asrama", "Syarat dan temu duga", "Dokumen diperlukan", "Tarikh dan kapasiti", "Yuran dan kaedah bayaran"],
    // Borang daftar minat & pertanyaan → Google Sheet melalui Apps Script.
    // Borang hanya dipaparkan jika borangAktif: true DAN borangUrl diisi
    // (URL web app yang berakhir dengan /exec). Arahan: docs/apps-script/ARAHAN.md
    borangAktif: true,
    borangUrl: "https://script.google.com/macros/s/AKfycbyo3IUrIZxt0Rum3DJiZAPEEfu9QCpgIi0sbqdpXJKQ31CRMeqqCmiQulO_WeWJRxMPlA/exec",
    pilihanPeringkat: ["Tingkatan 1", "Tingkatan 2", "Tingkatan 3"],
    persetujuan: "Saya bersetuju Madrasah Tahfiz An Nur Gedong menyimpan dan menggunakan maklumat ini untuk menghubungi saya berkaitan kemasukan pelajar.",
    notisPrivasi: "Maklumat disimpan dalam Google Sheet milik madrasah (pelayan Google) dan hanya dibuka oleh pentadbir yang menguruskan kemasukan. Ia tidak dikongsi dengan pihak lain dan dipadam apabila tidak lagi diperlukan untuk urusan kemasukan. Untuk menyemak, membetulkan atau memadam maklumat anda, hubungi Admin Madrasah di 013-950 2025.",

    // Dokumen rasmi untuk dimuat turun ibu bapa (fail dalam assets/dokumen/).
    dokumen: [
      { tajuk: "Borang Permohonan Kemasukan Pelajar", keterangan: "Program Akademik · Sesi 2027 · 3 halaman. Cetak, isi dengan HURUF BESAR dan sertakan dokumen sokongan.",
        fail: "assets/dokumen/borang-permohonan-akademik-mtang-2027.pdf", saiz: "PDF · 306 KB", utama: true },
      { tajuk: "Panduan Kemasukan & Program Akademik MTANG 2027", keterangan: "Pengenalan program, kurikulum, jadual, syarat, proses permohonan dan yuran · 16 halaman.",
        fail: "assets/dokumen/panduan-kemasukan-akademik-mtang-2027.pdf", saiz: "PDF · 2.1 MB" }
    ],

    // Ringkasan daripada "Panduan Kemasukan & Program Akademik MTANG 2027" (taklimat 29 Nov 2026).
    panduan: {
      sumber: "Panduan Kemasukan & Program Akademik MTANG 2027 (taklimat 29 November 2026)",
      pengenalan: "Program Akademik MTANG 2027 ialah inisiatif Madrasah Tahfiz Annur Gedong yang menggabungkan tiga komponen utama: pendidikan akademik, pendidikan Al-Quran dan pendidikan Diniyyah. Matlamatnya membentuk pelajar yang bukan sahaja cemerlang dalam akademik, malah menguasai Al-Quran dan mempunyai asas ilmu agama yang kukuh.",
      matlamat: "Melahirkan pelajar yang seimbang dari segi pencapaian akademik, penguasaan Al-Quran dan pembentukan ilmu serta amalan diniyyah.",
      objektif: [
        "Memberi peluang kepada pelajar mengikuti pendidikan akademik secara terancang.",
        "Memperkukuh hafazan, bacaan dan penguasaan Al-Quran.",
        "Membentuk pelajar berilmu, berakhlak dan berdisiplin.",
        "Menyediakan laluan pendidikan yang sesuai dengan potensi pelajar."
      ],
      struktur: [
        { tajuk: "Tingkatan 1–3", sub: "Menengah Rendah", fokus: ["Pengajian Al-Quran & hafazan", "Pengajian Diniyyah", "Pembelajaran teras akademik"] },
        { tajuk: "Tingkatan 4–5", sub: "Menengah Atas", fokus: ["Pengajian Al-Quran & hafazan", "Pengajian Diniyyah", "Persediaan peperiksaan SPM"] }
      ],
      kurikulum: [
        { tajuk: "Pendidikan Akademik", senarai: ["Bahasa Melayu", "Bahasa Inggeris", "Matematik", "Sains", "Sejarah", "Pendidikan Islam", "Bahasa Arab"] },
        { tajuk: "Pendidikan Al-Quran", senarai: ["Hafazan Al-Quran (sabaq)", "Murajaah (ulangan hafazan)", "Pengukuhan bacaan dan tajwid", "Penilaian dan pemantauan hafazan"] },
        { tajuk: "Pendidikan Diniyyah", senarai: ["Pengajian ilmu-ilmu agama", "Pengukuhan kefahaman Islam", "Pembentukan akhlak dan adab", "Penghayatan dan amalan Islam"] }
      ],
      jadual: {
        masa: ["7.00–7.30 pg", "7.30–10.00 pg", "10.00–11.00 pg", "11.00–12.00 tgh", "12.00–1.30 ptg", "1.30–2.30 ptg", "2.30–3.30 ptg", "3.30–4.00 ptg"],
        hari: [
          { hari: "Isnin", subjek: ["Sains", "Bahasa Melayu", "Matematik"] },
          { hari: "Selasa", subjek: ["Sains", "Bahasa Melayu", "Pendidikan Islam"] },
          { hari: "Rabu", subjek: ["Bahasa Arab", "Bahasa Inggeris", "Pendidikan Islam"] },
          { hari: "Khamis", subjek: ["Bahasa Inggeris", "Sejarah", "Matematik"] }
        ],
        tetap: { awal: "Solat Dhuha & amalan", quran: "Kelas Al-Quran", diniyyah: "Kelas Diniyyah", rehat: "Makan & solat Zohor", akhir: "Solat Asar & pulang" },
        nota: "Jumaat: rehat dan Kelas Manzil. Sabtu dan Ahad: cuti."
      },
      syarat: [
        "Berumur 13 hingga 15 tahun pada tahun 2027.",
        "Mempunyai asas bacaan Al-Quran.",
        "Mempunyai minat dan kesungguhan untuk mengikuti program pendidikan bersepadu.",
        "Bersedia mengikuti pengajian akademik, hafazan Al-Quran dan pendidikan diniyyah.",
        "Mempunyai disiplin, akhlak dan sahsiah yang baik.",
        "Mempunyai tahap kesihatan yang sesuai untuk mengikuti pembelajaran sepenuh masa.",
        "Bersedia mengikuti jadual pembelajaran, aktiviti dan program yang ditetapkan oleh pihak madrasah.",
        "Mendapat persetujuan serta sokongan ibu bapa atau penjaga.",
        "Bersedia menjalani sesi temu duga dan penilaian kemasukan.",
        "Bersetuju mematuhi segala peraturan dan ketetapan pihak madrasah."
      ],
      proses: [
        { tajuk: "Makluman minat & pra pendaftaran", teks: "Hubungi Admin MTANG di 013-950 2025 dan sertai kumpulan WhatsApp khas Pra Pendaftaran Akademik MTANG untuk maklumat dan hebahan lanjut." },
        { tajuk: "Pengisian borang permohonan", teks: "Muat turun borang permohonan, isi dengan lengkap dan sertakan dokumen sokongan." },
        { tajuk: "Temu duga dan penilaian", teks: "Pemohon dan ibu bapa hadir ke sesi temu duga dan penilaian kemasukan." },
        { tajuk: "Pengesahan penerimaan", teks: "Pihak madrasah memaklumkan keputusan permohonan." },
        { tajuk: "Pendaftaran & taklimat rasmi", teks: "Pendaftaran pelajar dan taklimat rasmi kepada ibu bapa." },
        { tajuk: "Kemasukan sesi 2027", teks: "Pelajar memulakan pengajian sesi 2027." }
      ],
      dokumenSokongan: [
        "2 salinan MyKad / MyKid pelajar",
        "2 salinan sijil lahir pelajar",
        "2 salinan MyKad ibu dan bapa / penjaga",
        "1 salinan sijil lahir adik-beradik",
        "1 salinan keputusan peperiksaan terkini",
        "1 salinan sijil berhenti sekolah",
        "2 keping gambar berukuran pasport",
        "Dokumen sokongan lain (jika ada)"
      ],
      yuran: [
        { tajuk: "Yuran pendaftaran", jumlah: "RM 200.00" },
        { tajuk: "Yuran bulanan", jumlah: "RM 350.00" }
      ],
      yuranNota: "Sebarang bayaran tambahan bagi keperluan pengajian, pembelajaran dan aktiviti pelajar akan dimaklumkan kepada ibu bapa semasa hari pendaftaran.",
      baitulmal: "Pihak madrasah menggalakkan ibu bapa memohon bantuan Baitulmal bagi meringankan kos pengajian anak, tertakluk kepada kelayakan dan ketetapan pihak Baitulmal.",
      komitmen: [
        { tajuk: "Komitmen pelajar", senarai: ["Mengikuti semua komponen pengajian Akademik, Al-Quran dan Diniyyah.", "Mematuhi jadual pembelajaran yang ditetapkan.", "Menjaga disiplin, adab dan akhlak.", "Memberikan komitmen terhadap tugasan akademik, hafazan dan murajaah.", "Mematuhi peraturan serta arahan pihak madrasah."] },
        { tajuk: "Komitmen ibu bapa", senarai: ["Memberikan sokongan dan galakan terhadap pembelajaran anak.", "Memastikan kehadiran dan ketepatan masa anak.", "Memantau perkembangan akademik dan hafazan anak.", "Memberikan kerjasama dalam program serta aktiviti madrasah.", "Memastikan keperluan pembelajaran anak disediakan.", "Menjalinkan komunikasi yang baik dengan pihak madrasah."] }
      ]
    }
  },
  /* ------------------------------------------------------------------ */
  /* HEBAHAN — poster pengambilan pelajar baharu (disediakan pengurusan)  */
  /* ------------------------------------------------------------------ */
  hebahan: {
    aktif: true,
    tajuk: "Pengambilan Pelajar Baharu Tingkatan 1, 2 & 3",
    sesi: "Sesi 2027",
    peringkat: "Menengah Rendah",
    noRekod: "MIS-SAR-49",
    poster: "assets/img/hebahan/pengambilan-2027.webp",
    posterAlt: "Poster Pengambilan Pelajar Baharu Tingkatan 1, 2 dan 3 Menengah Rendah Sesi 2027 Madrasah Tahfiz An Nur Gedong. Taklimat khas pengambilan 29 November 2026 (Ahad). Pertanyaan dan pendaftaran 013-950 2025.",
    ringkasan: "Melahirkan generasi huffaz berilmu, berakhlak dan berdaya saing.",
    taklimat: { tarikh: "29 November 2026", hari: "Ahad" },
    telefon: "013-950 2025",
    telefonHref: "tel:+60139502025",
    telefonPeranan: "Admin Madrasah",
    kemasukan: "Lelaki & perempuan — harian sahaja",
    program: "Tahfiz, Akademik & Diniyyah",
    kurikulum: [
      { tajuk: "KSSM", teks: "6 mata pelajaran teras" },
      { tajuk: "Hafazan al-Quran", teks: "Bimbingan hafazan dan murajah" },
      { tajuk: "Diniyyah", teks: "Ilmu diniyyah dan amali ibadah" }
    ],
    kelebihan: [
      "Pembelajaran akademik berteraskan KSSM",
      "Bimbingan hafazan dan murajah al-Quran",
      "Pengukuhan ilmu diniyyah dan amali ibadah",
      "Pembentukan sahsiah, disiplin dan akhlak"
    ],
    halaTuju: [
      { tajuk: "Laluan akademik", teks: "SPM → IPTA" },
      { tajuk: "Laluan pengajian Islam", teks: "SPM → STAM → Universiti Yaman" }
    ],
    alamatPoster: "Lot 844, Blok 20, Kg Tengah Gedong, 94820 Gedong",
    sumber: "Poster rasmi madrasah"
  },
  sumbangan: {
    aktif: false,
    perluDisahkan: ["Nama pemegang akaun", "Bank dan nombor akaun / QR yang disahkan", "Tujuan tabung", "Pegawai rujukan", "Kaedah resit", "Status sebarang dakwaan pelepasan cukai"],
    catatan: "Poster wakaf 2023 dalam folder rujukan memaparkan akaun bank, nombor telefon dan dakwaan pelepasan cukai. Butiran itu tidak dimasukkan ke laman ini.",
    saluranDitemui: [
      { nama: "InfaqPay — pendaftaran Direct Debit", sumber: ["infaqpay"], status: "perlu-sahkan",
        teks: "Halaman atas nama Madrasah Tahfiz An-Nur Gedong dengan pilihan tujuan sumbangan. Ini borang Direct Debit (potongan berkala), bukan derma sekali bayar. Status aktif dan kebenaran menggunakannya di laman ini perlu diluluskan pengurusan." }
    ],
    projek: {
      tajuk: "Projek wakaf kompleks madrasah (poster 2023)",
      teks: "Poster bertarikh 30 November 2023 menyebut projek wakaf kompleks di Lot 844 Blok 20 Sedilu Gedong dengan anggaran kos RM2.7 juta. Gambar bangunan pada poster ialah render cadangan, bukan bangunan siap.",
      status: "perlu-sahkan", sumber: ["posterWakaf"],
      catatan: "Rujukan sejarah sahaja. Sahkan status projek dan kos semasa; dapatkan render asal tanpa nombor akaun lama jika mahu dipaparkan."
    }
  },

  /* ------------------------------------------------------------------ */
  /* SEMAKAN — andaian reka bentuk dan bahan yang sengaja tidak digunakan */
  /* ------------------------------------------------------------------ */
  andaian: [
    "Inspirasi susun atur daripada ISKL: hero penuh dengan bingkai kuning, jalur ticker, panel bertab berwarna, kad peringkat, grid “sepintas lalu” dan footer berkad.",
    "Hero turut mengambil siluet masjid dan lengkung bawah daripada rujukan herosection.png.",
    "Foto majlis maulid menjadi latar hero dalam draf (calon terbaik menurut carian kedua). Gantikan dengan foto hadapan kampus format landskap apabila ada. Dalam mod awam, hero beralih ke latar corak sehingga izin foto disahkan.",
    "Warna diambil daripada logo: hijau (bangunan), kuning (bintang lapan) dan biru (jaringan geometri).",
    "Corak bintang lapan bucu daripada logo digunakan sebagai motif hiasan — bukan imej janaan yang menyerupai bangunan atau pelajar sebenar.",
    "Nama paparan menggunakan ejaan rekod institusi “An Nur” sementara menunggu keputusan pengurusan.",
    "Lokasi dan pin peta mengikut penyenaraian Google Maps (dipilih pengguna, 22 Okt 2026). Alamat dan telefon kini mengikut poster pengambilan madrasah (12 Nov 2026); e-mel dan WhatsApp masih ditahan.",
    "Tahun 2026 bagi catatan Facebook telah disahkan pengurusan.",
    "Laman statik (HTML, CSS, JavaScript) tanpa langkah binaan — boleh dibuka terus dari folder atau dihos di mana-mana pelayan statik."
  ],
  tidakDigunakan: [
    { bahan: "aktiviti-bacaan-surau-status-ai-perlu-semak.jpg", sebab: "Ditanda mungkin kandungan AI dalam Facebook; tidak digunakan sebagai dokumentasi fotografi." },
    { bahan: "poster-wakaf-kompleks-facebook-2023.jpg", sebab: "Mengandungi akaun bank, telefon dan dakwaan pelepasan cukai daripada kempen 2023. Render bangunan bukan bukti kampus siap." },
    { bahan: "Video YouTube bernama “An-Nur” / “Sautun Nur”", sebab: "Hasil carian merujuk institusi di Puchong dan Indonesia — tiada saluran rasmi Gedong ditemui." },
    { bahan: "Pautan InfaqPay sebagai butang derma", sebab: "Borang Direct Debit; status dan kebenaran penggunaan belum diluluskan." },
    { bahan: "sumbangan-gpk-utusan-borneo-2024.jpg", sebab: "Foto milik Utusan Borneo — perlu izin untuk disalin. Laporan dipautkan sebagai liputan luar." },
    { bahan: "logo-kemas-ai-untuk-semak.png", sebab: "Hasil janaan AI; khat dan ejaan belum disemak terhadap logo asal." },
    { bahan: "Data Madrasah Darul Uloom Tahfizul Quran Gedong (MIS-IPIP-14)", sebab: "Institusi berasingan — tidak dicampur." },
    { bahan: "Telefon 107784554 (blog senarai 2021)", sebab: "Format tidak lengkap." }
  ]
};
