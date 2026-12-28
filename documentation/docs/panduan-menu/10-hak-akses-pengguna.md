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
  alasan hak akses terkunci/akun nonaktif sesuai pengguna terpilih.
- Di samping judul Pengguna: hubungan daftar akun dengan Data Guru.

Klik lagi, klik di luar kotak atau tekan Escape untuk menutup. Keyboard
Enter/Spasi dan sentuhan ponsel dapat dipakai. Status izin/jumlah perubahan
dan konfirmasi simpan tetap tampil sebagai bagian alur utama.

## Memilih pengguna

1. Pada desktop, pilih nama pada panel Pengguna di kanan. Pada ponsel/tablet,
   kartu pemilih berada **di atas kartu hak akses** dan hanya menampilkan form
   pencarian. Daftar seluruh guru tidak ditampilkan saat pencarian kosong.
2. Gunakan pencarian nama/username jika perlu. Silang mengosongkan pencarian.
   Ketik nama/username untuk menampilkan hasil lalu pilih pengguna; Enter pada
   pencarian memilih hasil pertama. Setelah dipilih, hasil disembunyikan dan
   nama pengguna aktif tampil di kartu hak akses. Escape atau klik luar menutup
   hasil. Perpindahan dengan perubahan belum disimpan tetap meminta konfirmasi.
3. Nama, username, jabatan awal dan status mengikuti data contoh dari Data Guru.
   Tambah/edit/hapus akun guru di sana akan memperbarui daftar di halaman ini.
4. Superuser/Superadmin selalu memiliki akses penuh dan ditampilkan dengan ikon
   kunci. Saat masuk sebagai Superuser, akun Admin dapat dipilih dan diatur.
   Saat masuk sebagai Admin, akun Admin sendiri maupun Admin lain terkunci;
   Admin tetap dapat mengatur akun guru. Role tidak diubah melalui halaman ini.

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

Contoh pengaturan Admin: masuk dengan `superuser`, pilih `Admin Madrasah`,
hapus centang **Hapus Data Guru**, lalu **Simpan Akses → Simpan**. Berpindah ke
pengguna lain lalu kembali: pilihan Admin tersebut mengikuti hasil simpan.
Hak akses bawaan Admin penuh sampai diubah; ikon kunci menjelaskan izin edit,
bukan berarti semua akun yang terkunci selalu memiliki semua izin.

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
untuk meninjau alur mendatang. Dashboard/navbar mengikuti akun login dummy;
memilih guru di editor tidak mengganti sesi. Override izin belum diterapkan
sebagai penjagaan seluruh halaman/tombol. Belum ada autentikasi server,
API otorisasi, perubahan hak akses di server atau MySQL.
Pembatasan halaman dan tindakan nyata harus dibuat serta diperiksa di backend
pada tahap berikutnya.

Reload, logout atau menutup tab mereset izin dan seluruh data contoh. Tidak ada
penyimpanan izin di localStorage/cookie. Lihat [Data Guru](07-data-guru.md) dan
[catatan teknis akses](../frontend/10-modul-access.md).

## Cakupan katalog saat ini

Guru Mapel tercatat dengan Lihat/Kelola/Impor/Ekspor, tetapi halaman tetap
dibatasi peran Admin/Superuser. Izin granular pada editor belum menjadi
penjagaan menyeluruh semua route/tombol. Katalog masih memberi label Rencana
pada Raport/Ijazah/SKL melalui ready=false, walaupun halaman pratinjaunya sudah
tersedia. Label tersebut belum diselaraskan pada kode; gunakan panduan menu
untuk mengetahui kemampuan yang benar-benar dapat dicoba. Alumni/Kleper belum
memiliki entri izin tersendiri. Ini catatan kondisi kode, bukan fitur akses baru.

Mata Pelajaran mempunyai entri Lihat/Tambah/Edit/Hapus sebagai katalog izin pratinjau. Halaman dan mutasi masih memakai guard peran Admin/Superuser, belum izin granular server.
