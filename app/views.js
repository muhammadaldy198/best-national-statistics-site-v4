// LENTERA — views: satu tugas per rute (arena, peta, tren, metodologi).
import { YEARS, SERIES, PROVINCES, DUEL_PROVINCES, DUEL, DUEL_ROWS, ASEAN, CHANGES, NATIONAL, IPM26_META } from "./data.js";
import { twinLine, barsAndLine } from "./charts.js";

const fmt = (v, d = 2) => v.toLocaleString("id-ID", { minimumFractionDigits: d, maximumFractionDigits: d });
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
export const state = { a: "DKI Jakarta", b: "DI Yogyakarta", year: 2025, tile: null, q: "" };

// ---- ARENA (home) ----
function duelScore(a, b) {
  let sa = 0, sb = 0;
  const wins = DUEL_ROWS.map((row) => {
    const va = DUEL[a][row.key], vb = DUEL[b][row.key];
    const aWins = row.higherWins ? va > vb : va < vb;
    if (aWins) sa++; else sb++;
    return { row, va, vb, aWins };
  });
  return { sa, sb, wins };
}

function verdictText(a, b, sa, sb, wins) {
  const short = { pop: "penduduk", poor: "kemiskinan", ipm: "IPM", pdrb: "PDRB per kapita", tpt: "pengangguran" };
  const aList = wins.filter((w) => w.aWins).map((w) => short[w.row.key]);
  const bList = wins.filter((w) => !w.aWins).map((w) => short[w.row.key]);
  const joinList = (l) => l.length > 1 ? l.slice(0, -1).join(", ") + " dan " + l[l.length - 1] : l[0];
  const winner = sa > sb ? a : b;
  if (sa === 5 || sb === 5) return `<b>${winner} menang 5–0</b> — menyapu semua indikator.`;
  const wList = sa > sb ? aList : bList, lList = sa > sb ? bList : aList;
  return `<b>${winner} menang ${Math.max(sa, sb)}–${Math.min(sa, sb)}</b> — unggul di ${joinList(wList)}; ` +
    `${sa > sb ? b : a} hanya menang ${joinList(lList)}.`;
}

function duelRowsHtml(a, b) {
  const { wins } = duelScore(a, b);
  return wins.map(({ row, va, vb, aWins }) => {
    const max = Math.max(va, vb);
    const pa = Math.max(6, (va / max) * 100), pb = Math.max(6, (vb / max) * 100);
    const star = '<span class="win-star">★</span>';
    return `<div class="duel-row">
      <div class="lab">${row.label}<small>${row.vintage}</small></div>
      <div class="bar"><i class="${aWins ? "w" : ""}" style="width:${pa}%"></i></div>
      <div class="val">${row.fmt(va)} ${aWins ? star : ""}</div>
      <div class="bar right"><i class="${!aWins ? "w" : ""}" style="width:${pb}%"></i></div>
      <div class="val left">${!aWins ? star + " " : ""}${row.fmt(vb)}</div>
    </div>`;
  }).join("");
}

function optionsHtml(selected) {
  return DUEL_PROVINCES.map((p) => `<option value="${esc(p)}" ${p === selected ? "selected" : ""}>${esc(p)}</option>`).join("");
}

function rankOf(name) {
  const sorted = [...PROVINCES].sort((x, y) => y.ipm26 - x.ipm26);
  return sorted.findIndex((p) => p.name === name) + 1;
}

