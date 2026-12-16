// GANDE MAPS — CARTOGRAPHIC EDITORIAL CASE STUDY ENGINE (v4)

// 1. Hero Dual-Role Preview Switcher
const HERO_MODES = {
  buyer: {
    backImg: "assets/screens/2.1_Home_Peta_Kuliner_1.png",
    frontImg: "assets/screens/Detail_Warung.png",
    topSmall: "STATUS OPERASIONAL",
    topStrong: "BUKA • Terverifikasi",
    botCode: "4.9 ★",
    botSmall: "TRANSPARANSI",
    botStrong: "Menu, Harga & QRIS"
  },
  seller: {
    backImg: "assets/screens/5.1_Dashboard_Penjual_UMKM_1.png",
    frontImg: "assets/screens/5.3_Kelola_Menu_Harga_1.png",
    topSmall: "KONTROL MITRA UMKM",
    topStrong: "Toggle Buka / Tutup",
    botCode: "UMKM",
    botSmall: "KATALOG MANDIRI",
    botStrong: "Kelola Menu & Harga"
  }
};

document.querySelectorAll(".role-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".role-tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const cfg = HERO_MODES[btn.dataset.mode];
    document.getElementById("heroBackImg").src = cfg.backImg;
    document.getElementById("heroFrontImg").src = cfg.frontImg;
    document.querySelector("#heroBadgeTop small").textContent = cfg.topSmall;
    document.querySelector("#heroBadgeTop strong").textContent = cfg.topStrong;
    document.querySelector("#heroBadgeBottom .rating-stamp").textContent = cfg.botCode;
    document.querySelector("#heroBadgeBottom small").textContent = cfg.botSmall;
    document.querySelector("#heroBadgeBottom strong").textContent = cfg.botStrong;
  });
});

// 2. Interactive Brand Color Swatch Copy
const copyFeedback = document.getElementById("copyFeedback");
document.querySelectorAll(".swatch-card").forEach((card) => {
  card.addEventListener("click", () => {
    const hex = card.dataset.hex;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    copyFeedback.textContent = `Tersalin: ${hex}`;
    setTimeout(() => {
      copyFeedback.textContent = "Siap disalin";
    }, 1800);
  });
});

