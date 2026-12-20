---
title: 02. Asal tampilan login
sidebar_position: 2
---

# Sumber tampilan login

Sumber: WSL Ubuntu, `/home/jipau/arsip-digital/frontend`, disalin 20 Desember 2026.

`src/app/(auth)/login/page.jsx` dari sumber dipindahkan menjadi
`src/modules/auth/views/LoginView.jsx`. Markup dan kelas tampilan dipertahankan.
State dan handler dipindahkan ke controller frontend; pemanggilan `/login`,
penyimpanan token dan redirect setelah autentikasi tidak disalin karena backend
belum termasuk tahap ini. Link lupa password menampilkan pesan pratinjau dan
prefetch dimatikan karena halaman pemulihan belum dibuat.

Pada tahap dashboard, handler MASUK memakai navigasi frontend ke `/home` untuk
mencoba alur aplikasi. Ini bukan hasil autentikasi dan tidak membuat sesi.

`login-reference.css`, `fontawesome.css`, `Icon.jsx`, `fontAwesome.mjs`, dan aset
yang dipakai login disalin byte demi byte. Daftar file dan SHA256 tersedia di
[manifest salinan](/evidence/login/si-matsama-copy-manifest.json).
Jalur pada manifest relatif terhadap `frontend/`. Lisensi font disertakan bersama aset.

CSS global aplikasi lama tidak dibawa seluruhnya agar modul lain tidak ikut
menumpuk dalam proyek baru. Reset dasar login dipertahankan di `globals.css`.
CSS khusus login dipertahankan; Tailwind memindai folder views juga.
Penyesuaian kecil setelah penyalinan: `.sim-forgot` memakai `display: block`
agar teks "Lupa password?" rata kanan dan margin atas/bawah berfungsi.
Hash CSS pada manifest tetap mencatat salinan sumber sebelum penyesuaian ini.

Tampilan awal mengikuti markup/aset sumber. Kesamaan piksel terhadap aplikasi
SI-MATSAMA yang berjalan harus diverifikasi melalui perbandingan browser pada
viewport yang sama; hash aset saja bukan bukti kesamaan render.

## Verifikasi hasil

- Build produksi dan lint lulus.
- Chromium headless: desktop 1440x900 dan ponsel 390x844 berhasil dirender,
  semua elemen gambar termuat, tidak ada overflow horizontal.
- Validasi wajib isi, tampil/sembunyikan password, pesan tombol masuk,
  pesan lupa password dan redirect `/` ke `/login` lulus pemeriksaan interaksi.
- Tidak ada request POST, penyimpanan localStorage, atau error browser/aset
  pada pemeriksaan tersebut.
- Screenshot: [desktop](/evidence/login/login-desktop.png) dan
  [ponsel](/evidence/login/login-mobile.png).
- Belum ada perbandingan piksel terhadap aplikasi SI-MATSAMA yang berjalan.

## Penyamaan versi dengan RADISTER

Next.js disamakan dengan RADISTER di `E:\xampp\htdocs\radister\frontend`:
Next.js 14.2.35 dan React/React DOM 18.3.1, sesuai paket terpasang dan lockfile
RADISTER saat diperiksa. Versi aplikasi ini dipatok tetap di `package.json`.

Pengelolaan dependensi berpindah ke pnpm 12.23.0; `package-lock.json` dihapus
dan diganti `pnpm-lock.yaml`. Konfigurasi Next.js dan ESLint disesuaikan untuk
Next.js 14. `pnpm build`, `pnpm lint`, dan instalasi offline dengan
`--frozen-lockfile` berhasil sesudah pergantian versi.
