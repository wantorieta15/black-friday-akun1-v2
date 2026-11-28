// TabelHemat — render tampilan (satu tugas: mengubah deal jadi HTML saja).
import { DEALS, STORES, CATEGORIES, VERDICTS, CHECKED_LABEL, storeName } from "./data.js";
import { formatUsd, formatUsdShort, discountPct, savingsUsd } from "./format.js";

export function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function verdictBadge(v) {
  return '<span class="badge v-' + v + '">' + esc(VERDICTS[v].label) + "</span>";
}

export function storeOptions(selected) {
  let h = '<option value="">Semua toko</option>';
  for (const s of STORES) h += '<option value="' + s.id + '"' + (s.id === selected ? " selected" : "") + ">" + esc(s.name) + "</option>";
  return h;
}

export function catOptions(selected) {
  let h = '<option value="">Semua kategori</option>';
  for (const c of CATEGORIES) h += '<option value="' + c + '"' + (c === selected ? " selected" : "") + ">" + esc(c) + "</option>";
  return h;
}

function filterBar(state) {
  return (
    '<div class="filters">' +
    '<input id="q" type="search" placeholder="Cari produk, toko, kategori…" value="' + esc(state.q) + '" aria-label="Cari deal">' +
    '<select id="cat" aria-label="Kategori">' + catOptions(state.cat) + "</select>" +
    '<select id="store" aria-label="Toko">' + storeOptions(state.store) + "</select>" +
    '<select id="minoff" aria-label="Diskon minimal">' +
    [0, 30, 40, 50].map((n) => '<option value="' + n + '"' + (state.minOff === n ? " selected" : "") + ">Diskon ≥ " + n + "%</option>").join("") +
    "</select>" +
    '<select id="sort" aria-label="Urutkan">' +
    '<option value="hemat"' + (state.sort === "hemat" ? " selected" : "") + ">Hemat $ terbesar</option>" +
    '<option value="diskon"' + (state.sort === "diskon" ? " selected" : "") + ">Diskon % terbesar</option>" +
    '<option value="harga"' + (state.sort === "harga" ? " selected" : "") + ">Harga termurah</option>" +
    '<option value="verdict"' + (state.sort === "verdict" ? " selected" : "") + ">Verdict terbaik</option>" +
    "</select>" +
    '<label class="check"><input id="lowest" type="checkbox"' + (state.onlyLowest ? " checked" : "") + "> Hanya harga terendah</label>" +
    "</div>"
  );
}

function statsStrip() {
  const lowest = DEALS.filter((d) => d.verdict === "terendah").length;
  const maxSave = Math.max(...DEALS.map((d) => savingsUsd(d)));
  const storeCount = new Set(DEALS.map((d) => d.store)).size;
  const catCount = new Set(DEALS.map((d) => d.cat)).size;
  return (
    '<div class="stats">' +
    "<span><b>" + DEALS.length + "</b> deal dicek " + CHECKED_LABEL + "</span>" +
    "<span><b>" + lowest + "</b> harga terendah</span>" +
    "<span><b>" + storeCount + "</b> toko</span>" +
    "<span><b>" + catCount + "</b> kategori</span>" +
    "<span>Hemat maks <b>" + formatUsdShort(maxSave) + "</b></span>" +
    "</div>"
  );
}

function dealRow(rank, d) {
  return (
    '<tr data-id="' + d.id + '">' +
    '<td class="rank">' + rank + "</td>" +
    '<td class="prod"><a href="#/deal/' + d.id + '">' + esc(d.name) + '</a><span class="sub">' + esc(storeName(d.store)) + " · " + esc(d.cat) + "</span></td>" +
    '<td class="price">' + formatUsd(d.price) + "</td>" +
    '<td class="was">' + formatUsd(d.was) + "</td>" +
    '<td class="off"><b>' + discountPct(d) + '%</b><span class="sub">hemat ' + formatUsdShort(savingsUsd(d)) + "</span></td>" +
    '<td class="verdict">' + verdictBadge(d.verdict) + "</td>" +
    '<td class="checked">28 Nov</td>' +
    "</tr>"
  );
}

export function renderHome(state, rows) {
  let h =
    '<h1>Semua deal Black Friday 2026, diurutkan dari yang paling hemat.</h1>' +
    '<p class="lede">Satu tabel, semua harga jujur. Tiap baris: produk, toko, harga sale, harga biasa, diskon, dan label jujur — apakah ini benar-benar deal. Semua harga dicek ' + CHECKED_LABEL + ".</p>" +
    statsStrip() +
    filterBar(state) +
    '<p class="count">Menampilkan <b>' + rows.length + "</b> dari " + DEALS.length + " deal</p>";
  if (rows.length === 0) {
    h += '<p class="empty">Tidak ada deal yang cocok. Longgarkan filter di atas.</p>';
  } else {
    h +=
      '<div class="tablewrap"><table><thead><tr><th>#</th><th>Produk</th><th>Harga sale</th><th>Harga biasa</th><th>Diskon</th><th>Verdict</th><th>Dicek</th></tr></thead><tbody>' +
      rows.map((d, i) => dealRow(i + 1, d)).join("") +
      "</tbody></table></div>";
  }
  h +=
    '<p class="fine">Harga bisa berubah setelah dicek — klik nama produk untuk bukti verdict, sumber, dan tautan ke toko. Tautan toko membuka pencarian produk itu di toko tersebut.</p>';
  return h;
}