// 3. 8-Step Interactive Scenario Walkthrough
const SCENARIO_STEPS = [
  {
    code: "LAYAR 2.1 • HOME PETA KULINER",
    title: "Beranda Peta Kuliner & Kategori Cepat",
    img: "assets/screens/2.1_Home_Peta_Kuliner_1.png",
    desc: "Menampilkan peta interaktif wilayah Kota Madiun dengan pin lokasi warung UMKM terdekat, bilah pencarian utama di bagian atas, chip kategori cepat (Soto & Bakso, Kopi, Jajanan, Terdekat), serta kartu rekomendasi sekitar.",
    action: "Mengetuk bilah pencarian (“Cari soto, rawon, kopi UMKM...”) atau memilih chip kategori cepat di bawah kolom pencarian.",
    reason: "Menerapkan ide Quick Wins #10 & #11 agar pengguna langsung dapat memfilter jenis kuliner sejak detik pertama membuka aplikasi tanpa masuk ke menu berlapis."
  },
  {
    code: "LAYAR 2.2 • SEARCH BAR AKTIF",
    title: "Pencarian Real-Time & Saran Warung Cocok",
    img: "assets/screens/Search_bar.png",
    desc: "Menampilkan input kata kunci aktif dengan tombol hapus cepat (✕), riwayat pencarian terakhir, bar filter cepat (Buka Sekarang, Rating 4.5+, < 1 km), serta daftar saran warung yang langsung memuat status BUKA, jarak, rating, dan harga.",
    action: "Mengetik kata kunci pencarian atau menekan ikon filter lanjutan di sisi kanan kolom pencarian.",
    reason: "Memangkas waktu pencarian dengan menampilkan informasi krusial (harga, rating, status BUKA) langsung pada hasil pratinjau."
  },
  {
    code: "LAYAR 2.7 • FILTER LANJUTAN SHEET",
    title: "Bottom Sheet Penyaringan Kriteria Lengkap",
    img: "assets/screens/2.7_Filter_Lanjutan_Sheet_1.png",
    desc: "Panel geser bawah yang memungkinkan pengguna menyaring warung UMKM berdasarkan Kategori Kuliner, Rentang Harga (< Rp 15rb, Rp 15rb–30rb), Jarak (< 1 km), serta atribut verifikasi (Halal Lokal, QRIS UMKM).",
    action: "Memilih kriteria filter dan menekan tombol hijau “TERAPKAN FILTER”.",
    reason: "Menjawab temuan sensitivitas harga mahasiswa dan kebutuhan pembayaran non-tunai (QRIS) dengan umpan balik jumlah warung cocok secara langsung pada tombol aksi."
  },
  {
    code: "LAYAR 2.3 • HASIL PENCARIAN LIST",
    title: "Daftar Hasil Pencarian & Tab Pengurutan",
    img: "assets/screens/Hasil_Pencarian.png",
    desc: "Menampilkan daftar terstruktur warung UMKM yang lolos filter lengkap dengan tab pengurutan (Terdekat, Rating Tertinggi, Harga Hemat), tombol “PETA” di kanan atas, serta pembedaan visual kontras antara lencana hijau BUKA dan merah terakota TUTUP.",
    action: "Memilih kartu warung pilihan untuk membuka informasi lengkap warung.",
    reason: "Kontras warna semantik antara status BUKA (hijau pandan) dan TUTUP (merah terakota) mencegah pengguna mendatangi warung yang sedang tutup."
  },
  {
    code: "LAYAR 2.9 • PETA FULL-SCREEN & PIN",
    title: "Eksplorasi Spasial Pin Lokasi UMKM",
    img: "assets/screens/2.9_Peta_Full_Screen_Pin_1.png",
    desc: "Mode peta layar penuh dengan penanda pin berkode warna status (Buka, Favorit, Rating 4.8+, Tutup/Pedas) disertai kartu pratinjau warung di bagian bawah layar.",
    action: "Mengetuk pin warung di peta untuk melihat ringkasan dan memulai navigasi rute.",
    reason: "Memudahkan pengguna yang lebih nyaman memilih warung berdasarkan kedekatan posisi geografis secara visual."
  },
  {
    code: "LAYAR 2.4 • DETAIL WARUNG UMKM",
    title: "Verifikasi Status Operasional, Menu & Rute",
    img: "assets/screens/Detail_Warung.png",
    desc: "Menampilkan status BUKA, lencana HALAL LOKAL & QRIS UMKM, skor rating, jarak, jam operasional, alamat lengkap, daftar Menu Andalan beserta harga, serta tombol ganda BUKA PETA dan MULAI RUTE.",
    action: "Memeriksa kesesuaian jam buka dan harga menu, lalu menekan tombol “MULAI RUTE”.",
    reason: "Menjawab langsung Main Problem tahap Define dengan menyatukan seluruh kebutuhan verifikasi pra-kunjungan dalam satu layar."
  },
  {
    code: "LAYAR 2.6 • NAVIGASI RUTE PETA",
    title: "Panduan Rute Langkah demi Langkah",
    img: "assets/screens/2.6_Navigasi_Rute_Peta_1.png",
    desc: "Menampilkan jalur rute visual di peta, kartu instruksi arah di bagian atas, estimasi waktu tempuh, serta tombol konfirmasi “SAYA SUDAH TIBA”.",
    action: "Mengikuti panduan rute hingga tiba di lokasi warung dan menekan “SAYA SUDAH TIBA”.",
    reason: "Menerapkan ide Quick Wins #9 sehingga pengguna tidak perlu berpindah ke aplikasi peta lain untuk menemukan warung UMKM di jalan lingkungan."
  },
  {
    code: "LAYAR 2.5 & 2.10 • ULASAN & RATING PEMBELI",
    title: "Ulasan Terverifikasi & Form Tulis Ulasan",
    img: "assets/screens/2.5_Ulasan_Rating_Pembeli_1.png",
    desc: "Menampilkan skor rata-rata ulasan terverifikasi, daftar testimoni pengunjung lengkap dengan menu yang dipesan, serta akses menulis ulasan baru.",
    action: "Membaca pengalaman pengunjung sebelumnya atau menulis ulasan baru setelah berkunjung.",
    reason: "Menerapkan ide prioritas tertinggi (#14) untuk membangun kepercayaan calon pembeli dan memberikan masukan bagi pemilik warung UMKM."
  }
];

