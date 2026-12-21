---
title: 01. Login
sidebar_position: 1
---

## Tujuan

Mencoba tampilan awal dan interaksi login sebelum autentikasi nyata dibuat.
Logo, ilustrasi dan geometri awal mengikuti SI-MATSAMA.

## Langkah mencoba

1. Buka http://localhost:3000/login.
2. Isi **Username atau Email**, misalnya `preview`.
3. Isi **Password** dengan teks contoh, misalnya `contoh-preview`.
4. Tekan ikon mata untuk menampilkan atau menyembunyikan password.
5. Tekan **MASUK**. Halaman membuka [dashboard pratinjau](02-dashboard.md).
6. Untuk mencoba **Lupa password?**, buka kembali login. Tombol menampilkan
   keterangan pemulihan belum tersedia.

Kolom kosong membuka modal **Periksa data**. Tutup pesan lalu lengkapi kolom
yang mendapat fokus. **Lupa password?** berada di kanan,
dengan jarak dari tombol MASUK. Tata letak menyesuaikan desktop dan ponsel.

## Hasil dan penyimpanan

Semua isian yang lolos validasi wajib isi hanya menjadi pemicu navigasi
pratinjau, bukan pemeriksaan akun. Tidak ada permintaan POST ke server, token
atau penyimpanan password. Password dikosongkan sebelum berpindah ke dashboard.
Dashboard memakai identitas contoh **Admin**, bukan username yang diketik.
Nilai form berada pada state komponen dan tidak bertahan setelah halaman dimuat ulang.

Panduan ini harus diperbarui sebelum proses login sebenarnya dihubungkan.
Penjelasan kode ada di [modul auth](../frontend/01-modul-auth.md).
