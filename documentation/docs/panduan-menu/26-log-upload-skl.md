---
title: 26. Log Upload SKL
sidebar_position: 26
---

## Tujuan dan kondisi

Buka **SKL → Log Upload SKL** sebagai Admin/Superuser. Halaman mencatat hasil
upload satuan/batch SKL, bukan menerbitkan surat atau mengulang upload.
Ada 12 log dummy berstatus Sukses, Parsial, Gagal dan Diproses. Status
Diproses pada fixture tidak menjalankan worker. Hasil upload dari Arsip SKL
juga masuk ke log ini selama sesi pratinjau.

Tabel menampilkan Batch ID, nama file, status, jumlah file, diproses, sukses,
gagal, keterangan, tanggal upload WIB, uploader dan aksi. Tanggal Upload,
Uploader dan Aksi pas dengan isi, tetap satu baris. Tabel/filter/toolbar tetap
tersedia saat kosong, termasuk pilihan jumlah baris pada footer.

## Mencari dan membaca rincian

1. Cari nama file/batch, keterangan atau uploader. Pencarian membaca rincian
   file juga, bukan hanya ringkasan batch.
2. Filter Tanggal/Bulan/Tahun memakai kalender upload WIB, bukan tahun ajaran.
   Filter Alasan membaca pesan batch dan file. Urutan tanggal ↑/↓ dan nama
   file A–Z/Z–A tersedia.
3. Buka dropdown baris → Detail untuk membaca hasil setiap file beserta alasan.
4. Contoh: cari `DUMMY_SKL_2_1.pdf`. Batch dummy parsial memperlihatkan satu
   file gagal dan dua sukses. Ini contoh tampilan, bukan dokumen nyata.

Filter ponsel dan toolbar kebab memakai komponen yang sama dengan log Ijazah.
Tabel dapat digeser di containernya; halaman/filter tidak bergulir horizontal.

## Upload SKL yang dicatat

Upload satuan berhasil serta batch Excel+ZIP yang diproses lokal membuat log.
Kegagalan pembacaan PDF satuan/batch dicatat dengan pesan sebenarnya. Form
belum lengkap atau duplikat satuan yang ditolak sebelum proses simpan tidak
membuat log. Penggantian PDF melalui Edit belum dicatat pada log upload.

Pada batch, NISN terdaftar/berulang diberi status **Dilewati**, bukan Sukses
atau Gagal. Detail menunjukkan alasan serta jumlah dilewati. Diproses mencakup
sukses, gagal dan dilewati. Jika semua baris duplikat, status batch Dilewati
dengan nol sukses dan tidak ada PDF baru disimpan. Jika sebagian baru berhasil
dan sisanya duplikat, batch Sukses; keterangan tetap menyebut jumlah dilewati.

Jika satu baris baru tidak valid, seluruh penambahan baru dibatalkan. Log gagal
mencatat satu pemeriksaan Excel/batch dan alasan yang ditemukan; tidak
mengarang jumlah PDF gagal atau mengklaim sebagian tersimpan. Fixture Parsial
hanya menggambarkan hasil worker mendatang, bukan penyimpanan sebagian pada
frontend sekarang.

## Ekspor dan hapus log

Centang catatan, lalu Ekspor Excel. Workbook berisi satu baris per rincian file
dan identitas batchnya; status Dilewati ikut diekspor. Batch tanpa rincian tetap
menghasilkan satu baris ringkasan. Tanpa pilihan, toolbar membuka modal validasi.

Hapus Log pada toolbar/dropdown batch meminta konfirmasi sebelum menghapus
batch beserta rincian. Dropdown file dalam Detail hanya menghapus catatan file
tersebut. Batal tidak mengubah data. Ringkasan jumlah/status tetap hasil proses
semula walaupun catatan file dihapus.

Hapus log **tidak menghapus arsip atau PDF SKL**, tidak mengunggah ulang dan
tidak membatalkan surat. Tidak ada tombol retry pada halaman ini.

## Penyimpanan dan rencana backend

Log tersimpan dalam SklProvider, terpisah dari log Ijazah. Navigasi mempertahankan
perubahan; reload/reset portal mengembalikan dummy. Belum ada API Go/MySQL,
worker, penyimpanan cloud atau audit server.

Backend perlu mencatat actor/waktu tepercaya, hasil per file termasuk duplikat,
transaksi metadata/file, idempotensi dan kebijakan retensi/hapus log. Menghapus
catatan pratinjau bukan kebijakan audit produksi. Pemulihan otomatis perlu
dirancang pada sistem, bukan dipicu hanya dengan membuka halaman log.
