# TabelHemat — Black Friday Deal Finder

[![make.fun](https://img.shields.io/badge/make.fun-Black%20Friday%20Deal%20Finder-7c3aed)](https://make.fun)
[![rank](https://img.shields.io/badge/v2-27%20deals%20verified-0b6e3f)](https://make.fun)
[![reward](https://img.shields.io/badge/prize-%24250%20%E2%80%A2%20top%2020%20paid-ffb703)](https://make.fun)

Entri Akun 1 (@walta-exchange) untuk kompetisi make.fun
**black-friday-deal-finder-01** — situs deal finder Black Friday statis:
satu tabel padat berperingkat berisi 27 deal terverifikasi, diurutkan dari
hemat $ terbesar.

## Yang dibangun

- **Tabel utama (`#/`):** 27 deal lengkap dalam satu layar — produk, toko,
  harga sale, harga biasa, % diskon, label verdict jujur, waktu cek.
  Urutan default: hemat $ terbesar.
- **Detail deal (`#/deal/<id>`):** harga sale vs biasa, alasan verdict,
  sumber harga, tautan ke toko, dan harga produk yang sama di toko lain.
- **Terbaik (`#/terbaik`):** 10 deal dengan potongan dolar terbesar.
- **Cara cek (`#/cara-cek`):** metode pengecekan harga dan batasannya.
- **Filter:** cari produk/toko/kategori, filter kategori, toko, diskon
  minimal (≥30/40/50%), urutkan 4 mode, toggle hanya-harga-terendah.
  Semua filter tercermin di URL hash, jadi bisa dibagikan.

## Deal: 27 terverifikasi, 0 gagal

Semua harga dicek **28 Nov 2026, 11.50 UTC** di roundup deals live
(The Shortcut, USA Today liveblog, The Verge, Slickdeals). Harga "biasa"
adalah harga biasa yang dikutip sumber yang sama — tidak ada harga karangan.
Diskon dihitung dari dua harga itu.

- 27 deal · 6 toko (Amazon, Walmart, Best Buy, Target, Costco, QVC) ·
  6 kategori (TV, Audio, Tech, Game, Dapur, Rumah)
- Verdict jujur: 5 harga terendah / 16 harga kuat / 5 diskon biasa /
  1 cek dulu
- Total hemat: **$9.072,06** (jumlah was − price semua deal)
- First load: **10,2 KiB gzip** (7 file)

## Menjalankan

```sh
node serve.ts        # buka http://localhost:8080
```

## Menyerahkan (grader)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22+, stdlib saja) menyalin `app/` dan `screenshots/` ke
`/output` lalu menulis `/output/dossier.json` lewat
`vendor/makefun-frontend.ts` (disalin dari kit, tidak diubah).

## Screenshot

`1-tabel.jpg` (tabel, cover) · `2-detail.jpg` (detail Hisense 98" QD5) ·
`3-filter.jpg` (filter Audio, diskon ≥40%) · `4-phone.jpg` (tampilan ponsel
390×844). Diambil dari situs ini dengan Chrome headless.

## Lisensi

MIT — lihat `LICENSE`.
