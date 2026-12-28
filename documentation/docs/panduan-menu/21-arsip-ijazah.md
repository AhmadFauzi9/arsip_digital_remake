---
title: 21. Arsip Ijazah
sidebar_position: 21
---

## Tujuan dan kondisi

Buka Ijazah → Arsip Ijazah. Halaman khusus Admin/Superuser memakai kolom
sumber SI-MATSAMA: Nama, NISN, Kelas, TTL, Tahun Lulus, No Ijazah, No Keputusan,
Keterangan serta Aksi. Tabel/filter/toolbar selalu tampil meski kosong.
Identitas dan nomor pada menu ini adalah metadata arsip ijazah; tidak membuat
akun atau mengubah biodata Master Data Siswa.

Tersedia 12 data dummy di arsip serta 6 di Trash Ijazah. Nama/nomor fiktif;
PDF dibuat lokal dan bertanda DUMMY, bukan ijazah resmi. Lihat/Download dapat
dicoba setelah file contoh selesai dibuat. Reload mengembalikan fixture awal.

Pencarian navbar mencari nama/NISN/kelas/nomor/TTL pada menu ini. Filter kelas,
bagian, tahun lulus dan keterangan menyaring tabel. Checkbox memilih halaman
terlihat dan dapat dipakai lintas halaman; jumlah tampilan atas/bawah sinkron.

## Upload satuan

1. Tekan Upload Ijazah di header.
2. Lengkapi nama, NISN 10 digit, tempat/tanggal lahir, kelas, tahun lulus,
   nomor ijazah dan keputusan. Kelas/tahun harus terdaftar di master.
3. Isi keterangan bila diperlukan dan pilih PDF maksimal 1 MB, lalu Simpan.
4. Data masuk tabel; Lihat membuka PDF lokal dan Download mengunduh file asli.

Contoh gunakan nama fiktif, NISN 9900000001, tahun 2026/2027 dan nomor
MTs-CONTOH-001. PDF harus bisa dibaca dan tidak dilindungi sandi.
Tidak ada arsip pribadi yang disalin dari aplikasi sumber.

## Edit, ekspor dan hapus

Edit per baris atau centang beberapa siswa lalu Edit Terpilih. Modal tabel
memungkinkan mengubah metadata setiap baris; PDF pengganti opsional. Nomor
ijazah ganda ditolak sebelum penyimpanan. Simpan menerapkan seluruh perubahan
yang sudah valid. PDF lama tetap dipakai bila tidak dipilih ulang.

Ekspor Excel mengunduh metadata pilihan. Download ZIP mengemas PDF pilihan
dengan nama ID unik. Hapus per baris/pilihan meminta konfirmasi dan memberi
status trash pada record; biodata/akun siswa tidak dihapus. Buka
[Trash Ijazah](22-trash-ijazah.md) untuk pulihkan/hapus permanen.
[Riwayat Ijazah](23-riwayat-ijazah.md) mencatat edit metadata sebelum/sesudah.
[Log Upload Ijazah](24-log-upload-ijazah.md) menampilkan hasil upload pratinjau;
riwayat pemulihan belum dibuat. Jangan memakai hapus pada
pratinjau sebagai penghapusan arsip sebenarnya.

## Upload batch

1. Tekan Upload Batch pada toolbar, lalu Unduh Template.
2. Isi kolom template: Nama, NISN, Tempat Lahir, Tanggal Lahir, Kelas, Tahun
   Lulus, No Ijazah, No Keputusan, Keterangan dan File PDF.
3. Tanggal memakai YYYY-MM-DD; nama kelas/tahun sesuai master. Kolom File PDF
   menyebut path persis dalam ZIP, misalnya `kelas9/9900000001.pdf`.
4. Pilih Excel `.xlsx` dan ZIP PDF, lalu Simpan. Semua baris, duplikasi nomor,
   keberadaan file, ukuran dan keterbacaan PDF diperiksa sebelum mutasi.
   Kesalahan ditampilkan dengan nomor baris bila tersedia. Tidak ada hasil
   sebagian yang disimpan jika batch gagal.

Format workbook mengikuti template remake, bukan jaminan kompatibilitas semua
template Excel lama SI-MATSAMA. Tidak ada OCR/pencocokan isi PDF otomatis pada
menu ini; operator bertanggung jawab memeriksa metadata dan dokumen.

## Batas penyimpanan

File dan perubahan berada di provider frontend selama navigasi portal. Reload
atau pergantian sesi yang mereset portal menghapusnya. Belum ada API Go/MySQL,
cloud, autentikasi server, log pekerjaan atau recovery idempoten nyata.
Lihat [catatan teknis](../frontend/20-modul-diplomas.md).

Filter Kelas/Bagian memakai komponen bersama: Bagian aktif setelah Kelas
dipilih, opsinya mengikuti kelas tersebut dan direset saat Kelas berubah.
Perubahan berlaku pula di ponsel melalui panel filter yang sama.
