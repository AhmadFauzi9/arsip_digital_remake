---
title: 08. Master Kelas
sidebar_position: 8
---

## Membuka Master Kelas

Buka ikon pengaturan navbar → **Master Kelas**, atau cari `master kelas` pada
navbar. Alamat halaman adalah `/settings/master/kelas`.

Layout mengadopsi SI-MATSAMA dengan tombol tambah di kanan header dan tiga tabel
terpisah untuk tingkat 7, 8, 9. Pada ponsel, tabel tersusun ke bawah. Daftar kelas
berlaku lintas tahun; data awal berisi VII A/B, VIII A/B dan IX A/B.

## Menambah kelas

Klik **Tambah Kelas** di kanan header (ikon plus pada ponsel) untuk membuka
modal. Isian memiliki background abu-abu muda dan garis abu-abu yang sama
dengan form Periode Akademik.

1. Pada modal tambah, pilih **Tingkat**, misalnya `7`.
2. Pilih **Bagian**, misalnya `C`. Pratinjau menampilkan `VII C`.
3. Klik **Simpan**. Kelas langsung masuk ke tabel tingkat yang sesuai.
4. Kelas baru tersedia di modal penugasan wali kelas pada Data Guru, dan jumlah
   kelas pada dashboard ikut berubah.

Nama duplikat ditolak melalui modal **Periksa data**. Tutup pesan lalu ganti
pilihan bagian. Nama dirapikan menjadi huruf kapital; data tetap sementara.

## Edit dan hapus

Seluruh kelas ditampilkan dalam tiga kelompok tingkat tanpa filter atau
pencarian.

- Klik ikon **Edit** pada kolom Aksi untuk mengubah nama dan tingkat melalui modal.
  Nama wajib berisi 2–40 karakter. **Batal** membuang draft.
- Klik ikon **Hapus** lalu periksa nama kelas pada konfirmasi. Penghapusan baru
  diterapkan setelah tombol Hapus ditekan.

Tabel mengikuti sumber tanpa pagination; isi panjang digulir di dalam panel.
Kelas dengan penugasan wali aktif tidak dapat dihapus atau diganti nama/tingkat.
Kelas yang dirujuk tugas/riwayat Guru Mapel juga tidak dapat dihapus. Hubungan
mapel memakai ID kelas; perubahan nama tidak diblokir oleh referensi mapel saja.
Riwayat wali yang sudah diakhiri masih menyimpan label lama, tetapi saat ini
bukan pelindung penghapusan kelas tersendiri. Jangan menganggap proteksi ini
sudah mencakup seluruh referensi siswa/arsip di server.

## Batas pratinjau

Belum ada database, impor kelas, data legacy, kenaikan kelas atau pemindahan
siswa. Tombol impor dan daftar perbaikan legacy dari sumber tidak ditampilkan
karena fitur tersebut belum dibuat. Penugasan dikelola di
[Wali Kelas](11-wali-kelas.md) dan [Guru Mapel](30-guru-mapel.md).
Toolbar Data Guru tidak memiliki tombol penugasan wali kelas.

Navigasi internal mempertahankan data; reload, logout atau menutup tab
mengembalikan contoh awal. Sukses/info memakai toast dan validasi/error memakai
modal. Lihat [Periode Akademik](09-master-tahun-ajaran.md) dan
[Data Guru](07-data-guru.md).
