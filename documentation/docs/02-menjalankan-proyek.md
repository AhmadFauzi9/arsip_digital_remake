---
title: 02. Menjalankan proyek
sidebar_position: 2
---

## Persiapan

Gunakan Node.js 20.9 atau lebih baru dan pnpm 12.23.0.
Jalankan dari `E:\xampp\htdocs\arsip_digital`.
Frontend dan dokumentasi mempunyai paket serta lockfile masing-masing.

## Frontend

```powershell
pnpm --dir frontend install --frozen-lockfile
pnpm --dir frontend dev
```

Buka http://localhost:3000/login. Rute `/` mengarah ke `/login`.
Masuk dengan salah satu [akun dummy](panduan-menu/01-login.md) untuk membuka
dashboard `/home`; `/dashboard` menjadi alias `/home`. Tanpa sesi demo, halaman
portal mengarah ke login. Pembatas ini hanya berjalan di frontend; belum ada
autentikasi backend atau otorisasi server.
Frontend berjalan melalui Next.js, bukan langsung dari Apache XAMPP.
Go dan MySQL belum dibutuhkan untuk mencoba login.

## Dokumentasi

Pada terminal lain:

```powershell
pnpm --dir documentation install --frozen-lockfile
pnpm --dir documentation start
```

Buka http://localhost:3003. Port berbeda agar tidak bertabrakan dengan frontend
dan layanan lain yang sudah memakai port 3001 pada lingkungan ini.

## Pemeriksaan dan build

```powershell
pnpm --dir frontend lint
pnpm --dir frontend build
pnpm --dir documentation build
```

Hentikan server pengembangan frontend sebelum build pada folder yang sama
karena keduanya memakai `.next`. Setelah build, jalankan `pnpm --dir frontend start`
untuk produksi lokal atau kembali ke `pnpm --dir frontend dev` untuk mengedit.
Jalankan `pnpm --dir documentation serve` untuk melihat build dokumentasi.

Jika server dev masih digunakan, jalankan build pemeriksaan pada cache terpisah:

```powershell
$env:ARSIP_VERIFY_BUILD = '1'
pnpm --dir frontend build
pnpm --dir frontend start --hostname 127.0.0.1 --port 3100
```

Kedua perintah harus memakai nilai environment yang sama. Mode ini menyimpan
hasil pada `frontend/.next-verify/`; dev normal tetap memakai `.next/`.
Setelah server pemeriksaan dihentikan, hapus variabel pada terminal tersebut
dengan `Remove-Item Env:ARSIP_VERIFY_BUILD` sebelum menjalankan perintah normal.
Folder pemeriksaan diabaikan Git dan ESLint. Ini hanya pemisahan cache lokal,
tidak mengubah fitur atau mengaktifkan backend.

Dokumentasi memakai Docusaurus 3.9.2 seperti SI-MATSAMA. File
`documentation/pnpm-workspace.yaml` mengunci Webpack 5.105.0 karena webpackbar
di versi Docusaurus ini tidak cocok dengan perubahan Webpack mulai 5.106.
Skrip donasi `core-js` dan `core-js-pure` dinonaktifkan secara spesifik;
keduanya tidak diperlukan untuk menghasilkan dokumentasi. Pertahankan pengaturan
tersebut ketika menginstal ulang dependensi.

Jika port dipakai, hentikan server proyek yang sebelumnya berjalan atau gunakan
`pnpm --dir frontend dev --port 3002`. Jangan menghentikan proses proyek lain.

Pada pemeriksaan halaman akun 21 Desember 2026, port 3000 mengarah ke
SI-MATSAMA sumber. Untuk membuka proyek baru tanpa benturan:

```powershell
pnpm --dir frontend dev --hostname 127.0.0.1 --port 3100
```

Buka http://127.0.0.1:3100/profil. Pastikan direktori terminal adalah proyek
`E:\xampp\htdocs\arsip_digital`, bukan checkout sumber di WSL.