export function renderHome() {
  const { a, b, year } = state;
  const { sa, sb } = duelScore(a, b);
  const yi = YEARS.indexOf(year);
  const tmCell = (key, goodDown) => {
    const s = SERIES[key];
    const v = s.values[yi];
    const prev = yi > 0 ? s.values[yi - 1] : null;
    const d = prev === null ? null : v - prev;
    const good = d === null ? null : (goodDown ? d < 0 : d > 0);
    const dTxt = d === null ? "awal seri" : `${d > 0 ? "+" : ""}${fmt(d, key === "gini" ? 3 : 2)} poin vs ${YEARS[yi - 1]}`;
    return `<div class="tm-cell"><div class="t">${s.label} · ${year}</div><div class="v">${fmt(v, key === "gini" ? 3 : 2)}${s.unit ? " " + s.unit : ""}</div>
      <div class="d"><span class="${good === null ? "" : good ? "good" : "bad"}">${dTxt}</span></div></div>`;
  };
  const aseanMax = Math.max(...ASEAN.map((c) => c.value));
  // Duel kedua — dihitung dari data yang sama, bukan teks mati: Bali vs Jatim.
  const second = duelScore("Bali", "Jawa Timur");
  const secondText = `Duel kedua — ${verdictText("Bali", "Jawa Timur", second.sa, second.sb, second.wins)}`;
  // Lima provinsi IPM 2026 sangat tinggi (>= 80), diurutkan — batang dari data yang sama.
  const top5 = [...PROVINCES].sort((x, y) => y.ipm26 - x.ipm26).slice(0, 5);
  return `
  <section class="hero">
    <p class="kicker">Arena duel · Mesin waktu · 38 provinsi · ASEAN · IPM 2026</p>
    <h1>Jakarta menang 4–1 atas Yogyakarta — <em>tapi penganggurannya hampir dua kali lipat.</em></h1>
    <p>Dua provinsi, lima angka, satu putusan yang bisa dicek baris per baris — plus mesin waktu 2019–2025 dan apa yang berubah bulan ini.</p>
    <span class="src">Penduduk ${NATIONAL.pop2025} (${NATIONAL.popSource}) · PDB 2024 US$1,40 triliun (Bank Dunia) · IPM 2026 ${fmt(IPM26_META.national)} (BPS, ${IPM26_META.released}) · Semua angka di halaman ini membawa sumber + tahunnya.</span>
  </section>
  <div class="home-grid">
    <section class="panel" aria-label="Arena duel provinsi">
      <h2>Arena Duel</h2>
      <p class="sub">Pilih dua provinsi — skor = jumlah baris yang dimenangkan.</p>
      <div class="duel-head">
        <div class="duel-prov"><label for="selA">Provinsi A</label>
          <select id="selA">${optionsHtml(a)}</select>
          <div class="rank">IPM 2026 peringkat ${rankOf(a)} dari 38</div></div>
        <div class="vs"><div class="score"><b>${sa}</b> – ${sb}</div><div class="lbl">SKOR DUEL</div></div>
        <div class="duel-prov"><label for="selB">Provinsi B</label>
          <select id="selB">${optionsHtml(b)}</select>
          <div class="rank">IPM 2026 peringkat ${rankOf(b)} dari 38</div></div>
      </div>
      <div id="duelRows">${duelRowsHtml(a, b)}</div>
      <p class="verdict" id="verdict">${verdictText(a, b, sa, sb, duelScore(a, b).wins)}</p>
      <p class="second-duel">${secondText}</p>
      <p class="src duel-note">★ = pemenang baris. Lebih besar menang: penduduk, IPM, PDRB. Lebih kecil menang: kemiskinan, pengangguran.</p>
    </section>
    <div class="rail">
      <section class="panel" aria-label="Mesin waktu">
        <h2>Mesin Waktu</h2>
        <p class="sub">Geser tahun — semua angka di bawah ikut berubah.</p>
        <div class="tm-slider">
          <input type="range" id="tmSlider" min="2019" max="2025" step="1" value="${year}" aria-label="Pilih tahun">
          <span class="tm-year" id="tmYear">${year}</span>
        </div>
        <div class="tm-grid" id="tmGrid">
          ${tmCell("poor", true)}${tmCell("gini", true)}${tmCell("growth", false)}${tmCell("infl", true)}
        </div>
        <p class="src" style="margin-top:6px">Sumber: BPS Susenas &amp; BRS No. 64 (Maret) · PDB &amp; inflasi BPS.</p>
      </section>
      <section class="panel" aria-label="Apa yang berubah">
        <h2>Apa yang Berubah</h2>
        <p class="sub">Rilis terbaru yang terverifikasi — bukan kalender tebak-tebakan.</p>
        <div class="change">
          ${CHANGES.map((c) => `<div class="change-item"><div class="t">${c.title}</div><div class="d">${c.delta}</div><div class="n">${c.note}</div></div>`).join("")}
        </div>
      </section>
    </div>
  </div>
  <div class="duo-row">
    <section class="panel asean" aria-label="Indonesia di ASEAN">
      <h2>Indonesia di ASEAN — PDB per kapita 2024</h2>
      <p class="sub">PDB per kapita (US$ nominal) — Indonesia ke-4 dari 6, di bawah Thailand (WDI 2024).</p>
      <div class="asean-bars">
        ${ASEAN.map((c) => `<div class="asean-item ${c.name === "Indonesia" ? "idn" : ""}">
          <div class="nm"><span>${c.name}</span><span>${c.value.toLocaleString("id-ID")}</span></div>
          <div class="bar"><i style="width:${Math.max(4, (c.value / aseanMax) * 100)}%"></i></div></div>`).join("")}
      </div>
    </section>
    <section class="panel" aria-label="IPM 2026 lima besar">
      <h2>IPM 2026 — Lima Sangat Tinggi</h2>
      <p class="sub">Nasional ${fmt(IPM26_META.national)} (+${fmt(IPM26_META.delta)}) · BPS ${IPM26_META.released} · 5 sangat tinggi, 30 tinggi, 2 sedang, 1 rendah.</p>
      <div class="ipm5">
        ${top5.map((p) => `<div class="ipm5-item"><div class="nm"><span>${esc(p.name === "DKI Jakarta" ? "DKI" : p.short)}</span><span>${fmt(p.ipm26)}</span></div>
          <div class="bar"><i style="width:${(p.ipm26 / 85.88) * 100}%"></i></div></div>`).join("")}
      </div>
    </section>
  </div>`;
}

