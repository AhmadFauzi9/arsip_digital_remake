---
title: 01. Mulai di sini
slug: /
sidebar_position: 1
---

# Arsip Digital

Pembuatan ulang SI-MATSAMA dengan frontend Next.js 14.2.35, React 18.3.1,
JSX dan Tailwind CSS. Paket dikelola memakai pnpm 12.23.0. Seluruh fitur di
bawah masih pratinjau frontend; backend Go, MySQL dan autentikasi server belum dibuat.

## Menu yang sudah tersedia

| Bagian | Panduan dan kondisi |
| --- | --- |
| Login dan sesi demo | [Lima peran](panduan-menu/01-login.md), pencocokan akun dummy, logout; bukan autentikasi server |
| Dashboard | [Banner, statistik dan grafik](panduan-menu/02-dashboard.md); jumlah kelas/tahun mengikuti master, statistik siswa/guru dan grafik masih contoh |
| Profil dan biodata | [Profil Saya](panduan-menu/03-profil.md), [alias Biodata](panduan-menu/06-identitas-biodata.md), foto dan pengaturan akun; akun siswa memakai record master yang sama |
| Aktivitas dan keamanan akun | [Aktivitas](panduan-menu/04-aktivitas-akun.md), [Keamanan/Logout](panduan-menu/05-keamanan-akun-dan-logout.md); riwayat dan keamanan simulasi |
| Data Guru | [Biodata, akun dan kepegawaian](panduan-menu/07-data-guru.md); tambah/impor boleh membawa wali/jabatan awal opsional |
| Setor Nilai | [UH/STS, draft, setoran dan pemantauan Admin](panduan-menu/32-setor-nilai.md), terhubung periode/master; masih memori frontend |
| Guru Mapel | [Penugasan kelas–mapel per tahun/semester](panduan-menu/30-guru-mapel.md), edit banyak guru, Excel, pengakhiran dan riwayat; sumber dari Mata Pelajaran |
| Wali Kelas | [Penugasan guru per kelas/tahun](panduan-menu/11-wali-kelas.md), akun guru bersama dan jumlah siswa |
| Master Jabatan | [Katalog jabatan dan beberapa guru per jabatan](panduan-menu/12-koordinator.md); menggantikan nama Koordinator |
| Riwayat Penugasan | [Periode wali/jabatan/mapel](panduan-menu/13-riwayat-penugasan.md), detail dan Excel; Salin ke Tahun Aktif baru untuk wali/jabatan |
| Guru Nonaktif | [Status akun, alasan/tanggal dan aktivasi](panduan-menu/29-guru-nonaktif.md), terpisah dari kepegawaian dan pengakhiran tugas |
| Data Siswa | [Biodata Buku Induk](panduan-menu/15-data-siswa.md), [akun siswa](panduan-menu/16-akun-siswa.md), tambah/impor dan edit per siswa |
| Alumni | [Penetapan kelulusan, pembatalan, Excel dan cetak](panduan-menu/28-alumni.md) dengan identitas siswa yang sama |
| Master Data Siswa | [Wajib/opsional isian biodata](panduan-menu/17-master-data-siswa.md), validasi bersama dan template |
| Berkas Siswa | [Daftar aktif, Arsip Tersimpan, Sampah dan Log Upload](panduan-menu/18-arsip-berkas-siswa.md); sumber siswa dari master, PDF lokal dan dummy |
| Pemantauan Berkas | [Catatan rancangan pemulihan otomatis](panduan-menu/18-arsip-berkas-siswa.md); halaman rencana, belum worker/polling/retry nyata |
| Raport Semester dan STS | [Semester](panduan-menu/19-arsip-raport-semester.md), [STS](panduan-menu/20-arsip-raport-sts.md); batch maksimal 50 PDF/1 MB per PDF, OCR belum berjalan |
| Arsip dan Trash Ijazah | [Arsip](panduan-menu/21-arsip-ijazah.md), [Trash](panduan-menu/22-trash-ijazah.md), data/PDF dummy dan alur lokal |
| Riwayat dan Log Ijazah | [Riwayat perubahan](panduan-menu/23-riwayat-ijazah.md), [Log Upload](panduan-menu/24-log-upload-ijazah.md) |
| Arsip dan Log SKL | [Arsip SKL](panduan-menu/25-arsip-skl.md), [Log Upload](panduan-menu/26-log-upload-skl.md); Trash/Riwayat SKL belum halaman terpisah |
| Kleper | [Indeks siswa A–Z](panduan-menu/27-kleper.md), ekspor sesuai filter dan cetak portrait |
| Mata Pelajaran | [Kode, induk, nama, urutan dan status](panduan-menu/31-master-mata-pelajaran.md), seluruh data dengan kolom/aksi RADISTER dan identitas lama tetap tersimpan |
| Leger Nilai | [Tabel interaktif mengikuti pola RADISTER](panduan-menu/33-leger-nilai.md), tab nilai/pendukung, statistik, impor DKN, simpan/kunci, ekspor dan pratinjau raport; state masih sementara |
| Master Kelas/Periode | [Kelas](panduan-menu/08-master-kelas.md), [Periode Akademik](panduan-menu/09-master-tahun-ajaran.md), tahun/semester aktif dan status pengisian nilai |
| Hak Akses dan admin | [Hak Akses Pengguna](panduan-menu/10-hak-akses-pengguna.md), [Daftar Akun Admin](panduan-menu/14-daftar-akun-admin.md); penjagaan peran frontend, izin granular belum diterapkan merata |

