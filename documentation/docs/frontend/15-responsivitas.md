---
title: 15. Responsivitas aplikasi
sidebar_position: 15
---

DataToolbar juga mendukung halaman tanpa pencarian tabel, misalnya Berkas Siswa
yang memakai pencarian navbar. Atribut `data-has-search` mengatur susunan dua area
filter/aksi dan pengukuran tidak mencadangkan 180px untuk input yang tidak ada.
Panel filter dan kebab tetap memakai komponen bersama.

## Perilaku tampilan

- Filter tidak memakai geser horizontal. Lebar jumlah baris, urutan, tingkat,
  bagian dan tahun dipadatkan dari aturan bersama. Pada kartu sampai 600px,
  ikon filter membuka panel selebar maksimal 280px. Pencarian berada di antara
  filter dan kebab pada kartu sampai 600px; pada kartu lebih lebar, pencarian
  sejajar dengan filter selama tersedia minimal 180px untuk pencarian. Jika
  filter padat, pencarian menjadi baris kedua. Menu kebab dibatasi 164px.
- Opsi filter sampai layar 1024px memakai daftar khusus berfont Rubik 12px
  normal agar tidak membesar mengikuti popup bawaan perangkat. Jumlah baris di
  footer juga memakai kontrol yang sama; dropdown form lain tetap sebagaimana
  komponennya. Desktop lebih lebar tetap memakai select native.
- Navbar ponsel sampai 640px menampilkan logo dan ikon kaca pembesar. Tekan ikon
  untuk membuka modal Cari Halaman dengan fokus langsung pada input dan hasil
  navigasi. Enter membuka hasil pertama; klik hasil, silang atau Escape menutup.
  Pencarian ini mencari menu/halaman, belum isi arsip atau data siswa.
- Toolbar ikon berubah menjadi menu kebab pada kartu sampai 820px atau layar
  sampai 640px. Isi/urutan aksi dan validasinya tetap sama. Master Kelas/Tahun
  Ajaran tetap memakai tombol ikon langsung pada kolom Aksi sesuai ketentuan.
- Tambah Guru/Master Jabatan/Kelas/Tahun Ajaran berada di kanan header halaman,
  dengan ikon plus pada ponsel. Tambah master membuka modal, bukan form inline.
- Sidebar ponsel berada di atas navbar dengan tombol tutup, backdrop, scroll
  internal dan footer akun. Konten belakang tidak bisa diklik/di-Tab saat terbuka.
  Lebarnya 256px pada layar sampai 640px; tablet tetap 280px. Logo navbar ponsel
  memakai lebar responsif 104–140px agar sedikit lebih jelas.
- Kartu grafik dashboard, kolom Profil, Master Tahun Ajaran, kelompok Master
  Kelas dan Hak Akses mengikuti lebar konten yang tersedia, termasuk saat
  sidebar desktop terbuka. Form biodata/password turun kolom sesuai ruang panel.
- Judul/badge dapat membungkus dengan wajar. Modal dibatasi tinggi viewport,
  isi bergulir dan footer tetap tersedia, termasuk orientasi mendatar. Padding
  footer memperhitungkan safe area ponsel.
- Tabel dengan banyak kolom dan tabel edit massal tetap bergulir lokal di
  container tabel. Ini berbeda dari area filter; halaman tidak ikut melebar.
  Tampilan login desktop tetap mengikuti SI-MATSAMA; versi sempit memakai
  tata letak satu kolom yang sudah ada.

## Sumber aturan

| Bagian | Sumber |
| --- | --- |
| Filter/panel dan container data-panel | components/ui/DataToolbar.jsx, styles/master-data.css |
| Tambah pada header | components/ui/PageAddButton.jsx, page-heading.css |
| Pencarian navbar | modules/shell/views/NavbarSearch.jsx, controllers/useNavbarSearch.js |
| Toolbar desktop/kebab | components/ui/ActionToolbar.jsx, RowActionMenu.jsx dan CSS bersama |
| Status sidebar desktop/ponsel | modules/shell/controllers/ShellProvider.jsx |
| Fokus drawer dan scroll lock | useSidebarController.js, utils/scrollLock.js |
| Drawer di atas navbar | styles/layout/sidebar-grouped.css |
| Kolom kartu sesuai ruang | account.css, access.css, master-settings.css, dashboard-overview.css |
| Modal dan heading | components/form-dialog.css, page-heading.css |

Tema modal mengecualikan `#sidebar` meskipun drawer memiliki role dialog, agar
ukuran label/ikon navigasi tetap memakai style sidebar. Peralihan ke mode ponsel
tidak menganimasikan margin konten, sehingga tidak ada konten yang sesaat
terjepit oleh sisa lebar sidebar desktop.

Container queries dipakai agar perubahan ukuran karena sidebar ikut ditangani,
tanpa menyalin logika ukuran layar ke tiap view. CSS fitur tetap memakai token
radius/fokus/palet bersama. Tidak ada perubahan backend atau penyimpanan data.

## Pemeriksaan dan batasnya

Periksa login, dashboard, profil, aktivitas akun, keamanan akun, Data Guru,
Wali Kelas, Master Jabatan, Riwayat Penugasan, Master Kelas/Tahun dan Hak Akses.
Gunakan lebar 320, 360, 390, 430, 600, 768, 820, 1024, 1280, 1440 dan 1920px,
serta orientasi mendatar 844 × 390. Pastikan kontrol filter tidak melampaui
container dan tidak memiliki scroll horizontal, tabel hanya bergulir lokal,
serta pencarian/filter/pilihan tidak hilang karena resize.

Uji kebab dengan mouse/keyboard: urutan aksi sama, Escape/klik luar menutup,
aksi tetap menjalankan modal/validasi fitur. Periksa drawer dapat ditutup melalui
seluruh jalur, logo tidak tertutup navbar, fokus tidak keluar ke belakang,
dan scroll kembali normal setelah navigasi atau pergantian ukuran layar.

Uji modal tambah/detail/edit/import/export/hapus dan edit massal pada ukuran
ponsel, tablet serta mendatar. Cakupan dan hasil aktual dicatat pada changelog.
Pemeriksaan browser memakai Chrome headless dengan ukuran viewport simulasi;
perilaku keyboard layar dan safe area perangkat fisik tetap perlu pemeriksaan
langsung pada perangkat. Menu yang belum diimplementasikan tetap placeholder.
