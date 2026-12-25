---
title: 02. Dashboard dan navigasi
sidebar_position: 2
---

## Tujuan

Mencoba halaman utama beserta navigasi SI-MATSAMA sebelum backend disambungkan.
Masuk memakai [akun dummy](01-login.md), lalu buka `/home`.
Rute `/dashboard` juga mengarah ke `/home`.

## Isi dashboard

- Banner kampus dan sapaan sesuai akun masuk memakai desain SI-MATSAMA.
- Empat kartu: Total Siswa, Total Guru, Total Kelas, Tahun Ajaran.
- Tiga panel: kelengkapan berkas, kelengkapan raport STS/SAS semester 1–6,
  serta status pengambilan ijazah.
- Bagian aktivitas arsip menampilkan keadaan kosong.

Angka merupakan **Data contoh**, termasuk 169 siswa, 24 guru, 6 kelas,
tahun 2026/2027 dan grafik. Angka tidak dibaca dari MySQL atau arsip asli.
Panel grafik mempertahankan fixture presentasi dari SI-MATSAMA; kategori
berkas dan pengambilan ijazah bukan populasi yang sama.

## Langkah mencoba navigasi

Menu mengikuti peran demo. MASTER DATA hanya tersedia untuk Admin/Superuser;
Daftar Akun Admin hanya untuk Superuser. Sidebar dibagi menjadi MASTER DATA (guru/siswa), ARSIP AKADEMIK
(berkas, raport, ijazah, SKL, buku induk) dan ADMINISTRASI (surat menyurat).
Judul kelompok memakai garis pemisah; Dashboard tetap berada paling atas.
Pada sidebar mengecil, teks kelompok disembunyikan dan garis tetap terlihat.

Kolom di sebelah tombol sidebar dapat mencari halaman. Ketik `profil`,
`aktivitas`, `keamanan` atau `dashboard`, lalu pilih hasil atau tekan Enter.
Escape dan klik di luar menutup hasil pencarian. Pencarian ini hanya untuk
halaman yang tersedia. Khusus [Berkas Siswa](18-arsip-berkas-siswa.md), kolom navbar
berubah menjadi pencarian data berkas selama berada pada halaman tersebut.

1. Tekan **Refresh** untuk mencoba keadaan memuat lalu kembali ke data contoh.
   Tombol belum membaca data server.
2. Tekan tombol sidebar di kiri navbar untuk mengecilkan/membesarkan sidebar.
   Logo lengkap berganti menjadi ikon ketika sidebar mengecil.
3. Buka **Data Guru**, **Berkas Siswa**, **Arsip Raport**, **Ijazah**, **SKL**
   atau **Buku Induk Siswa** untuk melihat submenu sumber.
4. Saat sidebar mengecil, klik induk menu untuk membuka submenu di sampingnya.
   Klik di luar atau tekan Escape untuk menutupnya.
   Submenu [Data Guru](07-data-guru.md) sudah membuka halaman `/guru/data`.
   **Berkas Siswa** membuka `/berkas_siswa` dengan tabel dan unggah file lokal.
5. Menu halaman yang belum dibuat membuka toast keterangan pratinjau; tetap berada
   pada dashboard. Surat Menyurat dan tiga menu Buku Induk tetap nonaktif
   mengikuti sumber.
6. Buka ikon **Pengaturan** untuk melihat pilihan pengaturan, master dan register.
   Pilihan pengaturan masih menampilkan keterangan pratinjau. Dropdown akun
   membuka [Profil](03-profil.md), [Aktivitas Akun](04-aktivitas-akun.md) dan
   [Keamanan Akun](05-keamanan-akun-dan-logout.md).
7. Buka **Akun Admin**, lalu **Logout**. Pilih **Batal** untuk tetap di dashboard
   atau **OK** untuk membersihkan perubahan akun sementara dan kembali ke login.

Pada ponsel, sidebar mulai tertutup dan tampil sebagai panel di atas halaman.
Tombol sidebar, latar penutup dan Escape dapat menutup panel.

## Penyimpanan dan batas

Identitas awal Admin hanyalah profil tampilan dan dapat diubah sementara lewat
menu Profil. Tidak ada autentikasi, sesi, cookie,
token, permintaan API atau penyimpanan akun. Keadaan sidebar, submenu dan dialog
berada pada state React; tidak disimpan setelah pemuatan ulang.
Avatar memakai inisial lokal agar tidak memanggil layanan avatar eksternal.

Penjelasan teknis: [modul dashboard](../frontend/03-dashboard.md) dan
[shell navigasi](../frontend/04-shell-navigasi.md).
