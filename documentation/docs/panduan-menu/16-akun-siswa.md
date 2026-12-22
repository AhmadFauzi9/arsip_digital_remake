---
title: 16. Akun Siswa
sidebar_position: 16
---

## Tujuan dan kondisi berjalan

Setiap record Data Siswa memiliki akun login pratinjau yang terhubung ke biodata
tersebut. Admin/Superuser mengelola akun melalui Data Siswa; siswa mengganti
username/password miliknya melalui **Profil Saya**. Ini fitur frontend,
belum autentikasi server atau penyimpanan database.

## Akun awal

- Akun dibuat otomatis setelah Tambah Siswa atau impor berhasil. Username awal
  berbentuk `siswa<NIS>`, misalnya NIS `260099` menjadi `siswa260099`.
- Jika username sudah dipakai, ditambahkan akhiran `_1`, `_2`, dan seterusnya.
  Username unik terhadap akun siswa maupun akun demo peran lain.
- Sandi awal seluruh akun contoh adalah **`contoh123`**.
- Siswa contoh pertama, **Aditya Pratama** (NIS `260001`), memakai username
  **`siswa`** agar akun login contoh sebelumnya tetap dapat dicoba.
- Edit biodata/NIS tidak mengganti username atau sandi yang sudah dibuat.

Jika NIS diatur opsional dan dibiarkan kosong, username baru memakai dasar
`siswa` dengan akhiran unik. Kewajiban isian mengikuti
[Master Data Siswa](17-master-data-siswa.md).

## Mengelola melalui Data Siswa

1. Masuk sebagai Admin/Superuser, buka **Data Siswa**.
2. Kolom Username, Password dan Status Akun mengikuti akun siswa yang sama.
   Pencarian juga menerima username.
3. Ikon mata pada Password menampilkan/menyembunyikan sandi dummy.
4. Ikon reset di sebelah mata meminta konfirmasi. Setelah dikonfirmasi, sandi
   menjadi **`contoh-reset123`** dan sandi sebelumnya tidak berlaku.
5. Titik tiga baris menyediakan **Aktifkan/Nonaktifkan** akun. Akun nonaktif
   tidak dapat login; username/password tabel dikosongkan seperti Data Guru.
6. Status Akun terpisah dari Status Siswa (Aktif/Lulus/Pindah dan seterusnya).
   Menonaktifkan akun tidak mengubah status pendidikan siswa.
7. Hapus siswa meminta konfirmasi, sekaligus menghapus akun terkait.

Toolbar Data Siswa menyediakan Impor, Ekspor dan Hapus Terpilih. **Edit Terpilih
telah dihapus**; edit biodata melalui aksi Edit per siswa. Checkbox tetap dipakai
untuk ekspor atau hapus. Excel biodata tidak menyertakan username/password.

## Login dan mengubah akun sendiri

1. Logout melalui menu akun lalu konfirmasi. Masuk memakai username dan sandi
   dari tabel. Gunakan navigasi aplikasi, tanpa reload selama percobaan akun baru.
2. Buka menu akun → **Profil Saya**. Identitas/NIS/NISN dan biodata yang tampil
   berasal dari siswa tersebut, bukan data siswa lain.
3. Pada Pengaturan Akun, ubah username dan isi Password Saat Ini.
4. Untuk mengganti sandi, isi Password Baru serta konfirmasinya (8–72 karakter).
   Kosongkan keduanya bila hanya mengubah username.
5. Tekan **Simpan Akun**. Username duplikat, sandi lama salah atau konfirmasi
   tidak cocok membuka modal validasi. Sandi form dikosongkan setelah berhasil.
6. Logout dan masuk kembali memakai kredensial baru. Akun lama tidak lagi cocok.
   Saat Admin masuk kembali, tabel Data Siswa menampilkan username yang sama.

Biodata pada Profil Saya saat ini **hanya dapat dilihat**. Pengisian mandiri
oleh siswa/orang tua dan koordinasi Wali Kelas/Admin tetap
[tahap berikutnya](../pengembangan/04-rencana-biodata-mandiri.md).

## Penyimpanan dan batas

Biodata, foto dan akun siswa berada di satu store memori root. Navigasi serta
logout/login internal pada tab yang sama mempertahankannya, sehingga Admin
dapat membuat akun lalu mencoba masuk sebagai siswa. Reload atau menutup tab
mengembalikan fixture, sandi dan username awal. Akun baru hilang setelah reload;
ID sesi akun tersebut tidak dapat dipulihkan.

Master Kelas/Tahun dan fitur lain masih memiliki siklus pratinjau masing-masing;
master tambahan belum dipertahankan saat pergantian portal/logout.
ID sesi saja berada di sessionStorage; bukan password. Password dummy tersedia
di memori untuk demonstrasi, bukan pola penyimpanan akun produksi.
Profil Admin/Guru masih simulasi tersendiri, belum mengubah registry loginnya.
Belum ada API, backend, MySQL, atau akun orang tua terpisah.

Bukti tampilan pratinjau: [Profil Saya siswa pada ponsel](/evidence/akun-siswa-mobile.png).
