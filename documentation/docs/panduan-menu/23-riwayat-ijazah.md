---
title: 23. Riwayat Ijazah
sidebar_position: 23
---

## Tujuan dan kondisi

Buka **Ijazah → Riwayat Ijazah** sebagai Admin/Superuser. Halaman menunjukkan
perubahan metadata ijazah dengan kolom Sebelum/Sesudah, pengubah dan waktu WIB.
Ini riwayat perubahan, bukan daftar pengambilan ijazah atau log upload.
Tersedia 12 contoh dummy, lalu edit metadata dari Arsip Ijazah menambah riwayat.

## Membaca perubahan

Nama, NISN, TTL, kelas, tahun lulus, keterangan, nomor ijazah dan keputusan
masing-masing memiliki kolom Sebelum/Sesudah. Nilai lama yang berubah merah,
nilai baru hijau. Nilai tetap berwarna netral, dengan tanda — pada Sesudah;
nilai yang dihapus menjadi `(Kosong)`. Nama pengubah berasal dari sesi dummy,
bukan identitas terverifikasi server.

Contoh: di Arsip Ijazah, edit keterangan Aditya Pratama menjadi Menunggu
pengambilan, lalu Simpan. Buka Riwayat Ijazah; satu catatan baru memperlihatkan
keterangan lama dan baru. Simpan tanpa perubahan metadata tidak membuat log
baru. Mengganti PDF saja, upload, masuk trash, pulihkan dan hapus permanen
tidak dicatat pada riwayat metadata ini.

## Filter dan pilihan

Cari nama, NISN, nomor, keterangan atau pengubah dari kolom pencarian tabel.
Pencarian membaca nilai lama serta baru. Urutkan waktu/NISN menggunakan ↑/↓.
Filter tanggal, bulan dan tahun memakai **waktu perubahan kalender WIB**,
bukan tahun lulus atau tahun ajaran.

Pada layar sempit filter berada dalam panel ikon dan toolbar menjadi kebab
melalui komponen bersama. Tabel perbandingan dapat digeser di dalam container;
halaman dan panel filter tidak melebar. Jumlah baris atas/bawah tersinkron.
Checkbox memilih seluruh halaman terlihat atau baris tertentu, lintas halaman.

## Ekspor dan hapus log

1. Centang catatan yang dibutuhkan, lalu Ekspor Excel.
2. File berisi nilai sebelum dan sesudah lengkap, pengubah serta waktu WIB.
3. Untuk menghapus catatan, gunakan Hapus Log pada toolbar atau dropdown baris.
4. Konfirmasi penghapusan. Arsip/PDF/biodata siswa tidak ikut dihapus atau
   dikembalikan ke nilai lama. Tidak ada tombol undo perubahan arsip.

Tanpa pilihan, toolbar menampilkan modal validasi. Tabel/filter/toolbar tetap
tampil meski riwayat kosong atau tidak ada hasil filter.

## Batas penyimpanan dan rencana backend

Riwayat dan arsip berbagi provider di memori portal. Navigasi mempertahankan
perubahan; reload/reset portal mengembalikan data dummy. Belum ada API Go,
MySQL, audit server atau penyimpanan permanen.

Saat integrasi backend, pembaruan arsip dan catatan perubahan harus menjadi
satu transaksi. Server menetapkan identitas pengubah/waktu, memeriksa hak
akses, dan menangani idempotensi agar retry tidak menggandakan log. Kebijakan
retensi dan izin hapus audit perlu diputuskan sebelum produksi; tombol hapus
sekarang hanya simulasi sesuai alur sumber SI-MATSAMA.
