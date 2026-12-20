---
title: 03. Profil akun
sidebar_position: 3
---

## Membuka profil

Pada navbar, buka **Akun Admin → Profil**. Route halaman adalah `/profil`.
Pratinjau yang sedang dijalankan tersedia di http://127.0.0.1:3100/profil.
Kartu identitas dan form mengikuti halaman Profil SI-MATSAMA.

## Mencoba perubahan

1. Isi Nama Lengkap, Username dan Email Akun dengan data contoh.
2. Nama wajib diisi, username minimal 3 karakter, email mengikuti format email.
3. Jika mengubah username/email, isi Password Saat Ini dengan teks contoh.
   Sistem belum memverifikasi password akun mana pun.
4. Pilih foto PNG/JPEG/WebP maksimal 1 MB. Gambar langsung menjadi pratinjau.
   Hapus Foto mengembalikan tampilan inisial setelah perubahan disimpan.
5. Untuk mencoba ganti password, isi Password Baru dan Konfirmasi dengan teks
   contoh yang sama, sepanjang 8–72 byte. Isi Password Saat Ini juga.
6. Gunakan ikon mata untuk melihat/menyembunyikan isi masing-masing input password.
7. **Simpan** menerapkan identitas/foto sementara. Navbar, sidebar dan sapaan
   dashboard memakai identitas yang sama. Password dibersihkan setelah simpan.
   Pesan simpan/validasi muncul sebagai toast di kanan bawah; tutup dengan ×
   atau tunggu 4 detik. Toast tetap menutup otomatis saat pointer berada di atasnya.
8. **Batalkan Perubahan** mengembalikan form ke profil terakhir yang diterapkan.

Role hanya ditampilkan; form tidak mengubah peran atau hak akses.
Profil awal adalah contoh Admin, bukan biodata guru atau siswa asli.

## Batas penyimpanan

Perubahan bertahan saat berpindah antarhalaman dashboard dalam tab yang sama.
Reload, logout, atau menutup tab menghapus perubahan. Foto hanya berupa objek
File dan URL blob lokal; tidak diunggah. Password tidak disimpan pada provider,
localStorage, IndexedDB, cookie atau server, dan tidak mengubah login pratinjau.

Aktivitas perubahan dapat dilihat di [Aktivitas Akun](04-aktivitas-akun.md).
