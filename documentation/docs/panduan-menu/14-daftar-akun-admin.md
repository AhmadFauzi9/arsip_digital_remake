---
title: 14. Daftar Akun Admin
sidebar_position: 14
---

## Tujuan

Superuser mengelola akun admin contoh melalui **Administrasi → Daftar Akun Admin**.
Rute `/settings/admin-accounts` juga memeriksa peran; pengguna lain melihat
keterangan halaman khusus Superuser tanpa daftar atau form akun.

## Langkah dan contoh

1. [Masuk sebagai superuser](01-login.md), lalu buka **Daftar Akun Admin**.
2. Tabel menampilkan nama, username dan status. Sandi tidak ditampilkan.
3. Tekan **Tambah Akun Admin**, isi nama `Operator Baru`, username `operator3`,
   sandi contoh minimal 8 karakter, serta status aktif. Tekan **Simpan**.
4. Cari nama/username untuk mempersempit daftar. Jumlah tampilan di atas/bawah
   tabel selalu sinkron.
5. Titik tiga baris menyediakan **Edit**, **Nonaktifkan/Aktifkan** dan **Hapus**.
   Sandi kosong saat edit mempertahankan sandi lama. Username harus unik.
6. Perubahan status dan penghapusan meminta konfirmasi. Akun nonaktif/dihapus
   tidak dapat dipakai untuk login dummy pada percobaan tersebut.
7. Logout, kemudian masuk sebagai `operator3` dengan sandi yang dibuat.
   Gunakan navigasi aplikasi tanpa reload selama percobaan.

Semua akun baru berperan Admin. Halaman ini tidak membuat/mengubah Superuser.
Sukses tampil sebagai toast; kesalahan/validasi tampil sebagai modal.

## Hasil dan batas penyimpanan

Perubahan hanya berada di memori frontend dan bertahan saat logout/login internal
pada tab yang sama. Reload mengembalikan akun bawaan; akun baru hilang.
ID sesi disimpan di sessionStorage, tanpa sandi. Registry demo belum terhubung ke
kredensial tabel Data Guru atau editor Profil. Ini belum otorisasi server/database.
