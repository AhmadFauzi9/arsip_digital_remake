---
title: 22. Trash Ijazah
sidebar_position: 22
---

## Tujuan dan kondisi

Buka **Ijazah → Trash Ijazah** sebagai Admin/Superuser. Menu ini menggantikan
nama Sampah pada bagian Ijazah. Data berasal dari penghapusan lunak di Arsip
Ijazah, dengan 6 contoh dummy pada awal pratinjau. PDF bertanda DUMMY,
bukan ijazah resmi. Tabel, filter dan toolbar tetap tersedia saat kosong.

## Mencari dan memilih

Gunakan pencarian navbar atau filter kelas/bagian, tahun lulus serta keterangan.
Jumlah tampilan di atas dan footer selalu sama. Centang satu/beberapa baris
untuk aksi toolbar, atau buka dropdown titik tiga untuk aksi per baris.
Kolom Dihapus menunjukkan tanggal pemindahan ke trash.

## Pulihkan

1. Pilih data, lalu Pulihkan pada toolbar atau dropdown baris.
2. Periksa konfirmasi dan tekan Pulihkan.
3. Data hilang dari trash dan kembali ke Arsip Ijazah dengan metadata/PDF sama.

Contoh: pulihkan Rizal Fathoni, kemudian cari namanya di Arsip Ijazah.
Jika nomor ijazah telah dipakai arsip aktif atau ganda pada pilihan, seluruh
pemulihan ditolak melalui modal validasi. Periksa/perbaiki arsip aktif dahulu.

## Lihat dan hapus permanen

Lihat membuka PDF lokal lewat dropdown baris. Hapus Permanen tersedia per
baris/pilihan dan selalu meminta konfirmasi. Setelah disetujui, record dan
referensi PDF dikeluarkan dari state pratinjau; tidak tersedia tombol batal
untuk mengembalikannya. Tidak ada penghapusan otomatis berdasarkan umur data.

Toolbar tanpa pilihan menampilkan modal validasi. Tidak ada upload/edit pada
trash; pulihkan dahulu bila ingin mengedit.

## Batas penyimpanan

Semua masih frontend di memori provider yang sama dengan Arsip Ijazah.
Navigasi antarmenu mempertahankan perubahan; reload/reset portal mengembalikan
data dummy. Hapus permanen di sini belum menghapus file server/cloud, membuat
audit log, atau menjalankan worker. Backend Go/MySQL dan otorisasi server belum
dibuat. Jangan menggunakan data pribadi untuk uji coba.

Filter Kelas/Bagian memakai komponen bersama: Bagian aktif setelah Kelas
dipilih, opsinya mengikuti kelas tersebut dan direset saat Kelas berubah.
Perubahan berlaku pula di ponsel melalui panel filter yang sama.
