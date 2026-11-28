// LENTERA — data. Setiap angka membawa vintage + sumbernya di tempat ia tampil.
// Sumber primer: BPS (BRS Profil Kemiskinan Mar 2025 No. 63; BRS Gini No. 64/07/Th. XXVIII;
// BRS IPM 2026, 5 Nov 2026 — IPM nasional 76,59; Publikasi IPM 2025/2026;
// Proyeksi Penduduk 2024; Sakernas Agu 2024/2025; PDB 5 Feb 2026),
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

// IPM 2026 — ringkasan rilis BPS 5 Nov 2026 (BRS IPM 2026).
// Nasional 76,59 (+0,69 dari 75,90). Kategori BPS: 5 sangat tinggi (IPM >= 80),
// 30 tinggi (70–79,99), 2 sedang (60–69,99), 1 rendah (< 60). Bali & Kaltim baru
// menembus 80 pada rilis ini; NTT & Papua Selatan naik sedang -> tinggi.
// Seluruh 38 provinsi naik vs 2025 (terbesar DIY +0,95; terkecil Papua Tengah +0,31).
export const IPM26_META = {
  national: 76.59, prev: 75.90, delta: 0.69,
  veryHigh: 5, high: 30, medium: 2, low: 1,
  released: "5 Nov 2026",
};

// 38 provinsi. ipm26 = IPM 2026 BPS (lengkap, 38/38 — BRS 5 Nov 2026; tabel 38
// provinsi diverifikasi silang 2 sumber sekunder dari rilis BPS yang sama + cek delta
// vs 2025: semua naik, DIY +0,95 terbesar, Papua Tengah +0,31 terkecil).
// ipm25 = IPM 2025 BPS (disimpan hanya untuk delta "naik +x,xx vs 2025" di detail ubin).
// poor25 = kemiskinan Mar 2025 BPS (hanya 22 yang terverifikasi ke BRS No. 63;
// sisanya null dan tidak ditampilkan sebagai angka).
// pop24 = penduduk 2024, proyeksi BPS (9 yang terverifikasi; sisanya null).
export const PROVINCES = [
  { name: "Aceh", short: "Aceh", region: "Sumatera", ipm26: 76.87, ipm25: 76.23, poor25: 12.33, pop24: null },
  { name: "Sumatera Utara", short: "Sumut", region: "Sumatera", ipm26: 77.05, ipm25: 76.47, poor25: null, pop24: 15.6 },
  { name: "Sumatera Barat", short: "Sumbar", region: "Sumatera", ipm26: 77.97, ipm25: 77.27, poor25: 5.35, pop24: null },
  { name: "Riau", short: "Riau", region: "Sumatera", ipm26: 76.91, ipm25: 76.31, poor25: null, pop24: null },
  { name: "Jambi", short: "Jambi", region: "Sumatera", ipm26: 75.87, ipm25: 75.13, poor25: null, pop24: null },
  { name: "Sumatera Selatan", short: "Sumsel", region: "Sumatera", ipm26: 75.28, ipm25: 74.76, poor25: null, pop24: null },
  { name: "Bengkulu", short: "Bengkulu", region: "Sumatera", ipm26: 76.41, ipm25: 75.68, poor25: null, pop24: null },
  { name: "Lampung", short: "Lampung", region: "Sumatera", ipm26: 74.74, ipm25: 73.98, poor25: null, pop24: null },
  { name: "Kep. Bangka Belitung", short: "Babel", region: "Sumatera", ipm26: 76.00, ipm25: 75.26, poor25: 5.00, pop24: null },
  { name: "Kepulauan Riau", short: "Kepri", region: "Sumatera", ipm26: 81.12, ipm25: 80.53, poor25: 4.44, pop24: null },
  { name: "DKI Jakarta", short: "DKI Jakarta", region: "Jawa", ipm26: 85.88, ipm25: 85.05, poor25: 4.28, pop24: 10.7 },
  { name: "Jawa Barat", short: "Jabar", region: "Jawa", ipm26: 76.62, ipm25: 75.90, poor25: null, pop24: 50.3 },
  { name: "Jawa Tengah", short: "Jateng", region: "Jawa", ipm26: 75.31, ipm25: 74.77, poor25: null, pop24: 37.9 },
  { name: "DI Yogyakarta", short: "DIY", region: "Jawa", ipm26: 83.43, ipm25: 82.48, poor25: 10.23, pop24: 3.8 },
  { name: "Jawa Timur", short: "Jatim", region: "Jawa", ipm26: 76.84, ipm25: 76.13, poor25: 9.50, pop24: 41.8 },
  { name: "Banten", short: "Banten", region: "Jawa", ipm26: 77.95, ipm25: 77.25, poor25: 5.63, pop24: 12.4 },
  { name: "Bali", short: "Bali", region: "Bali & Nusa Tenggara", ipm26: 80.03, ipm25: 79.37, poor25: 3.72, pop24: 4.4 },
  { name: "Nusa Tenggara Barat", short: "NTB", region: "Bali & Nusa Tenggara", ipm26: 74.73, ipm25: 73.97, poor25: null, pop24: null },
  { name: "Nusa Tenggara Timur", short: "NTT", region: "Bali & Nusa Tenggara", ipm26: 70.54, ipm25: 69.89, poor25: 18.60, pop24: null },
  { name: "Kalimantan Barat", short: "Kalbar", region: "Kalimantan", ipm26: 72.95, ipm25: 72.09, poor25: null, pop24: null },
  { name: "Kalimantan Tengah", short: "Kalteng", region: "Kalimantan", ipm26: 75.45, ipm25: 74.86, poor25: 5.19, pop24: null },
  { name: "Kalimantan Selatan", short: "Kalsel", region: "Kalimantan", ipm26: 76.79, ipm25: 76.10, poor25: 3.84, pop24: null },
  { name: "Kalimantan Timur", short: "Kaltim", region: "Kalimantan", ipm26: 80.09, ipm25: 79.39, poor25: 5.17, pop24: null },
  { name: "Kalimantan Utara", short: "Kaltara", region: "Kalimantan", ipm26: 74.81, ipm25: 74.04, poor25: 5.54, pop24: null },
  { name: "Sulawesi Utara", short: "Sulut", region: "Sulawesi", ipm26: 76.99, ipm25: 76.32, poor25: null, pop24: null },
  { name: "Sulawesi Tengah", short: "Sulteng", region: "Sulawesi", ipm26: 73.69, ipm25: 72.82, poor25: null, pop24: null },
  { name: "Sulawesi Selatan", short: "Sulsel", region: "Sulawesi", ipm26: 76.66, ipm25: 75.92, poor25: null, pop24: 9.5 },
  { name: "Sulawesi Tenggara", short: "Sultra", region: "Sulawesi", ipm26: 75.19, ipm25: 74.25, poor25: null, pop24: null },
  { name: "Gorontalo", short: "Gorontalo", region: "Sulawesi", ipm26: 73.47, ipm25: 72.62, poor25: 13.24, pop24: null },
  { name: "Sulawesi Barat", short: "Sulbar", region: "Sulawesi", ipm26: 71.96, ipm25: 71.16, poor25: null, pop24: null },
  { name: "Maluku", short: "Maluku", region: "Maluku", ipm26: 74.91, ipm25: 74.09, poor25: 15.38, pop24: null },
  { name: "Maluku Utara", short: "Malut", region: "Maluku", ipm26: 73.21, ipm25: 72.52, poor25: null, pop24: null },
  { name: "Papua Barat", short: "Papua Barat", region: "Papua", ipm26: 69.30, ipm25: 68.48, poor25: 20.66, pop24: null },
  { name: "Papua Barat Daya", short: "Papua Barat Daya", region: "Papua", ipm26: 71.28, ipm25: 70.55, poor25: 17.95, pop24: null },
  { name: "Papua Selatan", short: "Papua Selatan", region: "Papua", ipm26: 70.11, ipm25: 69.54, poor25: 19.71, pop24: null },
  { name: "Papua", short: "Papua", region: "Papua", ipm26: 75.27, ipm25: 74.69, poor25: 19.16, pop24: null },
  { name: "Papua Tengah", short: "Papua Tengah", region: "Papua", ipm26: 60.95, ipm25: 60.64, poor25: 28.90, pop24: null },
  { name: "Papua Pegunungan", short: "Papua Pegunungan", region: "Papua", ipm26: 55.25, ipm25: 54.91, poor25: 30.03, pop24: null },
];

