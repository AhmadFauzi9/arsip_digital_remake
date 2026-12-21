---
title: 10. Hak Akses Pengguna
sidebar_position: 10
---

## Membuka halaman

Klik ikon pengaturan pada navbar → **Hak Akses Pengguna**, atau cari `hak akses`
pada pencarian navbar. Nama menu menggantikan Pengaturan yang terlalu umum.
Alamatnya `/settings/access`; tautan lama `/settings` otomatis mengarah ke sini.

Halaman ini menyiapkan alur pemberian izin per pengguna, tanpa perlu mengubah
pengguna menjadi Admin. Seluruh perubahan masih pratinjau frontend dan belum
menjadi pembatas akses nyata.

## Membaca bantuan

Penjelasan tidak lagi memenuhi halaman. Klik ikon **i** hijau untuk membuka
kotak informasi, seperti pola RADISTER:

- Di judul halaman: batas pratinjau dan fitur Rencana.
- Di header panel izin, dekat jumlah izin: aturan Lihat, pola akses serta
  penjelasan Admin terkunci/akun nonaktif sesuai pengguna terpilih.
- Di samping judul Pengguna: hubungan daftar akun dengan Data Guru.

Klik lagi, klik di luar kotak atau tekan Escape untuk menutup. Keyboard
Enter/Spasi dan sentuhan ponsel dapat dipakai. Status izin/jumlah perubahan
dan konfirmasi simpan tetap tampil sebagai bagian alur utama.

## Memilih pengguna

1. Pilih nama pada panel Pengguna di kanan. Pada ponsel panel berada di bawah izin.
2. Gunakan pencarian nama/username jika perlu. Silang mengosongkan pencarian.
3. Nama, username, jabatan awal dan status mengikuti data contoh dari Data Guru.
   Tambah/edit/hapus akun guru di sana akan memperbarui daftar di halaman ini.
4. Admin ditampilkan dengan ikon kunci: seluruh izin aktif dan tidak bisa diubah.
   Role pengguna hanya ditampilkan; halaman ini tidak mengubah role.

Akun guru nonaktif tetap dapat disiapkan izinnya. Status nonaktif tetap berlaku;
pemberian izin tidak mengaktifkan akun.

## Mengatur izin fitur

1. Pada panel kiri, centang izin yang diperlukan. Pilihannya menyesuaikan fitur,
   misalnya Lihat/Tambah/Edit/Hapus untuk Master Kelas, atau Lihat/Unggah/Unduh
   untuk arsip. Reset Sandi dan Status Akun berada pada Data Guru.
2. Mencentang tindakan otomatis mencentang **Lihat** pada fitur yang sama.
   Menonaktifkan Lihat menghapus seluruh tindakan fitur tersebut.
3. Cari nama fitur atau pilih kategori Master Data, Arsip Akademik, Administrasi.
   Filter hanya membatasi tampilan; izin yang tidak terlihat tidak ikut dicabut.
4. Jika perlu, pilih pola **Guru**, **Wali Kelas**, atau **Staf**. Pola mengganti
   seluruh draft pengguna terpilih. Ini pola izin, bukan pergantian role/jabatan.
5. Periksa jumlah izin ditambahkan/dicabut di footer, lalu **Simpan Akses**.
6. Modal menampilkan nama pengguna dan rincian perubahan. Klik **Simpan** untuk
   menerapkan pada memori frontend; **Batal** menutup modal sambil mempertahankan draft.

Contoh: pada Ahmad Fauzi, centang **Edit** di Data Guru. Lihat ikut aktif. Setelah
disimpan, berpindah ke Siti Aminah tidak memberinya izin yang sama; izin disimpan
masing-masing pengguna.

## Membatalkan perubahan

- **Batal** pada footer mengembalikan semua draft ke izin terakhir tersimpan.
- Jika memilih pengguna lain saat masih ada perubahan, modal meminta keputusan.
  **Kembali** mempertahankan draft; **Buang Perubahan** berpindah tanpa menyimpannya.
- Navigasi ke halaman lain meninggalkan draft yang belum disimpan. Izin yang
  sudah disimpan tetap bertahan saat navigasi internal dalam tab yang sama.

Pesan berhasil memakai toast kanan bawah. Penolakan/validasi memakai modal.
Profil, Aktivitas Akun dan Keamanan Akun milik sendiri tidak diatur di daftar ini.

## Batas pratinjau

Fitur bertanda **Rencana** belum memiliki halaman, tetapi pilihan izin disediakan
untuk meninjau alur mendatang. Dashboard/navbar masih memakai Admin contoh yang
sedang masuk; memilih guru tidak mengganti sesi atau menyembunyikan menu Admin.
Belum ada autentikasi, API otorisasi, perubahan hak akses di server atau MySQL.
Pembatasan halaman dan tindakan nyata harus dibuat serta diperiksa di backend
pada tahap berikutnya.

Reload, logout atau menutup tab mereset izin dan seluruh data contoh. Tidak ada
penyimpanan izin di localStorage/cookie. Lihat [Data Guru](07-data-guru.md) dan
[catatan teknis akses](../frontend/10-modul-access.md).
