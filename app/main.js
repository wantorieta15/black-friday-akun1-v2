// TabelHemat — router dan interaksi (satu tugas: jalan dan tombol saja).
import { DEALS } from "./data.js";
import { defaultState, parseHashState, stateToQuery, applyFiltersAndSort } from "./filters.js";
import { renderHome, renderDetail, renderBest, renderAbout } from "./views.js";

const root = document.getElementById("app");

function currentRoute() {
  const raw = (location.hash || "#/").replace(/^#\/?/, "");
  const qi = raw.indexOf("?");
  const path = qi === -1 ? raw : raw.slice(0, qi);
  return path;
}

function render() {
  const route = currentRoute();
  if (route.startsWith("deal/")) {
    const id = route.slice(5);
    const deal = DEALS.find((d) => d.id === id);
    root.innerHTML = renderDetail(deal);
    document.title = deal ? deal.name + " — TabelHemat" : "Deal tidak ditemukan — TabelHemat";
    return;
  }
  if (route === "terbaik") {
    root.innerHTML = renderBest();
    document.title = "10 deal terbaik — TabelHemat";
    wireRows();
    return;
  }
  if (route === "cara-cek") {
    root.innerHTML = renderAbout();
    document.title = "Cara kami cek harga — TabelHemat";
    return;
  }
  const state = parseHashState(location.hash);
  const rows = applyFiltersAndSort(DEALS, state);
  root.innerHTML = renderHome(state, rows);
  document.title = "TabelHemat — Black Friday Deal Finder";
  wireFilters(state);
  wireRows();
}

function wireRows() {
  root.querySelectorAll("tbody tr[data-id]").forEach((tr) => {
    tr.addEventListener("click", (ev) => {
      if (ev.target.closest("a")) return;
      location.hash = "#/deal/" + tr.dataset.id;
    });
  });
}

function wireFilters(state) {
  const next = (patch) => {
    const s = Object.assign({}, state, patch);
    location.hash = stateToQuery(s);
  };
  const q = document.getElementById("q");
  if (q) {
    let t = null;
    q.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => next({ q: q.value }), 250);
    });
  }
  const bind = (id, key, parse) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", () => next({ [key]: parse ? parse(el.value) : el.value }));
  };
  bind("cat", "cat");
  bind("store", "store");
  bind("minoff", "minOff", (v) => Number(v));
  bind("sort", "sort");
  const low = document.getElementById("lowest");
  if (low) low.addEventListener("change", () => next({ onlyLowest: low.checked }));
}

window.addEventListener("hashchange", render);
render();
