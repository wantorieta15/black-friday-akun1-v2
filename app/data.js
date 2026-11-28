// TabelHemat — data deal Black Friday 2026.
// Setiap deal dicek 28 Nov 2026, 11.50 UTC, di sumber deals live yang menyebut
// toko + harga sale + harga biasa. Harga "was" adalah harga biasa yang dikutip
// sumber yang sama. Tidak ada harga karangan. Verdict: terendah = sumber menyebut
// harga terendah / termurah sejauh ini; kuat = diskon besar; biasa = diskon rutin;
// cek = diskon sangat kecil, jangan beli karena merasa murah.
export const CHECKED_AT = "2026-11-28T11:50:00Z";
export const CHECKED_LABEL = "28 Nov 2026, 11.50 UTC";

export const STORES = [
  { id: "amazon", name: "Amazon", note: "Black Friday Week 19–30 Nov" },
  { id: "walmart", name: "Walmart", note: "Black Friday 23–29 Nov" },
  { id: "bestbuy", name: "Best Buy", note: "Black Friday 19–28 Nov" },
  { id: "target", name: "Target", note: "Black Friday 22–29 Nov" },
  { id: "costco", name: "Costco", note: "Black Friday 27–30 Nov" },
  { id: "qvc", name: "QVC", note: "Black Friday 3 Nov–2 Des" },
  { id: "hexclad", name: "HexClad", note: "Black Friday s.d. 2 Des" },
];

export const CATEGORIES = ["TV", "Audio", "Tech", "Game", "Dapur", "Rumah"];

export const VERDICTS = {
  terendah: { label: "HARGA TERENDAH", hint: "Termurah sejauh ini menurut sumber" },
  kuat: { label: "HARGA KUAT", hint: "Diskon besar, layak diburu" },
  biasa: { label: "DISKON BIASA", hint: "Diskon rutin, bukan momen langka" },
  cek: { label: "CEK DULU", hint: "Diskon sangat kecil" },
};

// storeSearchUrl: tautan pencarian toko (membuka produk yang dicari di toko itu).
function storeSearchUrl(store, query) {
  const q = encodeURIComponent(query).replace(/%20/g, "+");
  if (store === "amazon") return "https://www.amazon.com/s?k=" + q;
  if (store === "walmart") return "https://www.walmart.com/search?q=" + q;
  if (store === "bestbuy") return "https://www.bestbuy.com/site/searchpage.jsp?st=" + q;
  if (store === "target") return "https://www.target.com/s?searchTerm=" + q;
  if (store === "costco") return "https://www.costco.com/CatalogSearch?dept=All&keyword=" + q;
  if (store === "qvc") return "https://www.qvc.com/catalog/search.html?keyword=" + q;
  if (store === "hexclad") return "https://hexclad.com/search?q=" + q;
  return "https://www.google.com/search?q=" + q;
}

