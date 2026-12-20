---
title: 02. Dokumentasi wajib diperbarui
sidebar_position: 2
---

## Aturan tetap

Setiap perubahan aplikasi harus disertai dokumentasi pada pekerjaan yang sama.
Aturan ini dicatat di `AGENTS.md` pada akar proyek agar terbaca pada pekerjaan
berikutnya. Dokumentasi berisi kondisi kode yang benar-benar ada.

`documentation/docs/` adalah sumber utama. Sidebar Docusaurus mengikuti folder
dan `sidebar_position`, sehingga halaman baru tidak memerlukan daftar navigasi
manual yang berulang. Gunakan `_category_.json` untuk nama dan urutan kategori.

## Dokumen yang diperbarui

| Perubahan | Dokumen terkait |
| --- | --- |
| Menu, tombol, alur pengguna | Panduan menu dan catatan perubahan |
| Modul, dependensi, struktur | Catatan teknis frontend, arsitektur dan catatan perubahan |
| Cara menjalankan atau konfigurasi | Menjalankan proyek dan catatan perubahan |
| Hasil pemeriksaan | Catatan verifikasi dengan cakupan dan batasnya |

README menjadi pintu masuk dan petunjuk singkat; jangan menggandakan uraian
teknis yang sudah dijelaskan pada halaman modul.

## Isi minimum panduan menu

Jelaskan tujuan, langkah bernomor, contoh masukan, hasil, dan tempat data
disimpan. Tandai fitur pratinjau dan belum tersedia dengan jelas.

## Isi minimum catatan teknis

Jelaskan masalah/perubahan, file dan tanggung jawabnya, alur dependensi,
penggunaan kembali kode, serta cara memeriksa hasil. Jika mengadopsi kode,
sebut sumber dan perubahan lokalnya. Jangan mengklaim identik secara piksel
hanya berdasarkan salinan aset.

## Penutupan pekerjaan

1. Perbarui halaman yang terdampak, bukan hanya menambah riwayat.
2. Tambahkan perubahan, hasil pemeriksaan dan keterbatasan ke catatan perubahan.
3. Jalankan `pnpm --dir documentation build`; tautan rusak harus diperbaiki.
4. Sebut apa yang belum diperiksa. Rencana dan hasil nyata harus dibedakan.