// ---- PETA ----
const REGIONS = ["Sumatera", "Jawa", "Bali & Nusa Tenggara", "Kalimantan", "Sulawesi", "Maluku", "Papua"];

function ipmCategory(v) {
  return v >= 80 ? "sangat tinggi" : v >= 70 ? "tinggi" : v >= 60 ? "sedang" : "rendah";
}

export function renderMap() {
  const q = state.q.trim().toLowerCase();
  const match = (p) => !q || p.name.toLowerCase().includes(q);
  const sorted = [...PROVINCES].sort((x, y) => y.ipm26 - x.ipm26);
  const rankMap = new Map(sorted.map((p, i) => [p.name, i + 1]));
  const tile = (p) => {
    const cls = p.ipm26 >= 80 ? "tile hot" : p.ipm26 <= 70 ? "tile cold" : "tile";
    return `<button class="${cls} ${state.tile === p.name ? "sel" : ""}" data-prov="${esc(p.name)}">
      <span class="tn">${esc(p.short)}</span><span class="tv">${fmt(p.ipm26)}</span>
      <span class="tt">IPM 2026 · #${rankMap.get(p.name)}</span></button>`;
  };
  const groups = REGIONS.map((r) => {
    const list = PROVINCES.filter((p) => p.region === r && match(p));
    if (!list.length) return "";
    return `<div class="region"><h3>${r} — ${list.length} provinsi</h3><div class="tiles">${list.map(tile).join("")}</div></div>`;
  }).join("");
  const sel = PROVINCES.find((p) => p.name === state.tile);
  const detail = sel ? `<div class="panel tile-detail"><h2>${esc(sel.name)}</h2>
    <p>IPM 2026: <b>${fmt(sel.ipm26)}</b> — peringkat ${rankMap.get(sel.name)} dari 38, kategori ${ipmCategory(sel.ipm26)} (BPS, ${IPM26_META.released}). Naik +${fmt(sel.ipm26 - sel.ipm25)} poin vs 2025 (${fmt(sel.ipm25)}). ` +
    (sel.poor25 !== null ? `Kemiskinan Mar 2025: <b>${fmt(sel.poor25)}%</b> (BPS Susenas). ` : `Kemiskinan Mar 2025: belum terverifikasi — tidak ditampilkan. `) +
    (sel.pop24 !== null ? `Penduduk 2024: <b>${fmt(sel.pop24, 1)} jt jiwa</b> (BPS proyeksi).` : "") + `</p></div>` : "";
  const topPoor = [...PROVINCES].filter((p) => p.poor25 !== null).sort((x, y) => y.poor25 - x.poor25);
  const lowPoor = [...topPoor].sort((x, y) => x.poor25 - y.poor25);
  const rankList = (list, key, unit) => `<ol class="rank-list">${list.map((p, i) =>
    `<li><span><span class="rk">${i + 1}.</span> ${esc(p.name)}</span><b>${fmt(p[key], key === "ipm26" ? 2 : 2)}${unit}</b></li>`).join("")}</ol>`;
  return `
  <section class="hero">
    <p class="kicker">Peta 38 provinsi · IPM 2026</p>
    <h1>Satu ubin satu provinsi — <em>warnanya IPM 2026, bukan tebakan.</em></h1>
    <p>Klik ubin mana pun untuk detailnya. Ubin oranye = IPM ≥ 80; ubin hijau = IPM ≤ 70. Kemiskinan hanya tampil untuk 22 provinsi terverifikasi — sisanya “belum terverifikasi”, bukan ditebak.</p>
    <span class="src">IPM 2026 · BPS, lengkap 38/38, rilis ${IPM26_META.released} · ${q ? `Filter: “${esc(state.q)}” — ` : ""}Diperiksa 28 Nov 2026.</span>
  </section>
  ${detail}
  ${groups || `<p>Tidak ada provinsi yang cocok dengan “${esc(state.q)}”.</p>`}
  <div class="rank-cols">
    <section class="panel"><h2>IPM tertinggi 2026</h2><p class="sub">10 besar · BPS</p>${rankList(sorted.slice(0, 10), "ipm26", "")}</section>
    <section class="panel"><h2>IPM terendah 2026</h2><p class="sub">10 terbawah · BPS</p>${rankList(sorted.slice(-10).reverse(), "ipm26", "")}</section>
  </div>
  <div class="rank-cols">
    <section class="panel"><h2>Kemiskinan tertinggi, Mar 2025</h2><p class="sub">10 besar dari 22 provinsi terverifikasi · BPS Susenas</p>${rankList(topPoor.slice(0, 10), "poor25", "%")}</section>
    <section class="panel"><h2>Kemiskinan terendah, Mar 2025</h2><p class="sub">10 terbawah dari 22 provinsi terverifikasi · BPS Susenas</p>${rankList(lowPoor.slice(0, 10), "poor25", "%")}</section>
  </div>`;
}

