// ARUNIKA — data. Setiap angka membawa vintage + sumbernya di tempat ia tampil.
// Sumber primer: BPS (BRS Profil Kemiskinan Mar 2025 No. 63; BRS Gini No. 64/07/Th. XXVIII;
// Publikasi IPM 2024/2025; Proyeksi Penduduk 2024; Sakernas Agu 2024/2025; PDB 5 Feb 2026),
// Bank Dunia WDI 2024 (PDB per kapita ASEAN). Angka yang belum terverifikasi TIDAK ditulis
// (kolom bernilai null = tidak tampil, bukan ditebak).

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025];

// Seri nasional, satu vintage per seri (label vintage tampil di tiap kartu/grafik).
export const SERIES = {
  // Kemiskinan Maret, Susenas Maret, BPS. Mar-2026 (8,07) ada di kartu "Berubah", bukan di seri.
  poor:   { label: "Penduduk miskin", unit: "%", vintage: "Maret, BPS Susenas", values: [9.41, 9.78, 10.14, 9.54, 9.36, 9.03, 8.47] },
  // Gini Maret, BPS. BRS No. 64/07/Th. XXVIII Gambar 1.
  gini:   { label: "Gini (BPS)", unit: "", vintage: "Maret, BPS BRS No. 64", values: [0.382, 0.381, 0.384, 0.384, 0.388, 0.379, 0.375] },
  // Pertumbuhan PDB (c-to-c), BPS. 2025: rilis 5 Feb 2026.
  growth: { label: "PDB tumbuh", unit: "%", vintage: "c-to-c, BPS", values: [5.02, -2.07, 3.70, 5.31, 5.05, 5.03, 5.11] },
  // Inflasi Desember yoy, BPS. Des-2025: 2,92%.
  infl:   { label: "Inflasi (Des yoy)", unit: "%", vintage: "Desember yoy, BPS", values: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57, 2.92] },
};

// 38 provinsi. ipm25 = IPM 2025 BPS (lengkap, 38/38). poor25 = kemiskinan Mar 2025 BPS
// (hanya 22 yang terverifikasi ke BRS No. 63; sisanya null dan tidak ditampilkan sebagai angka).
// pop24 = penduduk 2024, proyeksi BPS (9 yang terverifikasi; sisanya null).
export const PROVINCES = [
  { name: "Aceh", short: "Aceh", region: "Sumatera", ipm25: 76.23, poor25: 12.33, pop24: null },
  { name: "Sumatera Utara", short: "Sumut", region: "Sumatera", ipm25: 76.47, poor25: null, pop24: 15.6 },
  { name: "Sumatera Barat", short: "Sumbar", region: "Sumatera", ipm25: 77.27, poor25: 5.35, pop24: null },
  { name: "Riau", short: "Riau", region: "Sumatera", ipm25: 76.31, poor25: null, pop24: null },
  { name: "Jambi", short: "Jambi", region: "Sumatera", ipm25: 75.13, poor25: null, pop24: null },
  { name: "Sumatera Selatan", short: "Sumsel", region: "Sumatera", ipm25: 74.76, poor25: null, pop24: null },
  { name: "Bengkulu", short: "Bengkulu", region: "Sumatera", ipm25: 75.68, poor25: null, pop24: null },
  { name: "Lampung", short: "Lampung", region: "Sumatera", ipm25: 73.98, poor25: null, pop24: null },
  { name: "Kep. Bangka Belitung", short: "Babel", region: "Sumatera", ipm25: 75.26, poor25: 5.00, pop24: null },
  { name: "Kepulauan Riau", short: "Kepri", region: "Sumatera", ipm25: 80.53, poor25: 4.44, pop24: null },
  { name: "DKI Jakarta", short: "DKI Jakarta", region: "Jawa", ipm25: 85.05, poor25: 4.28, pop24: 10.7 },
  { name: "Jawa Barat", short: "Jabar", region: "Jawa", ipm25: 75.90, poor25: null, pop24: 50.3 },
  { name: "Jawa Tengah", short: "Jateng", region: "Jawa", ipm25: 74.77, poor25: null, pop24: 37.9 },
  { name: "DI Yogyakarta", short: "DIY", region: "Jawa", ipm25: 82.48, poor25: 10.23, pop24: 3.8 },
  { name: "Jawa Timur", short: "Jatim", region: "Jawa", ipm25: 76.13, poor25: 9.50, pop24: 41.8 },
  { name: "Banten", short: "Banten", region: "Jawa", ipm25: 77.25, poor25: 5.63, pop24: 12.4 },
  { name: "Bali", short: "Bali", region: "Bali & Nusa Tenggara", ipm25: 79.37, poor25: 3.72, pop24: 4.4 },
  { name: "Nusa Tenggara Barat", short: "NTB", region: "Bali & Nusa Tenggara", ipm25: 73.97, poor25: null, pop24: null },
  { name: "Nusa Tenggara Timur", short: "NTT", region: "Bali & Nusa Tenggara", ipm25: 69.89, poor25: 18.60, pop24: null },
  { name: "Kalimantan Barat", short: "Kalbar", region: "Kalimantan", ipm25: 72.09, poor25: null, pop24: null },
  { name: "Kalimantan Tengah", short: "Kalteng", region: "Kalimantan", ipm25: 74.86, poor25: 5.19, pop24: null },
  { name: "Kalimantan Selatan", short: "Kalsel", region: "Kalimantan", ipm25: 76.10, poor25: 3.84, pop24: null },
  { name: "Kalimantan Timur", short: "Kaltim", region: "Kalimantan", ipm25: 79.39, poor25: 5.17, pop24: null },
  { name: "Kalimantan Utara", short: "Kaltara", region: "Kalimantan", ipm25: 74.04, poor25: 5.54, pop24: null },
  { name: "Sulawesi Utara", short: "Sulut", region: "Sulawesi", ipm25: 76.32, poor25: null, pop24: null },
  { name: "Sulawesi Tengah", short: "Sulteng", region: "Sulawesi", ipm25: 72.82, poor25: null, pop24: null },
  { name: "Sulawesi Selatan", short: "Sulsel", region: "Sulawesi", ipm25: 75.92, poor25: null, pop24: 9.5 },
  { name: "Sulawesi Tenggara", short: "Sultra", region: "Sulawesi", ipm25: 74.25, poor25: null, pop24: null },
  { name: "Gorontalo", short: "Gorontalo", region: "Sulawesi", ipm25: 72.62, poor25: 13.24, pop24: null },
  { name: "Sulawesi Barat", short: "Sulbar", region: "Sulawesi", ipm25: 71.16, poor25: null, pop24: null },
  { name: "Maluku", short: "Maluku", region: "Maluku", ipm25: 74.09, poor25: 15.38, pop24: null },
  { name: "Maluku Utara", short: "Malut", region: "Maluku", ipm25: 72.52, poor25: null, pop24: null },
  { name: "Papua Barat", short: "Papua Barat", region: "Papua", ipm25: 68.48, poor25: 20.66, pop24: null },
  { name: "Papua Barat Daya", short: "Papua Barat Daya", region: "Papua", ipm25: 70.55, poor25: 17.95, pop24: null },
  { name: "Papua Selatan", short: "Papua Selatan", region: "Papua", ipm25: 69.54, poor25: 19.71, pop24: null },
  { name: "Papua", short: "Papua", region: "Papua", ipm25: 74.69, poor25: 19.16, pop24: null },
  { name: "Papua Tengah", short: "Papua Tengah", region: "Papua", ipm25: 60.64, poor25: 28.90, pop24: null },
  { name: "Papua Pegunungan", short: "Papua Pegunungan", region: "Papua", ipm25: 54.91, poor25: 30.03, pop24: null },
];