function alsoAtTable(d) {
  if (!d.alsoAt || d.alsoAt.length === 0) return "";
  let h = '<h2>Harga produk ini di toko lain</h2><table class="mini"><thead><tr><th>Toko</th><th>Harga</th><th></th></tr></thead><tbody>';
  h += '<tr class="me"><td>' + esc(storeName(d.store)) + ' <span class="tag">yang ini</span></td><td><b>' + formatUsd(d.price) + "</b></td><td></td></tr>";
  for (const a of d.alsoAt) {
    const cheaper = a.price < d.price;
    h += '<tr><td>' + esc(storeName(a.store)) + (cheaper ? ' <span class="tag cheap">lebih murah</span>' : "") + "</td><td><b>" + formatUsd(a.price) + "</b></td>" +
      '<td><a class="btn small" href="' + esc(a.url) + '" target="_blank" rel="noopener">Cek di ' + esc(storeName(a.store)) + "</a></td></tr>";
  }
  return h + "</tbody></table>";
}

export function renderDetail(d) {
  if (!d) return '<p class="empty">Deal tidak ditemukan. <a href="#/">Kembali ke semua deal</a>.</p>';
  return (
    '<p class="back"><a href="#/">← Semua deal</a></p>' +
    '<div class="detail">' +
    "<h1>" + esc(d.name) + "</h1>" +
    '<p class="meta">' + esc(storeName(d.store)) + " · " + esc(d.cat) + " · dicek " + CHECKED_LABEL + "</p>" +
    '<div class="pricebox"><div><span class="lbl">Harga sale</span><span class="big">' + formatUsd(d.price) + '</span></div>' +
    '<div><span class="lbl">Harga biasa</span><span class="wasbig">' + formatUsd(d.was) + '</span></div>' +
    '<div><span class="lbl">Diskon</span><span class="big off">' + discountPct(d) + "% · hemat " + formatUsdShort(savingsUsd(d)) + "</span></div></div>" +
    '<p>' + verdictBadge(d.verdict) + ' <span class="why">' + esc(d.why) + "</span></p>" +
    '<p class="src">Sumber harga: ' + esc(d.source) + ". Diskon dihitung dari dua harga itu, bukan dikira-kira.</p>" +
    '<p><a class="btn" href="' + esc(d.url) + '" target="_blank" rel="noopener">Cek di ' + esc(storeName(d.store)) + " ↗</a></p>" +
    alsoAtTable(d) +
    "</div>"
  );
}

export function renderBest() {
  const top = DEALS.filter((d) => d.verdict === "terendah" || d.verdict === "kuat")
    .slice().sort((a, b) => savingsUsd(b) - savingsUsd(a)).slice(0, 10);
  let h = "<h1>10 deal terbaik — hemat terbesar.</h1>" +
    '<p class="lede">Sepuluh deal dengan potongan dolar terbesar, semuanya berlabel harga terendah atau harga kuat. Bukan sekadar persen besar: ini uang yang benar-benar kembali ke kantong.</p>';
  h += '<div class="tablewrap"><table><thead><tr><th>#</th><th>Produk</th><th>Harga sale</th><th>Harga biasa</th><th>Diskon</th><th>Verdict</th><th>Dicek</th></tr></thead><tbody>';
  h += top.map((d, i) => dealRow(i + 1, d)).join("");
  return h + "</tbody></table></div>";
}

export function renderAbout() {
  let h = "<h1>Cara kami cek harga.</h1>" +
    '<p class="lede">Tidak ada harga karangan di situs ini. Setiap deal dibaca di sumber deals live yang menyebut toko, harga sale, dan harga biasa — pada ' + CHECKED_LABEL + ".</p>" +
    "<h2>Metode</h2><ol>" +
    "<li>Baca roundup deals live 28 Nov 2026 (The Shortcut, USA Today liveblog, The Verge, Slickdeals).</li>" +
    "<li>Catat produk, toko, harga sale, dan harga biasa persis seperti yang dikutip sumber.</li>" +
    "<li>Hitung diskon dari dua harga itu: (1 − sale/biasa) × 100%. Tidak ada persen yang dikira-kira.</li>" +
    "<li>Beri label jujur: harga terendah hanya bila sumber menyebut termurah/terendah; cek dulu bila diskonnya sangat kecil.</li>" +
    "<li>Tautan toko membuka pencarian produk itu di toko tersebut — cek harga akhir di sana sebelum membeli, karena harga bisa berubah.</li>" +
    "</ol><h2>Batasan</h2><p>Harga Black Friday bergerak per jam. Yang tertulis di sini adalah harga saat dicek, bukan janji harga di kasir. Bila harga di toko sudah berubah, percayalah pada harga di toko.</p><h2>Sumber</h2><ul>";
  const srcs = [...new Set(DEALS.map((d) => d.source))];
  for (const s of srcs) h += "<li>" + esc(s) + "</li>";
  return h + "</ul>";
}
