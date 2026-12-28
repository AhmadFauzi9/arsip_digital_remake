---
title: 20. Arsip Raport STS
sidebar_position: 20
---

## Tujuan dan kondisi

Raport MID diganti menjadi **Raport STS**. Buka Arsip Raport → Raport STS
(`/raport_siswa/sts`). Alamat lama `/raport_siswa/mid` dialihkan ke STS.
Tampilan dan alur menggunakan komponen [Raport Semester](19-arsip-raport-semester.md)
yang sama: siswa master, Ganjil/Genap, checkbox, filter kelas/bagian/tahun,
pencarian, urutan dua arah, pagination dan toolbar. Antrean STS terpisah dari
antrean Semester; berpindah menu tidak mencampur jenis dokumen.

## Upload PDF dari RADISTER

1. Siapkan hasil RADISTER berupa **satu PDF untuk satu siswa**. Jangan
   menggabungkan beberapa siswa menjadi satu file.
2. Buka Upload PDF Batch, tentukan tahun ajaran dan Ganjil/Genap.
3. Pilih maksimal **50 PDF**, masing-masing maksimal **1 MB**.
4. Masukkan Antrean. File berstatus **Menunggu OCR backend**, belum menjadi
   arsip siswa yang terverifikasi. Lihat PDF asli atau hapus dari antrean melalui
   menu titik tiga.
5. Untuk pengajuan ulang, centang siswa lalu Edit Raport. Modal tabel memiliki
   tab Ganjil/Genap, kolom Semester dan isian PDF per siswa. Pilihan tetap ada
   saat berganti tab; Simpan mengajukan file pada kedua semester.

Contoh: unggah tiga PDF RADISTER untuk tiga siswa kelas VII A pada STS Ganjil.
Tiga file muncul pada antrean STS, dan tidak muncul di antrean Raport Semester.
Ekspor Excel mengambil metadata siswa terpilih dengan nama RAPORT_STS.xlsx.
Aksi yang memerlukan arsip terverifikasi memberi validasi selama backend belum
tersedia. Pilihan siswa atau nama file belum membuktikan identitas PDF.

## Rencana backend

Sistem nantinya membaca teks PDF RADISTER, memakai OCR bila diperlukan, lalu
mencocokkan NIS/NISN, nama, kelas, tahun dan Ganjil/Genap dengan master/enrollment.
Jenis **STS** harus diverifikasi agar PDF Semester tidak tersimpan di slot STS.
Satu file yang memuat identitas beberapa siswa ditahan untuk pemeriksaan;
identitas ambigu/bertentangan tidak otomatis dipasangkan. Pengajuan pengganti
memerlukan pemeriksaan identitas yang sama, meskipun siswa sudah dipilih.
Idempotensi dan pencegahan duplikasi mencakup jenis raport, siswa, tahun,
semester dan versi. Jangan menimpa slot/antrean Semester dari operasi STS.

RADISTER belum terhubung lewat API. Frontend tidak menjalankan OCR, memvalidasi
isi identitas atau menyimpan arsip final. File/state hanya memori, hilang saat
reload. Roster tahun lama belum tersedia. Rencana backend lainnya mengikuti
[modul student-reports](../frontend/19-modul-student-reports.md).

## Pilihan awal periode

Tahun dan semester awal mengikuti [Periode Akademik](09-master-tahun-ajaran.md).
Filter dapat diubah manual. Antrean menyimpan pasangan saat PDF dimasukkan;
pergantian periode tidak memindahkan antrean lama. Status tutup pengisian nilai
tidak menghalangi pengelolaan arsip PDF ini. OCR/backend belum tersedia.

Filter Kelas/Bagian memakai komponen bersama: Bagian aktif setelah Kelas
dipilih, opsinya mengikuti kelas tersebut dan direset saat Kelas berubah.
Perubahan berlaku pula di ponsel melalui panel filter yang sama.
