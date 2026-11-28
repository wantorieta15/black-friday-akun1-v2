// TabelHemat — entri black-friday-deal-finder-01, Akun 1 (Node 22+, stdlib saja).
// Situsnya ada di app/ (file statis: index.html + ES module + CSS, tanpa build
// step, tanpa permintaan jaringan). Program ini menyerahkan situs itu: menyalin
// app/ dan screenshots/ dari samping file ini ke /output, lalu menulis
// /output/dossier.json — ringkasan yang dibaca juri (screenshot, file + byte
// first load, dan sumber) — memakai library make.fun yang di-vendor.
// vendor/makefun-frontend.ts JANGAN diubah: scorer menuntut dossier.json sama
// persis dengan yang ditulis salinan library itu sendiri.
//
// Jalankan di luar container grader dengan:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Batas scorer (lihat reference/gate.json di kit): hanya text_max_bytes yang
// membentuk byte; sisanya menolak entri yang scorer akan tolak (lebih dari 4
// screenshot atau satu di atas 256 KiB; lebih dari 993 file/direktori di app/
// atau 16 MiB file app/).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