export const DEALS = [
  {
    id: "hisense-98-qd5", name: "Hisense 98\" QD5 Hi-QLED 4K TV", store: "bestbuy", cat: "TV",
    price: 799.99, was: 2499.99, verdict: "kuat",
    why: "Diskon 68% — hemat $1.700, potongan dolar terbesar di daftar ini. The Shortcut menaruh TV ini di urutan pertama Best Buy.",
    source: "The Shortcut, 28 Nov 2026",
    url: storeSearchUrl("bestbuy", "Hisense 98 inch QD5 TV"),
  },
  {
    id: "hisense-100-ur8", name: "Hisense 100\" UR8 4K TV", store: "bestbuy", cat: "TV",
    price: 3499.99, was: 5999.99, verdict: "kuat",
    why: "Hemat $2.500 — potongan dolar terbesar akhir pekan ini menurut USA Today. TV 100 inci termurah di kelasnya.",
    source: "USA Today liveblog, 28 Nov 2026",
    url: storeSearchUrl("bestbuy", "Hisense 100 inch UR8 TV"),
  },
  {
    id: "lg-65-c6", name: "LG 65\" C6 OLED evo 4K TV", store: "bestbuy", cat: "TV",
    price: 1399.99, was: 2699.99, verdict: "kuat",
    why: "OLED 65 inci $1.300 di bawah harga biasa. The Shortcut menaruhnya di lima besar Best Buy.",
    source: "The Shortcut, 28 Nov 2026",
    url: storeSearchUrl("bestbuy", "LG 65 inch C6 OLED TV"),
  },
  {
    id: "galaxy-s26-ultra", name: "Samsung Galaxy S26 Ultra 256GB", store: "amazon", cat: "Tech",
    price: 949.99, was: 1399.99, verdict: "kuat",
    why: "$450 di bawah harga biasa untuk flagship terbaru Samsung, di Amazon Black Friday Week.",
    source: "The Shortcut, 28 Nov 2026",
    url: storeSearchUrl("amazon", "Samsung Galaxy S26 Ultra 256GB"),
  },
  {
    id: "macbook-pro-16", name: "Apple MacBook Pro 16,3\" PROLED XDR 24GB/1TB", store: "amazon", cat: "Tech",
    price: 3099, was: 3399, verdict: "terendah",
    why: "Harga terendah sejak rilis menurut The Verge — $300 di bawah harga biasa, padahal laptop ini baru beberapa bulan di pasar.",
    source: "The Verge, 28 Nov 2026",
    url: storeSearchUrl("amazon", "MacBook Pro 16 inch PROLED XDR"),
  },
  {
    id: "tcl-65-fire", name: "TCL 65\" 4K Fire TV", store: "bestbuy", cat: "TV",
    price: 229.99, was: 469.99, verdict: "kuat",
    why: "TV 65 inci termurah per inci di sale Best Buy. Disebut di USA Today dan The Shortcut.",
    source: "USA Today liveblog, 28 Nov 2026",
    url: storeSearchUrl("bestbuy", "TCL 65 inch 4K Fire TV"),
  },
  {
    id: "sony-xm5", name: "Sony WH-1000XM5", store: "bestbuy", cat: "Audio",
    price: 169.99, was: 398, verdict: "kuat",
    why: "57% di bawah harga biasa untuk headphone peredam bising andalan Sony.",
    source: "The Shortcut, 28 Nov 2026",
    url: storeSearchUrl("bestbuy", "Sony WH-1000XM5"),
  },
  {
    id: "airpods-pro-3", name: "Apple AirPods Pro 3", store: "amazon", cat: "Audio",
    price: 149, was: 249, verdict: "terendah",
    why: "Harga terendah 2026 untuk earbud flagship Apple — $149 di Amazon, Walmart, dan Best Buy sekaligus.",
    source: "The Shortcut, 28 Nov 2026",
    url: storeSearchUrl("amazon", "Apple AirPods Pro 3"),
    alsoAt: [
      { store: "walmart", price: 149, url: storeSearchUrl("walmart", "Apple AirPods Pro 3") },
      { store: "bestbuy", price: 149, url: storeSearchUrl("bestbuy", "Apple AirPods Pro 3") },
    ],
  },
  {
    id: "beats-studio-pro", name: "Beats Studio Pro", store: "walmart", cat: "Audio",
    price: 99, was: 299, verdict: "kuat",
    why: "67% off — $200 di bawah harga biasa. Salah satu diskon headphone terbesar akhir pekan ini.",
    source: "The Shortcut, 28 Nov 2026",
    url: storeSearchUrl("walmart", "Beats Studio Pro"),
  },
  {
    id: "apple-watch-s12", name: "Apple Watch Series 12 GPS 46mm", store: "bestbuy", cat: "Tech",
    price: 379, was: 449, verdict: "terendah",
    why: "Termurah sejauh ini menurut Slickdeals — $70 di bawah harga biasa.",
    source: "Slickdeals, 28 Nov 2026",
    url: storeSearchUrl("bestbuy", "Apple Watch Series 12 GPS 46mm"),
  },
  {
    id: "iphone-air", name: "iPhone Air", store: "bestbuy", cat: "Tech",
    price: 799, was: 1099, verdict: "kuat",
    why: "$300 di bawah harga biasa untuk iPhone terbaru yang paling tipis.",
    source: "The Shortcut, 28 Nov 2026",
    url: storeSearchUrl("bestbuy", "iPhone Air"),
  },
  {
    id: "beats-solo-4", name: "Beats Solo 4", store: "amazon", cat: "Audio",
    price: 79.99, was: 199.99, verdict: "terendah",
    why: "Harga terendah baru menurut The Verge — $120 di bawah harga biasa, termurah yang pernah ada.",
    source: "The Verge, 28 Nov 2026",
    url: storeSearchUrl("amazon", "Beats Solo 4"),
  },
  {
    id: "quest-3s", name: "Meta Quest 3S 128GB", store: "walmart", cat: "Game",
    price: 297, was: 349.99, verdict: "biasa",
    why: "Diskon 15% saja — hemat $53. Potongan ini rutin muncul di sale besar, bukan momen langka.",
    source: "The Shortcut, 28 Nov 2026",
    url: storeSearchUrl("walmart", "Meta Quest 3S 128GB"),
  },
  {
    id: "powerbeats-pro-2", name: "Beats Powerbeats Pro 2", store: "amazon", cat: "Audio",
    price: 179.95, was: 249, verdict: "kuat",
    why: "$69 di bawah harga biasa untuk earbud olahraga dengan monitor detak jantung dan chip H2.",
    source: "The Verge, 28 Nov 2026",
    url: storeSearchUrl("amazon", "Beats Powerbeats Pro 2"),
  },
  {
    id: "airpods-max", name: "AirPods Max (generasi ke-2)", store: "amazon", cat: "Audio",
    price: 419, was: 549, verdict: "kuat",
    why: "$130 di bawah harga biasa di Amazon dan Best Buy — hanya $19 di atas harga terbaik yang pernah ada.",
    source: "The Verge, 28 Nov 2026",
    url: storeSearchUrl("amazon", "AirPods Max"),
  },
  {
    id: "beats-360", name: "Beats 360", store: "amazon", cat: "Audio",
    price: 249, was: 349.99, verdict: "kuat",
    why: "$101 di bawah harga biasa untuk headphone ANC terbaru Beats yang tahan air dan debu.",
    source: "The Verge, 28 Nov 2026",
    url: storeSearchUrl("amazon", "Beats 360 headphones"),
  },
  {
    id: "beats-studio-buds-plus", name: "Beats Studio Buds Plus", store: "amazon", cat: "Audio",
    price: 89.95, was: 169.95, verdict: "kuat",
    why: "$80 di bawah harga biasa — nyaris menyamai harga terendah yang pernah ada.",
    source: "The Verge, 28 Nov 2026",
    url: storeSearchUrl("amazon", "Beats Studio Buds Plus"),
  },
  {
    id: "dualsense-edge", name: "PlayStation DualSense Edge", store: "amazon", cat: "Game",
    price: 169, was: 199.99, verdict: "biasa",
    why: "Hemat $31 (15%) — diskon kontroler pro ini muncul berkala; bukan harga terendah.",
    source: "The Shortcut, 28 Nov 2026",
    url: storeSearchUrl("amazon", "PlayStation DualSense Edge"),
  },
  {
    id: "dualsense", name: "PS5 DualSense Controller", store: "walmart", cat: "Game",
    price: 54, was: 74.99, verdict: "biasa",
    why: "Hemat $21 (28%) — diskon standar kontroler PS5 di tiap sale besar.",
    source: "The Shortcut, 28 Nov 2026",
    url: storeSearchUrl("walmart", "PS5 DualSense Controller"),
  },
  {
    id: "echo-studio", name: "Echo Studio", store: "amazon", cat: "Rumah",
    price: 159.99, was: 219.99, verdict: "biasa",
    why: "Hemat $60 (27%) — speaker pintar Amazon ini rutin didiskon segini tiap musim sale.",
    source: "The Shortcut, 28 Nov 2026",
    url: storeSearchUrl("amazon", "Echo Studio"),
  },
  {
    id: "fire-stick-4k", name: "Fire TV Stick 4K", store: "amazon", cat: "Rumah",
    price: 19.99, was: 59.99, verdict: "kuat",
    why: "67% off — streaming stick 4K di bawah $20, termurah di kelasnya.",
    source: "The Shortcut, 28 Nov 2026",
    url: storeSearchUrl("amazon", "Fire TV Stick 4K"),
  },
  {
    id: "onn-43-tv", name: "onn 43\" 1080p Smart TV", store: "walmart", cat: "TV",
    price: 89, was: 178, verdict: "kuat",
    why: "TV 43 inci $89 — separuh harga biasa. TV termurah yang masih layak di daftar ini.",
    source: "The Shortcut, 28 Nov 2026",
    url: storeSearchUrl("walmart", "onn 43 inch TV"),
  },
  {
    id: "switch-2-bundle", name: "Nintendo Switch 2 + Mario Kart World", store: "walmart", cat: "Game",
    price: 499, was: 549.99, verdict: "cek",
    why: "Cuma 9% di bawah harga biasa — bundle baru yang praktis tidak pernah didiskon. Jangan beli karena merasa murah.",
    source: "The Shortcut, 28 Nov 2026",
    url: storeSearchUrl("walmart", "Nintendo Switch 2 Mario Kart World bundle"),
  },
  {
    id: "kitchenaid-artisan", name: "KitchenAid Artisan 5-Qt Tilt-Head Stand Mixer", store: "amazon", cat: "Dapur",
    price: 349.95, was: 499.99, verdict: "kuat",
    why: "30% off mixer ikonik ini. Tapi hati-hati: Walmart menjual produk yang sama $249,99 — $100 lebih murah.",
    source: "Slickdeals, 28 Nov 2026",
    url: storeSearchUrl("amazon", "KitchenAid Artisan 5 Quart Stand Mixer"),
    alsoAt: [
      { store: "walmart", price: 249.99, url: storeSearchUrl("walmart", "KitchenAid Artisan 5 Quart Stand Mixer") },
    ],
  },
  {
    id: "beats-solo-4-target", name: "Beats Solo 4", store: "target", cat: "Audio",
    price: 79.99, was: 199.99, verdict: "terendah",
    why: "Harga terendah baru menurut The Verge — sama murahnya di Amazon dan Target, $120 di bawah harga biasa.",
    source: "The Verge, 28 Nov 2026",
    url: storeSearchUrl("target", "Beats Solo 4"),
  },
  {
    id: "ninja-creami-xl", name: "Ninja Creami XL + 3 XL Tubs", store: "costco", cat: "Dapur",
    price: 159.99, was: 199.99, verdict: "biasa",
    why: "Hemat $40 (20%) — diskon pembuat es krim ini muncul berkala di Costco.",
    source: "Slickdeals, 28 Nov 2026",
    url: storeSearchUrl("costco", "Ninja Creami XL"),
  },
  {
    id: "bobsweep-dustin", name: "bObsweep Dustin Robot Vacuum & Mop (Self-Emptying)", store: "qvc", cat: "Rumah",
    price: 199.99, was: 729, verdict: "kuat",
    why: "72% off — robot vakum dan pel berpengosongan sendiri, $529 di bawah harga biasa.",
    source: "Slickdeals, 28 Nov 2026",
    url: storeSearchUrl("qvc", "bObsweep Dustin Robot Vacuum Mop"),
  },
];

export function storeName(id) {
  const s = STORES.find((x) => x.id === id);
  return s ? s.name : id;
}
