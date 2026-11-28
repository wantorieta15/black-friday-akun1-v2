// TabelHemat — search, filter, dan sort (satu tugas: memilah deal saja).
import { discountPct, savingsUsd } from "./format.js";

export function defaultState() {
  return { q: "", cat: "", store: "", minOff: 0, onlyLowest: false, sort: "hemat" };
}

export function parseHashState(hash) {
  const state = defaultState();
  const raw = (hash || "").replace(/^#\/?/, "");
  const qi = raw.indexOf("?");
  if (qi === -1) return state;
  const params = new URLSearchParams(raw.slice(qi + 1));
  if (params.get("q")) state.q = params.get("q");
  if (params.get("kategori")) state.cat = params.get("kategori");
  if (params.get("toko")) state.store = params.get("toko");
  const off = Number(params.get("diskon") || 0);
  if ([0, 30, 40, 50].includes(off)) state.minOff = off;
  if (params.get("terendah") === "1") state.onlyLowest = true;
  const sort = params.get("urut") || "hemat";
  if (["hemat", "diskon", "harga", "verdict"].includes(sort)) state.sort = sort;
  return state;
}

export function stateToQuery(state) {
  const p = new URLSearchParams();
  if (state.q) p.set("q", state.q);
  if (state.cat) p.set("kategori", state.cat);
  if (state.store) p.set("toko", state.store);
  if (state.minOff) p.set("diskon", String(state.minOff));
  if (state.onlyLowest) p.set("terendah", "1");
  if (state.sort !== "hemat") p.set("urut", state.sort);
  const s = p.toString();
  return s ? "#/?" + s : "#/";
}

const VERDICT_RANK = { terendah: 0, kuat: 1, biasa: 2, cek: 3 };

export function applyFiltersAndSort(deals, state) {
  const q = state.q.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (state.cat && d.cat !== state.cat) return false;
    if (state.store && d.store !== state.store) return false;
    if (discountPct(d) < state.minOff) return false;
    if (state.onlyLowest && d.verdict !== "terendah") return false;
    if (q) {
      const hay = (d.name + " " + d.store + " " + d.cat + " " + d.source).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  if (state.sort === "hemat") out = out.slice().sort((a, b) => savingsUsd(b) - savingsUsd(a));
  else if (state.sort === "diskon") out = out.slice().sort((a, b) => discountPct(b) - discountPct(a));
  else if (state.sort === "harga") out = out.slice().sort((a, b) => a.price - b.price);
  else if (state.sort === "verdict") out = out.slice().sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || savingsUsd(b) - savingsUsd(a));
  return out;
}