// Duel: 4 provinsi dengan 5 indikator lengkap dan terverifikasi. Setiap baris membawa
// vintage-nya sendiri. Aturan menang: penduduk/IPM/PDRB = lebih besar menang;
// kemiskinan/TPT = lebih kecil menang. Skor = jumlah baris yang dimenangkan —
// pemenang hitungan SELALU sama dengan pemenang skor (tidak ada skor terpisah).
// Dihitung ulang dengan IPM 2026: ke-6 pasangan tetap 3–2 atau 4–1, tidak ada seri
// (DKI–DIY 4–1, DKI–Bali 3–2, DKI–Jatim 3–2, DIY–Bali 1–4, DIY–Jatim 2–3, Bali–Jatim 3–2).
export const DUEL_PROVINCES = ["DKI Jakarta", "DI Yogyakarta", "Bali", "Jawa Timur"];
export const DUEL = {
  "DKI Jakarta":    { pop: 10.7, poor: 4.28, ipm: 85.88, pdrb: 367.7, tpt: 6.21 },
  "DI Yogyakarta":  { pop: 3.8,  poor: 10.23, ipm: 83.43, pdrb: 55.0,  tpt: 3.48 },
  "Bali":           { pop: 4.4,  poor: 3.72, ipm: 80.03, pdrb: 72.7,  tpt: 1.79 },
  "Jawa Timur":     { pop: 41.8, poor: 9.50, ipm: 76.84, pdrb: 80.9,  tpt: 4.19 },
};
export const DUEL_ROWS = [
  { key: "pop",  label: "Penduduk",        unit: "jt jiwa",    vintage: "2024 · BPS proyeksi",      higherWins: true,  fmt: (v) => v.toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) },
  { key: "poor", label: "Penduduk miskin", unit: "%",          vintage: "Mar 2025 · BPS Susenas",   higherWins: false, fmt: (v) => v.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) },
  { key: "ipm",  label: "IPM",              unit: "",           vintage: "2026 · BPS",               higherWins: true,  fmt: (v) => v.toLocaleString("id-ID", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) },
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
  { title: "IPM · 2026", delta: "76,59 · naik 0,69 poin", note: "Bali & Kaltim baru ≥ 80 · BPS" },
  { title: "TPT · Agu 2025", delta: "4,85% · turun 0,06 poin", note: "Bali terendah 1,49% · BPS" },
  { title: "PDB · 2025", delta: "+5,11% · naik dari 5,03%", note: "Rilis BPS 5 Feb 2026" },
];

export const NATIONAL = {
  pop2025: "285,7 jt",
  popSource: "2025 · Bank Dunia",
  gdp2025: "US$1,40 triliun",
  checked: "28 November 2026",
};