// ---- TREN ----
export function renderTrend() {
  const { year } = state;
  return `
  <section class="hero">
    <p class="kicker">Tren nasional · 2019–2025</p>
    <h1>Tujuh tahun dalam dua grafik — <em>kemiskinan turun, gini nyaris diam.</em></h1>
    <p>Kemiskinan Maret jatuh dari 10,14% (2021) ke 8,47% (2025), tapi Gini Maret bergerak di selat sempit 0,375–0,388 selama tujuh tahun. Pertumbuhan kembali di atas 5% sejak 2022; inflasi Desember 2025 2,92%.</p>
    <span class="src">Titik yang disorot = tahun ${year} (ikut slider di Arena Duel). Semua seri satu-vintage; lihat Metodologi.</span>
  </section>
  <div class="trend-grid">
    <section class="panel"><h2>Kemiskinan &amp; Gini, Maret</h2>
      <p class="sub">Hitam: penduduk miskin (%) · Merah: Gini BPS · BRS No. 63 &amp; No. 64</p>
      <div class="chart-box">${twinLine(SERIES.poor, SERIES.gini, year)}</div>
      <div class="legend"><span><i style="background:#14213d"></i>Kemiskinan (%)</span><span><i style="background:#e4572e"></i>Gini (0–1)</span></div>
    </section>
    <section class="panel"><h2>Pertumbuhan PDB &amp; inflasi</h2>
      <p class="sub">Batang: PDB tumbuh c-to-c (%) · Garis: inflasi Des yoy (%) · BPS</p>
      <div class="chart-box">${barsAndLine(SERIES.growth, SERIES.infl, year)}</div>
      <div class="legend"><span><i style="background:#14213d"></i>PDB tumbuh (%)</span><span><i style="background:#0e7c6b"></i>Inflasi Des yoy (%)</span></div>
    </section>
  </div>
  <section class="panel asean"><h2>Indonesia di ASEAN — PDB per kapita 2024</h2>
    <p class="sub">US$ nominal · Bank Dunia, WDI 2024. Singapura 19× Indonesia; Malaysia 2,4×; Thailand 1,5×; Vietnam dan Filipina di bawah Indonesia.</p>
    <div class="asean-bars">
      ${ASEAN.map((c) => `<div class="asean-item ${c.name === "Indonesia" ? "idn" : ""}">
        <div class="nm"><span>${c.name}</span><span>${c.value.toLocaleString("id-ID")}</span></div>
        <div class="bar"><i style="width:${Math.max(4, (c.value / 94897) * 100)}%"></i></div></div>`).join("")}
    </div>
    <p class="src" style="margin-top:8px">Bacaan: PDB per kapita nominal menunjukkan jurang mentah, bukan daya beli. Untuk daya beli (PPP) jurangnya lebih kecil — lihat Metodologi.</p>
  </section>`;
}

