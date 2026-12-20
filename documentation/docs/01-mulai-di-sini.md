---
title: 01. Mulai di sini
slug: /
sidebar_position: 1
---

# Arsip Digital

Aplikasi ini membuat ulang SI-MATSAMA dengan struktur kode lebih rapi.
Frontend memakai Next.js 14.2.35, React 18.3.1, JSX dan Tailwind CSS.
Pengelolaan paket memakai pnpm 12.23.0.

## Yang sudah tersedia

| Bagian | Kondisi |
| --- | --- |
| Login | Tampilan dan interaksi pratinjau tersedia |
| Logo, ilustrasi, ikon login | Disalin dari SI-MATSAMA di WSL |
| Modul auth | MVC: model, controller, view; routing memakai pintu masuk modul |
| Dokumentasi | Situs Docusaurus dengan panduan dan catatan pengembangan |
| Dashboard | Banner, empat statistik, tiga grafik dan aktivitas dengan data contoh |
| Sidebar dan navbar | Menu SI-MATSAMA, collapse, submenu, dropdown akun/pengaturan dan logout pratinjau |
| Profil | Edit identitas, foto dan validasi ganti password; hanya state sementara |
| Aktivitas Akun | Data contoh dan riwayat tindakan simulasi pada tab yang sedang dibuka |
| Keamanan Akun | Alur coba Authenticator, kode cadangan, email dan sesi; tidak mengaktifkan keamanan nyata |
| Backend Go dan MySQL | Rencana tahap berikutnya; belum dibuat |
| Masuk | Membuka dashboard pratinjau, belum memproses akun |
| Lupa password | Pesan pratinjau; belum mengirim permintaan pemulihan |

Mulai dari [menjalankan proyek](02-menjalankan-proyek.md), lalu baca
[panduan login](panduan-menu/01-login.md). Untuk mengembangkan kode, baca
[arsitektur modular](pengembangan/01-arsitektur-modular.md) dan
[pola dokumentasi](pengembangan/02-pola-dokumentasi.md).

Catatan perubahan ada di [riwayat pengembangan](catatan/01-riwayat-perubahan.md).
Rencana tidak boleh dianggap sebagai fitur yang sudah tersedia.

Lanjutkan ke [panduan dashboard](panduan-menu/02-dashboard.md) untuk mencoba
sidebar, grafik, dropdown dan logout.

Menu akun kini membuka [Profil](panduan-menu/03-profil.md),
[Aktivitas Akun](panduan-menu/04-aktivitas-akun.md), dan
[Keamanan Akun](panduan-menu/05-keamanan-akun-dan-logout.md).
Perubahan hilang saat reload, keluar, atau menutup tab.