let currentStep = 0;
const scenarioImg = document.getElementById("scenarioImg");
const scenarioCode = document.getElementById("scenarioCode");
const scenarioTitle = document.getElementById("scenarioTitle");
const scenarioDesc = document.getElementById("scenarioDesc");
const scenarioAction = document.getElementById("scenarioAction");
const scenarioReason = document.getElementById("scenarioReason");
const stepCounter = document.getElementById("stepCounter");
const stepPills = document.querySelectorAll(".ws-tab");

function renderScenario(index) {
  currentStep = (index + SCENARIO_STEPS.length) % SCENARIO_STEPS.length;
  const item = SCENARIO_STEPS[currentStep];
  scenarioImg.src = item.img;
  scenarioImg.alt = item.title;
  scenarioCode.textContent = item.code;
  scenarioTitle.textContent = item.title;
  scenarioDesc.textContent = item.desc;
  scenarioAction.textContent = item.action;
  scenarioReason.textContent = item.reason;
  stepCounter.textContent = `${String(currentStep + 1).padStart(2, "0")} / 08`;

  stepPills.forEach((btn, idx) => {
    btn.classList.toggle("active", idx === currentStep);
  });
}

stepPills.forEach((btn) => {
  btn.addEventListener("click", () => renderScenario(Number(btn.dataset.step)));
});
document.getElementById("prevStepBtn").addEventListener("click", () => renderScenario(currentStep - 1));
document.getElementById("nextStepBtn").addEventListener("click", () => renderScenario(currentStep + 1));