// ---- METODOLOGI ----
export function renderMethod() {
  return `
  <section class="hero">
    <p class="kicker">Metodologi · sumber · vintage</p>
    <h1>Setiap angka bisa dilacak. <em>Yang tidak bisa, tidak kami tulis.</em></h1>
    <p>Aturan situs ini: satu angka, satu vintage, satu sumber primer. Bila dua sumber mengukur hal yang sama dengan cara berbeda (mis. Gini BPS vs Gini Bank Dunia), keduanya ditampilkan dengan label masing-masing — tidak dicampur.</p>
  </section>
  <div class="method">
    <h2>Sumber per angka</h2>
    <table>
      <tr><th>Angka</th><th>Sumber primer</th><th>Vintage yang dipakai</th></tr>
      <tr><td>Kemiskinan nasional &amp; provinsi</td><td>BPS, Profil Kemiskinan (BRS No. 63/07/Th. XXVIII, 25 Jul 2025)</td><td>Maret saja (Susenas Maret)</td></tr>
      <tr><td>Gini nasional</td><td>BPS, BRS No. 64/07/Th. XXVIII Gambar 1 (25 Jul 2025)</td><td>Maret saja</td></tr>
      <tr><td>IPM nasional &amp; provinsi</td><td>BPS, BRS IPM 2026 (5 Nov 2026) &amp; Publikasi IPM 2025</td><td>Tahun kalender · 2026 terbaru</td></tr>
      <tr><td>Penduduk provinsi</td><td>BPS, Proyeksi Penduduk (pertengahan tahun)</td><td>2024</td></tr>
      <tr><td>PDRB per kapita provinsi</td><td>BPS, PDRB atas dasar harga berlaku</td><td>2025</td></tr>
      <tr><td>Pengangguran (TPT)</td><td>BPS, Sakernas Agustus</td><td>Agu 2024 (duel) · Agu 2025 (nasional)</td></tr>
      <tr><td>Pertumbuhan PDB &amp; inflasi</td><td>BPS (rilis 5 Feb 2026 untuk 2025)</td><td>c-to-c · Desember yoy</td></tr>
      <tr><td>PDB per kapita ASEAN</td><td>Bank Dunia, WDI (NY.GDP.PCAP.CD)</td><td>2024, US$ nominal</td></tr>
    </table>
    <h2>IPM 2026: lima sangat tinggi</h2>
    <p>IPM nasional 2026 = ${fmt(IPM26_META.national)} (naik +${fmt(IPM26_META.delta)} dari 75,90). Kategori BPS: ${IPM26_META.veryHigh} provinsi sangat tinggi (DKI Jakarta, DI Yogyakarta, Kepulauan Riau, Kalimantan Timur, Bali), ${IPM26_META.high} tinggi, ${IPM26_META.medium} sedang, ${IPM26_META.low} rendah (Papua Pegunungan, 55,25). Bali dan Kalimantan Timur baru menembus ambang 80 pada rilis ${IPM26_META.released}; NTT dan Papua Selatan naik dari sedang ke tinggi. Seluruh 38 provinsi naik vs 2025 — terbesar DI Yogyakarta +0,95, terkecil Papua Tengah +0,31.</p>
    <h2>Dua Gini, dua label</h2>
    <p>Gini BPS Maret 2025 = 0,375. Gini Bank Dunia 2025 = 34,4 (skala 0–100). Keduanya benar, metodenya beda — tidak bisa dibandingkan langsung, jadi situs ini hanya memakai Gini BPS dan menyebut sumbernya di tiap tampilan.</p>
    <h2>Aturan duel</h2>
    <ul>
      <li>Lima baris, masing-masing satu pemenang. Skor = jumlah baris yang dimenangkan — tidak ada skor kedua yang bisa bertentangan dengan hitungan.</li>
      <li>“Lebih besar menang” untuk penduduk, IPM, PDRB per kapita. “Lebih kecil menang” untuk kemiskinan dan pengangguran.</li>
      <li>Hanya 4 provinsi yang bisa dipilih: yang kelima indikatornya lengkap dan terverifikasi. Provinsi lain masuk setelah datanya dicek satu per satu.</li>
      <li>Duel kedua (Bali vs Jawa Timur, 3–2) dihitung dari data yang sama dan tampil di bawah putusan utama — bukan teks mati.</li>
    </ul>
    <h2>Yang tidak kami tampilkan</h2>
    <ul>
      <li>Kemiskinan provinsi di luar 22 yang terverifikasi — angkanya ada di tabel BPS, tapi kami belum mengeceknya satu per satu ke BRS No. 63, jadi tidak ditebak.</li>
      <li>Kalender rilis mendatang — tanggal rilis BPS bisa berubah; yang tampil hanya rilis yang sudah keluar dan terverifikasi.</li>
      <li>Proyeksi 2026 selain kemiskinan Maret (8,07%) dan IPM 2026 (76,59) — dua angka terverifikasi lebih baik dari sepuluh angka tebakan.</li>
    </ul>
    <h2>Periksa sendiri</h2>
    <p>Semua angka di atas berasal dari publikasi BPS (bps.go.id) dan Bank Dunia WDI. Seri nasional lengkap ada di halaman Tren; data mentah situs ini ada di <span style="font-family:monospace">app/data.js</span> dengan komentar sumber per seri.</p>
  </div>`;
}
