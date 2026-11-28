// LENTERA — grafik SVG murni (tanpa library). Satu tugas: ubah seri angka jadi SVG.
// v5: semua label nilai memakai halo putih (paint-order stroke) supaya garis grafik
// tidak pernah memotong angka — perbaikan tabrakan label 2022–23 di v4. Label garis
// inflasi yang menempel batang PDB dipindah ke atas titik bila selisihnya < 0,6 poin.
import { YEARS } from "./data.js";

const fmtId = (v, d = 2) => v.toLocaleString("id-ID", { minimumFractionDigits: d, maximumFractionDigits: d });
const HALO = 'paint-order="stroke" stroke="#fffdf6" stroke-width="3" stroke-linejoin="round"';

// Grafik garis kembar: dua seri, dua skala (kiri + kanan), titik tahun aktif disorot.
export function twinLine(seriesA, seriesB, activeYear) {
  const W = 560, H = 250, PL = 44, PR = 44, PT = 14, PB = 28;
  const xs = (i) => PL + (i * (W - PL - PR)) / (YEARS.length - 1);
  const scale = (vals, pad = 0.08) => {
    let mn = Math.min(...vals), mx = Math.max(...vals);
    const r = mx - mn || 1;
    mn -= r * pad; mx += r * pad;
    return (v) => PT + (1 - (v - mn) / (mx - mn)) * (H - PT - PB);
  };
  const yA = scale(seriesA.values), yB = scale(seriesB.values);
  const path = (vals, y) => vals.map((v, i) => `${i === 0 ? "M" : "L"}${xs(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const ai = YEARS.indexOf(activeYear);
  const dots = (vals, y, color, dec, below) => vals.map((v, i) =>
    `<circle cx="${xs(i)}" cy="${y(v)}" r="${i === ai ? 5 : 2.5}" fill="${i === ai ? color : "#fff"}" stroke="${color}" stroke-width="2"/>`
    + `<text x="${xs(i)}" y="${below ? y(v) + 20 : y(v) - 11}" font-size="10.5" text-anchor="middle" fill="${color}" font-weight="${i === ai ? 700 : 400}" ${HALO}>${fmtId(v, dec)}</text>`).join("");
  const grid = [0.25, 0.5, 0.75].map((f) => {
    const y = PT + f * (H - PT - PB);
    return `<line x1="${PL}" y1="${y}" x2="${W - PR}" y2="${y}" stroke="#e6e0cf" stroke-width="1"/>`;
  }).join("");
  const yearLabels = YEARS.map((y, i) => `<text x="${xs(i)}" y="${H - 8}" font-size="11" text-anchor="middle" fill="#667085" font-weight="${i === ai ? 700 : 400}">${y}</text>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik ${seriesA.label} dan ${seriesB.label} 2019–2025">
    ${grid}
    <path d="${path(seriesA.values, yA)}" fill="none" stroke="#14213d" stroke-width="2.5"/>
    <path d="${path(seriesB.values, yB)}" fill="none" stroke="#e4572e" stroke-width="2.5"/>
    ${dots(seriesA.values, yA, "#14213d", 2, false)}
    ${dots(seriesB.values, yB, "#e4572e", 3, true)}
    ${yearLabels}
  </svg>`;
}

// Batang + garis: pertumbuhan PDB (batang) dan inflasi (garis), satu skala persen.
export function barsAndLine(bars, line, activeYear) {
  const W = 560, H = 250, PL = 40, PR = 16, PT = 16, PB = 28;
  const all = [...bars.values, ...line.values];
  let mn = Math.min(0, ...all), mx = Math.max(...all);
  const y = (v) => PT + (1 - (v - mn) / (mx - mn)) * (H - PT - PB);
  const bw = (W - PL - PR) / YEARS.length;
  const zeroY = y(0);
  const rects = bars.values.map((v, i) => {
    const x = PL + i * bw + 10;
    const top = Math.min(y(v), zeroY), h = Math.abs(zeroY - y(v));
    const col = v < 0 ? "#e4572e" : i === YEARS.indexOf(activeYear) ? "#14213d" : "#8b98ad";
    return `<rect x="${x}" y="${top}" width="${bw - 20}" height="${Math.max(h, 2)}" rx="2" fill="${col}"/>
      <text x="${x + (bw - 20) / 2}" y="${v < 0 ? zeroY + 16 : top - 5}" font-size="10.5" text-anchor="middle" fill="${col}" font-weight="700" ${HALO}>${fmtId(v, 2)}</text>`;
  }).join("");
  const pts = line.values.map((v, i) => `${PL + i * bw + bw / 2},${y(v)}`).join(" ");
  const ldots = line.values.map((v, i) => {
    const cx = PL + i * bw + bw / 2;
    // Bila label garis menempel label batang (selisih < 0,6), letakkan di atas titik.
    const tight = Math.abs(v - bars.values[i]) < 0.6;
    const tx = tight ? cx : cx + 9;
    const ty = tight ? y(v) - 10 : y(v) + 4;
    const anchor = tight ? "middle" : "start";
    return `<circle cx="${cx}" cy="${y(v)}" r="${i === YEARS.indexOf(activeYear) ? 5 : 2.5}" fill="${i === YEARS.indexOf(activeYear) ? "#0e7c6b" : "#fff"}" stroke="#0e7c6b" stroke-width="2"/>`
    + `<text x="${tx}" y="${ty}" font-size="10.5" text-anchor="${anchor}" fill="#0e7c6b" ${HALO}>${fmtId(v, 2)}</text>`;
  }).join("");
  const yearLabels = YEARS.map((yr, i) => `<text x="${PL + i * bw + bw / 2}" y="${H - 8}" font-size="11" text-anchor="middle" fill="#667085" font-weight="${i === YEARS.indexOf(activeYear) ? 700 : 400}">${yr}</text>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik ${bars.label} dan ${line.label} 2019–2025">
    <line x1="${PL}" y1="${zeroY}" x2="${W - PR}" y2="${zeroY}" stroke="#14213d" stroke-width="1"/>
    ${rects}
    <polyline points="${pts}" fill="none" stroke="#0e7c6b" stroke-width="2.5"/>
    ${ldots}
    ${yearLabels}
  </svg>`;
}