Sidebar/navbar menyediakan navigasi responsif, pencarian halaman dan menu akun.
Item navigasi yang belum mempunyai route tetap pratinjau, bukan fitur selesai.
Buku Induk sebagai keluaran lengkap, surat menyurat, pengisian biodata mandiri,
OCR dan penyimpanan nilai backend RADISTER masih rencana. Setor Nilai dan Leger
Nilai sudah terhubung dalam sesi frontend; penerbitan PDF raport belum dibuat.

## Susunan menu guru

Pada Master Data tersedia dua induk setingkat. **Data Guru** berisi
**Daftar Guru** (biodata, akun, kepegawaian) dan **Guru Nonaktif**.
**Penugasan Guru** berisi **Guru Mapel, Wali Kelas, Master Jabatan, Riwayat
Penugasan**. Semua menggunakan identitas guru yang sama; pemisahan navigasi
tidak menyalin data. URL lama tetap berlaku.

## Penyimpanan pratinjau

- Root menyimpan biodata/akun/aturan isian siswa, alumni, registry akun login dan
  Berkas Siswa/lognya. Data bertahan selama logout/login internal dalam tab yang
  sama, lalu direset ketika reload/menutup tab.
- Provider dashboard menyimpan master kelas/tahun, guru, wali, jabatan, mapel,
  riwayat tugas, raport, ijazah, SKL, profil dan hak akses. Data bertahan selama
  navigasi portal; reload/logout/pergantian ID akun portal mengembalikan fixture.
- sessionStorage hanya menyimpan ID sesi dummy, bukan bukti autentikasi server.
  Akun guru pada Data Guru belum menjadi registry login portal; akun siswa sudah
  terhubung. Lihat [sesi demo](frontend/16-akun-demo-dan-admin.md).

## Mengosongkan kolom isian

Klik silang pada isian terisi untuk mengosongkan lalu melanjutkan mengetik.
Dropdown, checkbox dan pemilih file tidak mendapat silang tambahan. Password
memiliki tombol mata tersendiri. Isian terkunci tidak dapat difokuskan; nilai
identitas tetap pada editor memakai StaticField bila sesuai alur.

Mulai dari [menjalankan proyek](02-menjalankan-proyek.md), lalu ikuti panduan menu.
Pengembang membaca [arsitektur](pengembangan/01-arsitektur-modular.md),
[token desain](pengembangan/03-token-desain.md) dan [pola dokumentasi](pengembangan/02-pola-dokumentasi.md).
Bukti pekerjaan lama ada di [riwayat perubahan](catatan/01-riwayat-perubahan.md);
cakupan pemeriksaan dokumentasi terbaru ada di [audit dokumentasi](catatan/02-audit-dokumentasi.md).
