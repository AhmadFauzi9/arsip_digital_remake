---
title: 03. Profil Saya
sidebar_position: 3
---

## Membuka Profil Saya

Untuk peran Siswa, halaman ini menampilkan identitas/NIS/NISN, pengaturan
username/password yang berlaku pada login dummy, serta biodata siswa sebagai
teks. Ikuti [panduan Akun Siswa](16-akun-siswa.md). Uraian form biodata guru
di bawah berlaku untuk portal Admin/Guru.

Buka **Akun → Profil Saya**, atau cari `biodata`, `NIP` atau `profil` di navbar.
Halaman `/profil` menggabungkan profil dan biodata. Tautan lama `/biodata`
mengarahkan ke halaman ini. Aktivitas dan Keamanan Akun tetap terpisah.

## Tampilan responsif

Kolom form mengikuti lebar panel yang tersedia. Saat panel menyempit, misalnya
karena DevTools atau sidebar terbuka, biodata, pengaturan akun dan password
tersusun satu kolom. Pada panel lebar, biodata/pengaturan akun memakai dua kolom
dan password dapat memakai tiga kolom.

## Biodata Diri

1. Isi nama lengkap, NIP / NIY, tempat/tanggal lahir, jenis kelamin dan nomor HP.
2. Nama wajib diisi; tanggal lahir tidak boleh melewati hari ini di Jakarta.
3. Klik **Simpan**. Contoh: Guru Contoh, NIP 123456789, lahir 21 Desember 1990.
4. Kartu menampilkan nama, NIP / NIY dan tanggal lahir yang sudah disimpan,
   dengan posisi rata tengah. Kolom kosong menampilkan **Belum diisi**.
5. Pada tanggal ulang tahun sesuai waktu Jakarta, kartu menampilkan ucapan ulang
   tahun. Tanggal 29 Februari hanya cocok saat 29 Februari.

Nama hanya diedit di bagian ini. Navbar, sidebar dan dashboard memakai nama yang
sama. **Batal** di sini hanya membatalkan draft biodata.

## Pengaturan Akun

1. Ubah username (minimal 3 karakter) atau email, lalu isi Password Saat Ini
   dengan teks contoh. Verifikasi password nyata belum tersedia.
2. Klik ikon kamera di tepi kanan bawah lingkaran foto profil untuk langsung
   membuka pemilih file PNG/JPEG/WebP maksimal 1 MB. Foto langsung menjadi
   pratinjau. Teks kecil **Hapus Foto** berwarna merah lembut muncul di bawah
   nama pada kartu saat foto tersedia; inisial kembali setelah disimpan.
   Perubahan foto tetap diterapkan melalui **Simpan**.
3. Untuk mencoba ganti password, isi password baru dan konfirmasi yang sama,
   sepanjang 8–72 byte, beserta Password Saat Ini. Kosongkan jika tidak diubah.
4. Klik **Simpan** untuk menerapkan username, email dan foto sementara.
   Password dibersihkan setelah simpan. Nama dan biodata tidak ikut ditimpa.
5. **Batal** di bagian ini membatalkan draft pengaturan dan foto,
   tanpa membatalkan draft Biodata Diri.

Kedua form disimpan masing-masing. Menyimpan satu bagian tidak menyimpan draft
bagian lain. Email pemulihan diatur di Keamanan Akun; role tidak dapat diedit.
Pesan sukses dan info singkat memakai toast kanan bawah yang menutup otomatis.
Validasi/error memakai modal; tutup pesan untuk memperbaiki isian.

## Batas penyimpanan

Profil awal adalah contoh Admin untuk meninjau alur akun guru. Belum ada
pembatasan peran, autentikasi, unggah foto atau perubahan password nyata.
Perubahan hanya tersimpan dalam memori selama navigasi dashboard pada tab yang
sama. Reload, logout atau menutup tab menghapusnya. Tidak ada penyimpanan server,
localStorage, IndexedDB atau cookie untuk data ini.

Perubahan dicatat di [Aktivitas Akun](04-aktivitas-akun.md).
