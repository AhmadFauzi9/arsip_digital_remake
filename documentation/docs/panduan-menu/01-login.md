---
title: 01. Login
sidebar_position: 1
---

## Akun contoh

Login masih simulasi frontend. Tampilan tetap mengikuti SI-MATSAMA.
Semua akun berikut memakai sandi **`contoh123`**.

| Peran | Username | Nama |
| --- | --- | --- |
| Superuser | `superuser` | Superuser |
| Admin | `admin` | Admin Madrasah |
| Wali Kelas | `wali` | Siti Aminah |
| Guru Mapel | `guru` | Muhammad Yusuf |
| Siswa | `siswa` | Aditya Pratama |

Tersedia juga `admin2` (Admin Operator) dengan sandi yang sama. Peran superadmin
setara dengan superuser; akun contoh disediakan sebagai `superuser`.

## Langkah mencoba

1. Buka `/login`. Ikon **i** di dekat keterangan akses menampilkan akun contoh.
2. Isi username di atas atau email, misalnya `superuser@example.test`.
3. Isi sandi `contoh123`, lalu tekan **MASUK**.
4. Dashboard terbuka dengan identitas dan menu sesuai peran.
5. Untuk mengganti peran, buka menu akun, pilih **Logout**, lalu konfirmasi.
6. Masuk kembali memakai akun lainnya.

Isian kosong, akun nonaktif dan sandi salah membuka modal validasi. Ikon mata
menampilkan/menyembunyikan sandi. Pemulihan **Lupa password?** belum tersedia.
Menu [Daftar Akun Admin](14-daftar-akun-admin.md) hanya muncul untuk Superuser.
Dashboard/arsip masih pratinjau bersama, belum implementasi lengkap tiap peran.

## Hasil dan batas penyimpanan

ID sesi demo disimpan di sessionStorage tab, tanpa sandi. Reload mempertahankan
login akun bawaan, tetapi mengembalikan daftar akun dan perubahan fitur ke data
contoh. Akun admin/siswa baru hanya tersedia tanpa reload. Login siswa terhubung
ke Data Siswa dan editor akun siswa pada Profil Saya. Kredensial tabel Data Guru
dan editor Profil Admin/Guru masih terpisah dari registry login.

Fixture akun bersifat publik di frontend. Pembatas ini belum autentikasi atau
otorisasi server. Belum ada API, token, Go atau MySQL.
Lihat [sesi demo dan akun admin](../frontend/16-akun-demo-dan-admin.md).
