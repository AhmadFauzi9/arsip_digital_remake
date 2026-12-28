---
title: 25. Arsip SKL
sidebar_position: 25
---

## Tujuan dan kondisi

Buka **SKL → Arsip SKL**. Pada tahap ini pengelolaan tersedia untuk
Admin/Superuser dummy. Halaman mengarsipkan PDF Surat Keterangan Lulus,
bukan membuat atau menerbitkan surat. Nama, NISN, Kelas, TTL, Tahun Lulus dan
Keterangan mengikuti menu sumber SI-MATSAMA. Tidak ada nomor ijazah/keputusan.

Ada 12 contoh fiktif dengan PDF lokal bertanda DUMMY, bukan SKL resmi.
Tabel/filter/toolbar tetap tampil saat kosong. Keterangan memakai badge
semantik bersama seperti Arsip Ijazah. Ikon header sama dengan sidebar.

## Mencari dan memilih

Cari nama, NISN, kelas, TTL, tahun atau keterangan pada pencarian tabel.
Filter Kelas/Bagian, Tahun Lulus dan Keterangan menyaring daftar. Memilih
tingkat mengosongkan bagian sebelumnya. Urutan Nama A–Z/Z–A, NISN/Kelas/Tahun
↑/↓ tersedia. Pilihan jumlah tampilan di atas dan footer tersinkron.

Centang beberapa baris atau seluruh halaman untuk toolbar. Tanpa pilihan,
Edit/Ekspor/Download ZIP/Hapus Permanen membuka modal validasi; tombol tetap
aktif. Di ponsel, panel filter dan toolbar kebab mengikuti komponen bersama.

## Upload satuan

1. Tekan Upload SKL di kanan header.
2. Isi nama, NISN 10 digit, tempat/tanggal lahir, kelas dan tahun lulus yang
   terdaftar pada master. Keterangan opsional.
3. Pilih PDF tidak kosong maksimal 1 MB yang bisa dibaca dan tidak bersandi.
4. Simpan. NISN yang sudah memiliki SKL ditolak, termasuk record di trash.

Contoh gunakan NISN fiktif `9700000001`, nama Siswa Contoh dan kelas IX A.
Metadata SKL tidak membuat akun atau mengubah biodata Master Data Siswa.

## Edit, lihat dan unduh

Dropdown baris menyediakan Lihat, Edit, Download dan Hapus. Lihat membuka PDF
lokal di tab baru. Edit per baris dan Edit Terpilih memakai tabel form dengan
label sekali di header, tanpa label atau nama PDF lama berulang di setiap sel.
PDF pengganti opsional; tanpa file baru PDF lama dipertahankan. Seluruh draft
divalidasi sebelum perubahan diterapkan, termasuk bentrok NISN.

Ekspor Excel mengunduh metadata pilihan. Download ZIP mengemas PDF pilihan
dengan nama NISN agar unik. Belum ada OCR/validasi identitas dari isi dokumen;
operator bertanggung jawab mencocokkan PDF dengan metadata.

## Upload batch Excel + ZIP

1. Tekan Upload Batch lalu Unduh Template.
2. Isi Nama, NISN, Tempat Lahir, Tanggal Lahir, Kelas, Tahun Lulus,
   Keterangan dan File PDF. Tanggal memakai `YYYY-MM-DD`; kelas/tahun sesuai
   master. File PDF harus sama dengan path dalam ZIP, misalnya `kelas9/001.pdf`.
3. Pilih Excel `.xlsx` dan ZIP berisi 1–50 PDF; setiap PDF maksimal 1 MB.
4. Simpan. NISN yang sudah ada atau muncul lagi dalam batch dilewati.
5. Baris baru diperiksa sebelum penyimpanan. Jika satu baris baru tidak valid,
   tidak ada baris baru batch itu yang disimpan. Pesan menyebut nomor baris
   bila tersedia. Hasil sukses menyebut jumlah tersimpan dan dilewati.

Template ini milik pratinjau remake, bukan jaminan kompatibilitas semua Excel
lama. Batch berjalan lokal, bukan job latar belakang. Jika semua baris NISN
sudah ada, tidak ada arsip baru dibuat. Batas 50 diterapkan pada jumlah PDF
di ZIP termasuk yang tidak dirujuk Excel.

## Perbedaan hapus baris dan toolbar

Mengikuti source SI-MATSAMA, **Hapus** pada dropdown baris memindahkan record
ke trash pratinjau, sedangkan **Hapus Permanen** di toolbar mengeluarkan record
pilihan beserta referensi PDF dari memori. Keduanya meminta konfirmasi.

Halaman Trash SKL belum tersedia; record trash tersembunyi dari daftar namun
NISN-nya tetap dianggap sudah terdaftar. Penghapusan permanen tidak dapat
dibatalkan pada sesi ini. Ini bukan penghapusan file fisik di server/cloud.
[Log Upload SKL](26-log-upload-skl.md) menampilkan hasil upload satuan/batch
dan catatan NISN yang dilewati. Hapus catatan log tidak menghapus arsip/PDF.

## Batas penyimpanan dan rencana backend

Data/PDF disimpan pada SklProvider di memori portal. Navigasi tidak mereset
perubahan; reload/reset portal mengembalikan fixture awal. Tidak ada API Go,
MySQL, cloud, autentikasi server, audit atau worker yang diaktifkan.

Backend nantinya perlu job batch dengan hasil per file, penanganan duplikat
NISN, idempotensi, validasi PDF/ukuran server, transaksi metadata/file dan izin
per peran. Retensi trash/hapus permanen serta pemulihan/log harus dirancang
sebelum produksi. Perlu juga batas ukuran ZIP/Excel, jumlah baris dan anggaran
dekompresi; batas per PDF saja belum cukup untuk importer produksi.

Filter Kelas/Bagian memakai komponen bersama: Bagian aktif setelah Kelas
dipilih, opsinya mengikuti kelas tersebut dan direset saat Kelas berubah.
Perubahan berlaku pula di ponsel melalui panel filter yang sama.
