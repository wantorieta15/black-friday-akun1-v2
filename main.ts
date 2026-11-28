// TabelHemat — entri black-friday-deal-finder-01, Akun 1 (Node 22+, stdlib saja).
// Revisi dari nol: program ini menyerahkan situs statis di app/ (index.html +
// ES module + CSS, tanpa build step, tanpa permintaan jaringan). Ia menyalin
// app/ dan screenshots/ dari samping file ini ke direktori output, lalu
// menulis dossier.json di sana — ringkasan yang dibaca juri (screenshot,
// file + byte first load, dan sumber) — memakai library make.fun yang
// di-vendor di vendor/makefun-frontend.ts (JANGAN diubah: scorer menuntut
// dossier.json sama persis dengan yang ditulis salinan library itu sendiri).
//
// Jalankan di luar container grader dengan:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Catatan penulisan file: dossier.json ditulis LANGSUNG ke tujuannya dengan
// writeFileSync lalu chmod 0644 eksplisit. Tidak ada file sementara + rename
// (tulis atomik dilarang: file sementara bermode 0600 tidak terbaca grader).

import { chmodSync, cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Direktori repo (tempat main.ts ini berada) dan direktori output.
const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Batas scorer (lihat reference/gate.json di kit): hanya text_max_bytes yang
// membentuk byte dossier; sisanya menolak entri yang scorer akan tolak
// (lebih dari 4 screenshot atau satu di atas 256 KiB; lebih dari 993
// file/direktori di app/ atau 16 MiB file app/).
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
} as const;

function copyTree(source: string, target: string): void {
  mkdirSync(target, { recursive: true });
  cpSync(source, target, { recursive: true });
}

function writeDossierDirect(path: string, bytes: string): void {
  // Tulis langsung ke tujuan — bukan lewat file sementara + rename.
  writeFileSync(path, bytes);
  chmodSync(path, 0o644);
}

mkdirSync(outDir, { recursive: true });
copyTree(join(repoDir, 'app'), join(outDir, 'app'));
if (existsSync(join(repoDir, 'screenshots'))) {
  copyTree(join(repoDir, 'screenshots'), join(outDir, 'screenshots'));
}

const dossier = buildDossier(outDir, DOSSIER_CAPS);
writeDossierDirect(join(outDir, 'dossier.json'), dossier);