// 4. All 49 Screens Filterable + Searchable Gallery
const ALL_49_SCREENS = [
  // 01 Autentikasi (14)
  { mod: "auth", modLabel: "01 Autentikasi", title: "Start Screen v1", file: "Start.png" },
  { mod: "auth", modLabel: "01 Autentikasi", title: "Start Screen v2", file: "Start_2.0.png" },
  { mod: "auth", modLabel: "01 Autentikasi", title: "Login Akun", file: "Login.png" },
  { mod: "auth", modLabel: "01 Autentikasi", title: "OTP Login", file: "OTP_Login.png" },
  { mod: "auth", modLabel: "01 Autentikasi", title: "Pilih Peran Daftar", file: "Daftar.png" },
  { mod: "auth", modLabel: "01 Autentikasi", title: "Daftar Mitra UMKM", file: "Daftar_Mitra.png" },
  { mod: "auth", modLabel: "01 Autentikasi", title: "Form Daftar Pembeli", file: "Form_Daftar.png" },
  { mod: "auth", modLabel: "01 Autentikasi", title: "Form Daftar Mitra", file: "Form_Daftar-1.png" },
  { mod: "auth", modLabel: "01 Autentikasi", title: "OTP Pendaftaran", file: "OTP_Daftar.png" },
  { mod: "auth", modLabel: "01 Autentikasi", title: "Setup Lokasi GPS", file: "Setup_lokasi.png" },
  { mod: "auth", modLabel: "01 Autentikasi", title: "Registrasi Berhasil 1", file: "Register_berhasil.png" },
  { mod: "auth", modLabel: "01 Autentikasi", title: "Registrasi Berhasil 2", file: "Register_berhasil-1.png" },
  { mod: "auth", modLabel: "01 Autentikasi", title: "Login & Register Sukses", file: "Login_dan_Register_berhasil.png" },
  { mod: "auth", modLabel: "01 Autentikasi", title: "Reset Password", file: "1.9_Reset_Password_1.png" },
  // 02 Search & Peta (16)
  { mod: "search", modLabel: "02 Search & Peta", title: "2.1 Home Peta Kuliner 1", file: "2.1_Home_Peta_Kuliner_1.png" },
  { mod: "search", modLabel: "02 Search & Peta", title: "2.1 Home Peta Kuliner 2", file: "2.1_Home_Peta_Kuliner_2.png" },
  { mod: "search", modLabel: "02 Search & Peta", title: "2.2 Search Bar Aktif 1", file: "Search_bar.png" },
  { mod: "search", modLabel: "02 Search & Peta", title: "2.2 Search Bar Aktif 2", file: "Search_bar-1.png" },
  { mod: "search", modLabel: "02 Search & Peta", title: "2.3 Hasil Pencarian 1", file: "Hasil_Pencarian.png" },
  { mod: "search", modLabel: "02 Search & Peta", title: "2.3 Hasil Pencarian 2", file: "Hasil_Pencarian-1.png" },
  { mod: "search", modLabel: "02 Search & Peta", title: "2.4 Detail Warung 1", file: "Detail_Warung.png" },
  { mod: "search", modLabel: "02 Search & Peta", title: "2.4 Detail Warung 2", file: "Detail_Warung-1.png" },
  { mod: "search", modLabel: "02 Search & Peta", title: "2.5 Ulasan Pembeli 1", file: "2.5_Ulasan_Rating_Pembeli_1.png" },
  { mod: "search", modLabel: "02 Search & Peta", title: "2.5 Ulasan Pembeli 2", file: "2.5_Ulasan_Rating_Pembeli_2.png" },
  { mod: "search", modLabel: "02 Search & Peta", title: "2.6 Navigasi Rute 1", file: "2.6_Navigasi_Rute_Peta_1.png" },
  { mod: "search", modLabel: "02 Search & Peta", title: "2.6 Navigasi Rute 2", file: "2.6_Navigasi_Rute_Peta_2.png" },
  { mod: "search", modLabel: "02 Search & Peta", title: "2.7 Filter Lanjutan 1", file: "2.7_Filter_Lanjutan_Sheet_1.png" },
  { mod: "search", modLabel: "02 Search & Peta", title: "2.7 Filter Lanjutan 2", file: "2.7_Filter_Lanjutan_Sheet_2.png" },
  { mod: "search", modLabel: "02 Search & Peta", title: "2.9 Peta Full Pin 1", file: "2.9_Peta_Full_Screen_Pin_1.png" },
  { mod: "search", modLabel: "02 Search & Peta", title: "2.10 Form Tulis Ulasan", file: "2.10_Form_Tulis_Ulasan_1.png" },
  // 03 History & Favorit (3)
  { mod: "history", modLabel: "03 History & Favorit", title: "3.1 Riwayat Kunjungan", file: "Riwayat.png" },
  { mod: "history", modLabel: "03 History & Favorit", title: "3.2 Warung Favorit", file: "Favorit.png" },
  { mod: "history", modLabel: "03 History & Favorit", title: "3.3 Detail Riwayat", file: "3.3_Detail_Riwayat_Kunjungan_1.png" },
  // 04 Account (7)
  { mod: "account", modLabel: "04 Account", title: "4.1 Profil Utama 1", file: "4.1_Account_Profil_Utama_1.png" },
  { mod: "account", modLabel: "04 Account", title: "4.1 Profil Utama 2", file: "4.1_Account_Profil_Utama_2.png" },
  { mod: "account", modLabel: "04 Account", title: "4.2 Edit Profil", file: "4.2_Edit_Profil_Preferensi_1.png" },
  { mod: "account", modLabel: "04 Account", title: "4.3 Lokasi & Notifikasi", file: "4.3_Pengaturan_Lokasi_Notifikasi_1.png" },
  { mod: "account", modLabel: "04 Account", title: "4.4 Pusat Bantuan Mitra", file: "4.4_Pusat_Bantuan_Mitra_1.png" },
  { mod: "account", modLabel: "04 Account", title: "4.5 Ubah Password", file: "4.5_Keamanan_Ubah_Password_1.png" },
  { mod: "account", modLabel: "04 Account", title: "1.12 Password Baru", file: "1.12_Buat_Password_Baru_1.png" },
  // 05 Penjual UMKM (9)
  { mod: "seller", modLabel: "05 Mitra Penjual", title: "5.1 Dashboard Penjual 1", file: "5.1_Dashboard_Penjual_UMKM_1.png" },
  { mod: "seller", modLabel: "05 Mitra Penjual", title: "5.1 Dashboard Penjual 2", file: "5.1_Dashboard_Penjual_UMKM_2.png" },
  { mod: "seller", modLabel: "05 Mitra Penjual", title: "5.2 Form Data Warung", file: "5.2_Form_Data_Warung_UMKM_1.png" },
  { mod: "seller", modLabel: "05 Mitra Penjual", title: "5.3 Kelola Menu & Harga", file: "5.3_Kelola_Menu_Harga_1.png" },
  { mod: "seller", modLabel: "05 Mitra Penjual", title: "5.4 Pin Lokasi Verifikasi", file: "5.4_Pin_Lokasi_Verifikasi_1.png" },
  { mod: "seller", modLabel: "05 Mitra Penjual", title: "5.5 Ulasan & Balasan", file: "5.5_Ulasan_Masuk_Balasan_1.png" },
  { mod: "seller", modLabel: "05 Mitra Penjual", title: "5.6 Form Tambah Menu", file: "5.6_Form_Tambah_Menu_1.png" },
  { mod: "seller", modLabel: "05 Mitra Penjual", title: "5.8 Simpan Warung Sukses", file: "5.8_Simpan_Warung_Sukses_Modal_1.png" },
  { mod: "seller", modLabel: "05 Mitra Penjual", title: "2.9 Peta Pin Variant 2", file: "2.9_Peta_Full_Screen_Pin_2.png" }
];

