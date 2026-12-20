---
title: 03. Modul dashboard
sidebar_position: 3
---

## Sumber dan batas adopsi

Sumber: `/home/jipau/arsip-digital/frontend` di WSL Ubuntu, beserta
`docs/plans/DASHBOARD_DESIGN_LOCK_SI_MATSAMA.md` pada proyek sumber.
Komponen `DashboardOverview`, empat kartu statistik, tiga grafik, CSS overview,
gambar kampus dan divider disalin langsung. Desain terkunci sumber dipertahankan:
banner hijau, urutan kartu/panel, warna kategori, legenda, aktivitas dan breakpoint.

CSS dashboard overview awalnya disalin utuh. Import serta pembagian file diubah agar
memenuhi modul MVC. Data API sumber diganti fixture frontend dan diberi label
**Data contoh**. Avatar eksternal diganti inisial lokal.

Manifest sumber beserta hash awal dan hasil penyesuaian tersedia pada
[manifest dashboard](/evidence/dashboard/source-manifest.json).
Jalur `source` relatif terhadap frontend SI-MATSAMA; `target` relatif terhadap
frontend proyek baru. Manifest mencatat file yang disalin, bukan seluruh file
baru yang ditulis untuk controller atau provider.

## File dan tanggung jawab

Semua jalur relatif terhadap `frontend/src/`.

| File | Peran |
| --- | --- |
| `app/(dashboard)/home/page.jsx` | Entry point memakai ekspor publik dashboard |
| `app/(dashboard)/dashboard/page.jsx` | Alias menuju `/home`, tanpa salinan view |
| `modules/dashboard/index.js` | Ekspor `DashboardView` |
| `modules/dashboard/models/dashboard.js` | Statistik dan fixture grafik dalam satu sumber |
| `modules/dashboard/controllers/useDashboardController.js` | Memasok fixture/identitas dan state refresh |
| `modules/dashboard/views/DashboardView.jsx` | Banner, heading, kartu, panel dan aktivitas |
| `modules/dashboard/components/` | Kartu dan tiga grafik yang menerima prop data |
| `styles/dashboard-overview.css` | Geometri dan warna dashboard dari sumber |

## Perjalanan data

```mermaid
flowchart LR
  Login[MASUK pada login] --> Route[Route /home]
  Route --> View[DashboardView]
  View --> Controller[useDashboardController]
  Controller --> Model[Fixture dashboard]
  Controller --> Shell[useShell publik]
  Model --> Cards[Kartu dan grafik]
```

`DASHBOARD_DEMO_STATS` memberikan nilai empat kartu. Fixture berkas, raport dan
ijazah dipindahkan dari komponen sumber ke model tanpa mengubah isi datanya.
Komponen grafik memakai default prop dari model, sehingga nanti dapat menerima
data nyata tanpa menduplikasi tampilan. Diagram tidak menunjukkan API/database
karena keduanya belum dibuat.

Refresh hanya menjalankan state memuat selama 200ms. Timer dibersihkan ketika
komponen dilepas. Aktivitas memakai daftar kosong, bukan riwayat unggahan pengguna.

## Cara memeriksa

Radius banner, kartu statistik dan panel mengikuti `--radius-card` (24px);
container grafik di dalam panel memakai `--radius-inset` (12px). Nilai ini
dibagi dengan menu akun melalui token desain global.

Jalankan lint/build frontend. Periksa empat kartu, tiga panel, gambar, font lokal,
refresh dan responsivitas. Screenshot implementasi tersedia pada
[desktop](/evidence/dashboard/desktop-1440.png) dan
[ponsel](/evidence/dashboard/mobile-390.png).
Salinan kode/aset bukan bukti kesamaan piksel dengan seluruh aplikasi sumber.

## Penyesuaian tinggi kartu grafik

Pada 21 Desember 2026, ketiga kartu grafik sedikit diperpendek atas permintaan
pengguna. Padding vertikal menjadi 14px, tinggi minimum isi berkas/raport memakai
satu token bersama 148px, donut maksimal 156px dan SVG ijazah maksimal 124px.
Jarak legenda serta baris raport dirapatkan. Data, ukuran teks dan urutan panel
tetap mengikuti implementasi sebelumnya.