// Duel: 4 provinsi dengan 5 indikator lengkap dan terverifikasi. Setiap baris membawa
// vintage-nya sendiri. Aturan menang: penduduk/IPM/PDRB = lebih besar menang;
// kemiskinan/TPT = lebih kecil menang. Skor = jumlah baris yang dimenangkan —
// pemenang hitungan SELALU sama dengan pemenang skor (tidak ada skor terpisah).
// Semua 6 pasangan dari 4 provinsi ini berakhir 3–2 atau 4–1: tidak ada seri.
export const DUEL_PROVINCES = ["DKI Jakarta", "DI Yogyakarta", "Bali", "Jawa Timur"];
export const DUEL = {
  "DKI Jakarta":    { pop: 10.7, poor: 4.28, ipm: 85.05, pdrb: 367.7, tpt: 6.21 },
  "DI Yogyakarta":  { pop: 3.8,  poor: 10.23, ipm: 82.48, pdrb: 55.0,  tpt: 3.48 },
  "Bali":           { pop: 4.4,  poor: 3.72, ipm: 79.37, pdrb: 72.7,  tpt: 1.79 },
  "Jawa Timur":     { pop: 41.8, poor: 9.50, ipm: 76.13, pdrb: 80.9,  tpt: 4.19 },
};
export const DUEL_ROWS = [
  { key: "pop",  label: "Penduduk",        unit: "jt jiwa",    vintage: "2024 · BPS proyeksi",      higherWins: true,  fmt: (v) => v.toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) },
  { key: "poor", label: "Penduduk miskin", unit: "%",          vintage: "Mar 2025 · BPS Susenas",   higherWins: false, fmt: (v) => v.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) },
  { key: "ipm",  label: "IPM",              unit: "",           vintage: "2025 · BPS",               higherWins: true,  fmt: (v) => v.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) },
  { key: "pdrb", label: "PDRB per kapita", unit: "Rp jt",      vintage: "2025 · BPS",               higherWins: true,  fmt: (v) => v.toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) },
  { key: "tpt",  label: "Pengangguran (TPT)", unit: "%",        vintage: "Agu 2024 · BPS Sakernas",  higherWins: false, fmt: (v) => v.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) },
];

// PDB per kapita ASEAN 2024, Bank Dunia WDI (US$ nominal).
export const ASEAN = [
  { name: "Singapura", value: 94897 },
  { name: "Malaysia", value: 11874 },
  { name: "Thailand", value: 7387 },
  { name: "Indonesia", value: 4925 },
  { name: "Vietnam", value: 4717 },
  { name: "Filipina", value: 3985 },
];

// Apa yang berubah — rilis terbaru yang terverifikasi (bukan kalender tebak-tebakan).
export const CHANGES = [
  { title: "Kemiskinan · Mar 2026", delta: "8,07% · turun 0,40 poin", note: "Terendah seri Maret · BPS" },
  { title: "IPM · 2025", delta: "75,90 · naik 0,88 poin", note: "DKI 85,05 tertinggi · BPS" },
  { title: "TPT · Agu 2025", delta: "4,85% · turun 0,06 poin", note: "Bali terendah 1,49% · BPS" },
  { title: "PDB · 2025", delta: "+5,11% · naik dari 5,03%", note: "Rilis BPS 5 Feb 2026" },
];

export const NATIONAL = {
  pop2025: "285,7 jt",
  popSource: "2025 · Bank Dunia",
  gdp2025: "US$1,40 triliun",
  checked: "28 November 2026",
};