let activeMod = "all";
let searchQuery = "";
let currentFilteredList = ALL_49_SCREENS;
let lbGalleryIndex = -1;

const screensGrid = document.getElementById("screensGrid");
const galleryTabs = document.querySelectorAll(".gs-tab");
const screenSearchInput = document.getElementById("screenSearchInput");

function renderGallery() {
  currentFilteredList = ALL_49_SCREENS.filter((s) => {
    const modOk = activeMod === "all" || s.mod === activeMod;
    const q = searchQuery.trim().toLowerCase();
    const searchOk = !q || s.title.toLowerCase().includes(q) || s.modLabel.toLowerCase().includes(q);
    return modOk && searchOk;
  });

  if (currentFilteredList.length === 0) {
    screensGrid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; padding: 24px;">Tidak ada layar yang cocok dengan kata kunci tersebut.</p>`;
    return;
  }

  screensGrid.innerHTML = currentFilteredList.map((s, idx) => `
    <div class="screen-tile" data-gidx="${idx}">
      <img src="assets/screens/${s.file}" alt="${s.title}" loading="lazy" />
      <div class="st-meta">
        <span class="st-mod">${s.modLabel}</span>
        <span class="st-title">${s.title}</span>
      </div>
    </div>
  `).join("");

  screensGrid.querySelectorAll(".screen-tile").forEach((card) => {
    card.addEventListener("click", () => {
      openGalleryLightbox(Number(card.dataset.gidx));
    });
  });
}

galleryTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    galleryTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    activeMod = tab.dataset.mod;
    renderGallery();
  });
});

screenSearchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderGallery();
});

renderGallery();

