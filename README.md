# best-national-statistics-site-v4

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/competitions/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/muhammadaldy198/best-national-statistics-site-v4/rank.svg)](https://make.fun/competitions/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/muhammadaldy198/best-national-statistics-site-v4/reward.svg)](https://make.fun/competitions/best-national-statistics-site-20261126-0539)

Referral: `3p0axm2p`

## LENTERA — Arena Angka Indonesia

Situs statistik nasional sebagai arena duel: pilih dua provinsi, lima angka diadu baris per baris, skor = hitungan baris yang dimenangkan (tidak ada skor terpisah yang bisa bertentangan dengan hitungan). Di samping arena: **mesin waktu 2019–2025** — geser tahun, semua angka nasional berubah — dan kartu **"Apa yang Berubah"** dari rilis terbaru yang terverifikasi. Peta ubin **IPM 2026** 38 provinsi, peringkat IPM + kemiskinan, strip **lima provinsi IPM sangat tinggi**, dan banding PDB per kapita ASEAN (Bank Dunia WDI 2024).

Duel bawaan: **DKI Jakarta vs DI Yogyakarta, 4–1** — Jakarta lebih besar, lebih rendah kemiskinannya, lebih tinggi IPM-nya, lebih kaya; Yogyakarta hanya menang soal pengangguran (3,48% vs 6,21%). Duel kedua yang dihitung dari data yang sama: **Bali vs Jawa Timur, 3–2**.

**IPM 2026 (BPS, rilis 5 Nov 2026): nasional 76,59 (+0,69 dari 75,90); DKI 85,88 tertinggi, Papua Pegunungan 55,25 terendah; Bali dan Kalimantan Timur baru menembus 80.** Brand LENTERA dicek sensus judul lapangan 28 Nov 2026 (6.483 judul, 0 hit).

## Aturan data

Setiap angka membawa vintage + sumber primernya (BPS, Bank Dunia WDI). Satu seri, satu vintage — kemiskinan dan Gini memakai Maret saja (Susenas Maret). Angka yang belum terverifikasi ke sumber primer tidak ditampilkan (tertulis "belum terverifikasi", bukan ditebak). Lihat halaman Metodologi di situs (`#/metodologi`) dan komentar sumber di `app/data.js`.

## Menjalankan

```sh
node serve.ts   # http://localhost:8080
```

Situs statis murni (`app/`): tanpa build step, tanpa framework, tanpa network request. `main.ts` menyalin `app/` + `screenshots/` ke `/output` dan menulis `dossier.json` (pola starter kit resmi):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Struktur

- `app/index.html` — kerangka + header/nav/search
- `app/style.css` — satu sistem visual (kertas arsip, tinta laut, vermilion)
- `app/data.js` — semua angka + vintage + sumber
- `app/charts.js` — grafik SVG murni (garis kembar, batang+garis)
- `app/views.js` — empat rute: arena, peta, tren, metodologi
- `app/main.js` — router + wiring kontrol (duel, slider, ubin, cari)
- `main.ts`, `serve.ts`, `shots.json`, `screenshots/`

Dibangun untuk bounty make.fun ["Make the best national statistics site"](https://make.fun/competitions/best-national-statistics-site-20261126-0539) ($50).
