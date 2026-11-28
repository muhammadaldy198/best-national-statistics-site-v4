// LENTERA — router + wiring kontrol. Satu tugas: hash route -> view, dan semua
// kontrol (duel, slider, ubin, cari) benar-benar mengubah tampilan.
import { YEARS, SERIES } from "./data.js";
import { state, renderHome, renderMap, renderTrend, renderMethod } from "./views.js";

const view = document.getElementById("view");
const fmt = (v, d = 2) => v.toLocaleString("id-ID", { minimumFractionDigits: d, maximumFractionDigits: d });

function route() {
  const hash = location.hash || "#/";
  const [path, query] = hash.slice(1).split("?");
  if (query) {
    const params = new URLSearchParams(query);
    if (params.get("q")) state.q = params.get("q");
  }
  document.querySelectorAll("[data-nav]").forEach((a) => {
    const key = a.getAttribute("data-nav");
    a.classList.toggle("active", (path === "/" && key === "home") || path === "/" + key);
  });
  if (path === "/peta") view.innerHTML = renderMap();
  else if (path === "/tren") view.innerHTML = renderTrend();
  else if (path === "/metodologi") view.innerHTML = renderMethod();
  else view.innerHTML = renderHome();
  window.scrollTo(0, 0);
}

function updateTimeMachine() {
  const yi = YEARS.indexOf(state.year);
  document.getElementById("tmYear").textContent = String(state.year);
  const grid = document.getElementById("tmGrid");
  if (!grid) return;
  const cell = (key, goodDown) => {
    const s = SERIES[key];
    const v = s.values[yi];
    const prev = yi > 0 ? s.values[yi - 1] : null;
    const d = prev === null ? null : v - prev;
    const good = d === null ? null : (goodDown ? d < 0 : d > 0);
    const dTxt = d === null ? "awal seri" : `${d > 0 ? "+" : ""}${fmt(d, key === "gini" ? 3 : 2)} poin vs ${YEARS[yi - 1]}`;
    return `<div class="tm-cell"><div class="t">${s.label} · ${state.year}</div><div class="v">${fmt(v, key === "gini" ? 3 : 2)}${s.unit ? " " + s.unit : ""}</div>
      <div class="d"><span class="${good === null ? "" : good ? "good" : "bad"}">${dTxt}</span></div></div>`;
  };
  grid.innerHTML = cell("poor", true) + cell("gini", true) + cell("growth", false) + cell("infl", true);
}

view.addEventListener("change", (ev) => {
  const t = ev.target;
  if (t.id === "selA" || t.id === "selB") {
    const other = t.id === "selA" ? "b" : "a";
    const mine = t.id === "selA" ? "a" : "b";
    const oldMine = state[mine];
    state[mine] = t.value;
    if (state.a === state.b) state[other] = oldMine; // dua provinsi harus berbeda
    route();
  }
});

view.addEventListener("input", (ev) => {
  if (ev.target.id === "tmSlider") {
    state.year = Number(ev.target.value);
    updateTimeMachine();
  }
});

view.addEventListener("click", (ev) => {
  const tile = ev.target.closest("[data-prov]");
  if (tile) {
    state.tile = state.tile === tile.getAttribute("data-prov") ? null : tile.getAttribute("data-prov");
    route();
  }
});

document.getElementById("searchForm").addEventListener("submit", (ev) => {
  ev.preventDefault();
  state.q = document.getElementById("searchBox").value;
  location.hash = "#/peta";
  route();
});

window.addEventListener("hashchange", route);
route();