// 5. Interactive Before / After Comparison Slider
const baSliderBox = document.getElementById("baSliderBox");
const baOverlay = document.getElementById("baOverlay");
const baDivider = document.getElementById("baDivider");
const baPresetBtns = document.querySelectorAll(".comp-btn");
let isDraggingBa = false;

function setBaPosition(pct) {
  const clamped = Math.max(0, Math.min(100, pct));
  baOverlay.style.width = `${clamped}%`;
  baDivider.style.left = `${clamped}%`;
}

function updateBaFromClientX(clientX) {
  const rect = baSliderBox.getBoundingClientRect();
  const pct = ((clientX - rect.left) / rect.width) * 100;
  setBaPosition(pct);
}

baSliderBox.addEventListener("mousedown", (e) => {
  isDraggingBa = true;
  updateBaFromClientX(e.clientX);
});
window.addEventListener("mousemove", (e) => {
  if (isDraggingBa) updateBaFromClientX(e.clientX);
});
window.addEventListener("mouseup", () => { isDraggingBa = false; });

baSliderBox.addEventListener("touchstart", (e) => {
  isDraggingBa = true;
  updateBaFromClientX(e.touches[0].clientX);
}, { passive: true });
window.addEventListener("touchmove", (e) => {
  if (isDraggingBa) updateBaFromClientX(e.touches[0].clientX);
}, { passive: true });
window.addEventListener("touchend", () => { isDraggingBa = false; });

baPresetBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    baPresetBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    setBaPosition(Number(btn.dataset.pos));
  });
});

// 6. Reading Progress & Active Chapter Highlight
const scrollProgress = document.getElementById("scrollProgress");
const scrollHud = document.getElementById("scrollHud");
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-item");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;
  scrollProgress.style.width = `${pct}%`;
  scrollHud.textContent = `${String(pct).padStart(2, "0")}%`;

  let currentId = "";
  sections.forEach((sec) => {
    if (scrollTop >= sec.offsetTop - 160) {
      currentId = sec.id;
    }
  });

  navItems.forEach((link) => {
    link.classList.toggle("active", link.dataset.section === currentId);
  });
});

// 7. Mobile Drawer
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileDrawer = document.getElementById("mobileDrawer");

mobileMenuBtn.addEventListener("click", () => mobileDrawer.classList.toggle("open"));
document.querySelectorAll(".sheet-link").forEach((link) => {
  link.addEventListener("click", () => mobileDrawer.classList.remove("open"));
});

// 8. Lightbox Modal with Gallery Navigation
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const lbPrev = document.getElementById("lbPrev");
const lbNext = document.getElementById("lbNext");

function openSingleLightbox(src, caption) {
  lbGalleryIndex = -1;
  lbPrev.style.display = "none";
  lbNext.style.display = "none";
  lightboxImg.src = src;
  lightboxCaption.textContent = caption || "";
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function openGalleryLightbox(idx) {
  lbGalleryIndex = (idx + currentFilteredList.length) % currentFilteredList.length;
  const item = currentFilteredList[lbGalleryIndex];
  lbPrev.style.display = "flex";
  lbNext.style.display = "flex";
  lightboxImg.src = `assets/screens/${item.file}`;
  lightboxCaption.textContent = `${item.modLabel} — ${item.title} (${lbGalleryIndex + 1} dari ${currentFilteredList.length})`;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-zoom]").forEach((el) => {
  el.addEventListener("click", () => {
    openSingleLightbox(el.dataset.zoom, el.dataset.caption);
  });
});

lbPrev.addEventListener("click", () => {
  if (lbGalleryIndex >= 0) openGalleryLightbox(lbGalleryIndex - 1);
});
lbNext.addEventListener("click", () => {
  if (lbGalleryIndex >= 0) openGalleryLightbox(lbGalleryIndex + 1);
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft" && lbGalleryIndex >= 0) openGalleryLightbox(lbGalleryIndex - 1);
  if (e.key === "ArrowRight" && lbGalleryIndex >= 0) openGalleryLightbox(lbGalleryIndex + 1);
});
