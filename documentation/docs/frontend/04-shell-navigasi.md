---
title: 04. Shell, sidebar dan navbar
sidebar_position: 4
---

## Alur layout

Sidebar memiliki judul kelompok seperti pola RADISTER: **MASTER DATA**
(Data Guru, Data Siswa), **ARSIP AKADEMIK** (Berkas Siswa, Arsip Raport,
Ijazah, SKL, Buku Induk Siswa), dan **ADMINISTRASI** (Surat Menyurat).
Dashboard berada di atas kelompok. Judul berhuruf kapital disertai garis
horizontal, dan menjadi pemisah garis saat sidebar mengecil.

Susunan kelompok berasal dari `sections` pada `models/navigation.js`, memakai
referensi parent/submenu yang sama dengan flyout. Pengelompokan tidak menambah
route, izin atau implementasi fitur; menu nonaktif tetap nonaktif.

`app/(dashboard)/layout.jsx` memanggil `DashboardShell` melalui API publik modul
`@/modules/shell`. Shell memasang provider, sidebar dan navbar sekali, lalu
menampilkan isi halaman sebagai children. Halaman berikutnya dalam grup ini
dapat memakai navigasi yang sama tanpa menyalin komponen layout.

| File di `modules/shell/` | Tanggung jawab |
| --- | --- |
| `models/navigation.js` | Susunan menu asli SI-MATSAMA, grup dan kondisi aktif |
| `models/preview.js` | Izin khusus tampilan pratinjau; identitas dibaca dari modul account |
| `controllers/ShellProvider.jsx` | State sidebar serta satu dialog bersama untuk pemberitahuan/logout |
| `controllers/useSidebarController.js` | Submenu, tooltip, flyout, klik luar, Escape dan respons ponsel |
| `controllers/useNavbarController.js` | Dropdown navbar, klik luar, Escape dan handler aksi pratinjau |
| `views/Sidebar.jsx` | Markup sidebar sumber dengan logo lengkap/ikon |
| `views/TopNavbar.jsx` | Markup navbar sumber, akun dan pengaturan |
| `views/DashboardShell.jsx` | Komposisi shell dan children halaman |

## Ukuran dan aset

Ukuran mengikuti sumber terkini: sidebar 224px saat terbuka dan 64px saat
mengecil, melalui token pada `styles/dashboard-compact.css`. Ponsel sampai
768px memakai overlay. CSS grouped sidebar dan navbar disalin dari sumber;
stylesheet sidebar lama yang tidak dipakai tidak ikut dibawa.

Logo memakai `/logos/SI-MATSAMA_logo_putih.svg` dan
`/logos/SI-MATSAMA_icon_putih.svg`. Rubik Latin disalin dari cache build sumber
dan dimuat lokal; lisensi OFL disertakan. `Icon`, `Avatar`, `Breadcrumb` dan
`Modal` berada di `components/ui/` agar tidak dibuat ulang oleh tiap fitur.

## State dan aksi

Status sidebar hanya berada di memori. Pada pemuatan awal ponsel, provider
menutup sidebar. Pilihan membuka/mengecilkan tidak memakai cookie atau
localStorage. Ini berbeda dari sumber yang sudah memiliki akun/backend.

Menu yang belum diimplementasikan mencegah navigasi dan membuka dialog
pratinjau berupa toast. Prefetch ke route tersebut dimatikan agar tidak meminta halaman
yang belum tersedia. Profil, Aktivitas Akun dan Keamanan Akun kini memakai
route nyata di modul account. Register, pengaturan dan notifikasi tetap berupa
keterangan pratinjau. Semua halaman tersebut belum menjalankan operasi server.

Logout meminta konfirmasi melalui `Modal` bersama. OK menjalankan navigasi
ke `/login` setelah `resetAccount()` membersihkan profil/foto, aktivitas dan
keamanan simulasi; Batal menutup dialog tanpa mereset data. Tidak ada sesi server yang dihapus karena
proyek belum memiliki autentikasi.

Izin pada `preview.js` hanya untuk menampilkan bentuk menu Admin. Izin tersebut
tidak boleh dipakai sebagai otorisasi saat backend nantinya dibuat.

## Menu aktif, hover dan toast

Mengikuti referensi gambar operator, menu utama aktif/induk terbuka memakai
hijau #0b8b57, submenu aktif dan hover sidebar memakai #175c4e, ikon menjadi
putih dan sudut menu 8px. Hover dropdown navbar memakai hijau dengan teks putih.
Warna hover tidak diterapkan ke menu nonaktif.

`components/ui/ToastProvider.jsx` dipasang sekali di root layout. Informasi
menu pratinjau, simpan/validasi profil, langkah keamanan dan lupa password
memakai `useToast`. Notifikasi muncul di kanan bawah, maksimal tiga, dapat
ditutup dan hilang otomatis setelah 4 detik, termasuk saat pointer berada di atasnya.
Pesan baru dengan kunci yang sama memulai ulang waktu tampil. Informasi memakai
latar hijau muda #e7f5ed, teks hijau tua #075443 dan aksen #0b8b57;
sudut toast memakai radius 18px. Kesalahan memakai latar
merah muda #fff1f2 dengan teks merah tua. Bingkai dan bayangan membedakan toast
dari konten halaman. Outline putih luar dihapus; hanya border sesuai warna
toast dan bayangan lembut yang dipertahankan.
Kesalahan memakai role alert, informasi memakai status. Banner pratinjau pada
halaman akun juga menjadi toast dan tidak lagi memakan ruang konten.
Konfirmasi Logout tetap dialog dengan Batal/OK. Jarak bawah toast 20px pada
desktop dan 16px pada ponsel, ditambah safe area perangkat.

## Pencarian navbar dan heading ringkas

Form pencarian berada di samping kanan toggle sidebar. `NavbarSearch` memakai
controller `useNavbarSearch` dan model `searchPages` pada modul shell.
Pencarian mencocokkan nama/kata kunci halaman yang sudah tersedia: Dashboard,
Profil, Aktivitas dan Keamanan Akun. Klik hasil atau Enter membuka halaman;
Escape/klik luar menutup hasil. Query dihapus setelah berpindah halaman.
Pencarian siswa, NISN, kelas atau dokumen belum disambungkan ke backend.

Heading halaman memakai judul responsif 16–20px, kotak ikon 34px dan ikon 20px.
Ukuran diterapkan bersama pada dashboard dan halaman akun, tanpa mengubah
ukuran kartu statistik atau judul panel.
