---
title: 05. Keamanan akun dan logout
sidebar_position: 5
---

## Batas pratinjau

Buka **Akun → Keamanan Akun** (`/keamanan-akun`). Tampilan mengikuti kartu
Authenticator, Kode Cadangan, Email Pemulihan dan tabel Sesi Login SI-MATSAMA.
Semua langkah adalah simulasi frontend. Gunakan password dan enam digit contoh,
misalnya `123456`, bukan password atau OTP asli.

## Menjelajahi alur pemulihan

1. Tekan **Siapkan Google Authenticator**, isi teks Password Saat Ini lalu Lanjutkan.
2. Kotak pratinjau menunjukkan posisi QR. Tidak ada QR atau kunci nyata yang
   dapat dipakai untuk memasang Authenticator.
3. Isi Kode Authenticator dengan enam digit contoh lalu tekan **Aktifkan Authenticator**.
   Badge menjadi **Aktif (simulasi)** dan kode cadangan contoh ditampilkan.
4. Tekan **Saya Sudah Menyimpan Kode** untuk menyembunyikan contoh kode.
5. **Buat Kode Cadangan Baru** dapat dicoba setelah simulasi Authenticator aktif.
   Semua kode diberi penanda tidak berlaku dan tidak dapat memulihkan akun.
6. **Verifikasi Email Pemulihan** membuka form password, kode Authenticator dan
   alamat contoh. Tombol Kirim Kode hanya menuju langkah berikutnya; tidak ada
   email terkirim. Isi enam digit contoh lalu Verifikasi Email.
7. **Ganti HP Authenticator** memperlihatkan langkah verifikasi HP lama dan
   konfirmasi HP baru. **Batal** menutup langkah tanpa mengganti status sebelumnya.

Keberhasilan simulasi tidak mengaktifkan TOTP, tidak memverifikasi alamat email,
dan tidak melindungi atau memulihkan akun nyata.

## Sesi login contoh

Tabel awal memiliki dua sesi contoh: sesi ini dan sesi lain. Tekan **Keluar dari
Sesi Lain**, isi teks password contoh dan Lanjutkan. Hanya baris sesi contoh lain
yang dihapus dari tampilan. Tidak ada token atau sesi server yang dicabut.

## Logout

1. Buka dropdown akun lalu **Logout**.
2. **Batal** menutup konfirmasi dan mempertahankan semua perubahan sementara.
3. **OK** membersihkan profil/foto, aktivitas dan status keamanan simulasi,
   kemudian kembali ke `/login`.

Saat masuk pratinjau lagi, identitas kembali menjadi Admin dan seluruh data
kembali ke contoh awal. Tidak ada logout API karena autentikasi belum dibuat.
