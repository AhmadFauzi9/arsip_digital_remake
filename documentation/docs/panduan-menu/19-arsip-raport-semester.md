---
title: 19. Arsip Raport Semester
sidebar_position: 19
---

# Arsip Raport Semester

Menu ini menyiapkan arsip raport per siswa, tahun ajaran, dan semester. Identitas
siswa berasal dari Master Data Siswa. Status serta antrean PDF saat ini adalah
pratinjau frontend; file belum dikirim atau disimpan di server.

## Melihat daftar raport

[Raport STS](20-arsip-raport-sts.md) menggunakan alur yang sama, dengan antrean
dan identitas jenis dokumen terpisah. File STS dari RADISTER direncanakan satu
PDF per siswa; tidak dicampurkan ke antrean Semester.

1. Buka **Arsip Raport → Raport Semester**.
2. Pilih jumlah baris, urutan, tingkat kelas, bagian, semester, atau tahun ajaran. Cari nama,
   NIS, atau NISN untuk menyaring tabel.
   Pilih Kelas dahulu untuk mengaktifkan Bagian. Tanpa bagian, seluruh bagian
   pada tingkat tersebut ditampilkan. Mengganti tingkat mengosongkan bagian.
   Pilihan urutan memakai label Nama A–Z/Z–A, NIS ↑/↓, Kelas ↑/↓ dan Tahun ↑/↓.
   Panah ↑ berarti urutan menaik, sedangkan ↓ berarti menurun. Kelas diurutkan berdasarkan
   tingkat dan bagian (VII A, VII B, VIII A, dan seterusnya). NIS dibandingkan
   sebagai nomor, tanpa mengubah penulisan atau nol di depannya.
3. Tabel menampilkan satu baris setiap siswa, dengan kolom Ganjil dan Genap,
   checkbox serta menu aksi, mengikuti susunan sumber SI-MATSAMA WSL.

Toolbar menyediakan Edit Raport, Ekspor Excel metadata, Upload PDF Batch,
Download ZIP dan Hapus Arsip. Checkbox memilih siswa pada halaman yang terlihat.
Ekspor menghasilkan metadata siswa terpilih. Edit/Upload membuka pengajuan PDF
ke antrean pemeriksaan. Lihat/Download/ZIP/Hapus menampilkan validasi selama
belum ada arsip terverifikasi; pratinjau belum menyediakan penyimpanan final,
penggantian versi atau pemulihan arsip sumber. Info menjelaskan keadaan siswa.

Karena belum ada arsip raport yang diverifikasi, status ditampilkan sebagai
**Belum diunggah**. PDF yang baru masuk antrean tidak mengubah status tersebut.

## Menambahkan PDF secara batch

Edit Raport untuk siswa yang dicentang membuka modal tabel seperti Edit Guru
Terpilih: satu siswa per baris, identitas tetap, pilihan PDF pengganti per siswa,
tab Ganjil/Genap dan kolom Semester serta footer Batal/Simpan. Lebar kolom tetap,
header tabel mengikuti scroll dan tombol Pilih PDF dibuat ringkas. File Ganjil
dan Genap disimpan terpisah per siswa; berpindah tab mempertahankan pilihan.
Ikon silang menghapus file pada siswa/semester tersebut. Simpan mengajukan file
dari kedua tab sekaligus. Pilih PDF untuk baris yang ingin
diajukan ulang; baris tanpa PDF tidak diproses. Simpan memasukkan file ke antrean
pemeriksaan, belum mengganti arsip final. Siswa pilihan adalah kandidat tujuan,
bukan hasil verifikasi identitas PDF.

1. Tekan **Upload PDF Batch** di toolbar.
2. Tentukan satu tahun ajaran dan satu semester untuk seluruh file.
3. Pilih 1–50 PDF per batch (maksimal 1 MB per file), lalu tekan
   **Masukkan Antrean**.
4. Tinjau file pada bagian **Antrean PDF Batch**. Statusnya
   **Menunggu OCR backend**.
5. Menu titik tiga antrean dapat membuka PDF asli atau menghapusnya dari antrean.
   Pilihan siswa pada tabel bukan bukti identitas dalam PDF; belum ada penautan
   otomatis berdasarkan nama file atau siswa yang sedang dipilih.

Antrean hanya berada di memori browser dan terhapus saat halaman dimuat ulang.
Belum ada pembacaan PDF/OCR atau pencocokan siswa. Nama file, nama tercetak,
NIS/NISN, kelas, dan semester belum diverifikasi.

## Rencana pemeriksaan identitas

Backend direncanakan membaca OCR setiap PDF, mengekstrak identitas, lalu
mencocokkan data siswa dan konteks tahun ajaran/semester. Hasil ambigu atau
bertentangan harus dikonfirmasi manual sebelum disimpan ke arsip. Ini rencana,
bukan fitur yang sudah berjalan. Lihat [catatan teknis modul](../frontend/19-modul-student-reports.md).

## Pilihan awal periode

Tahun dan semester awal mengikuti [Periode Akademik](09-master-tahun-ajaran.md).
Filter dapat diubah manual. Antrean menyimpan pasangan saat PDF dimasukkan;
pergantian periode tidak memindahkan antrean lama. Status tutup pengisian nilai
tidak menghalangi pengelolaan arsip PDF ini. OCR/backend belum tersedia.

Filter Kelas/Bagian memakai komponen bersama: Bagian aktif setelah Kelas
dipilih, opsinya mengikuti kelas tersebut dan direset saat Kelas berubah.
Perubahan berlaku pula di ponsel melalui panel filter yang sama.
