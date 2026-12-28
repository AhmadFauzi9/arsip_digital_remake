---
title: 35. Pengaturan Raport
sidebar_position: 35
---

## Tujuan

Siapkan **Pengaturan Raport** sebelum menggunakan Cetak Raport. Buka melalui
grup **Penilaian & Raport** atau ikon pengaturan pada navbar. Halaman berada di
`/settings/raport`. Pola isian mengikuti Pengaturan RADISTER lokal, dengan tema
dan komponen remake.

Admin/Superuser mengatur lembaga dan dokumen. Wali Kelas mengatur NIPY serta
tanda tangannya sendiri, sesuai penugasan pada tahun aktif. Guru tanpa tugas wali
dan siswa tidak dapat menyimpan pengaturan. Pembatas ini simulasi frontend.

## Admin: kop dan dokumen

1. Lengkapi **Kop Surat Lembaga**: yayasan, nama sekolah, NSM, NPSN, alamat singkat,
   alamat lengkap/kontak dan logo. Nama sekolah wajib diisi. NSM opsional tetapi
   jika diisi harus 12 digit; NPSN opsional tetapi harus 8 digit.
2. Lengkapi **Dokumen & Tanda Tangan**: judul raport, batas pengiriman nilai,
   tanggal pembagian, tempat titimangsa, nama/NIPY kepala dan tanda tangan.
   Judul wajib. Tanggal pembagian berupa teks, misalnya **10 Oktober 2026**,
   mengikuti format kertas RADISTER. Batas pengiriman memakai kalender.
3. Centang bagian pada **Kelengkapan Data Pendukung** yang wajib sebelum cetak:
   Pengembangan Diri, Akhlak & Kepribadian, Ketidakhadiran atau Catatan Wali.
4. Tekan **Simpan Pengaturan**. Pesan sukses berarti tersimpan sementara pada
   sesi frontend. Isian tetap menampilkan hasil yang baru disimpan.
5. Gunakan **Lihat Cetak Raport**, buka pratinjau siswa dan periksa kop,
   judul, tanggal serta area tanda tangan.

Logo dan tanda tangan menerima PNG, JPEG atau WebP maksimal **1 MB per gambar**.
Gambar diperiksa agar dapat dibuka, ditampilkan sebagai pratinjau dan dapat
dihapus. SVG, PDF, file rusak atau gambar terlalu besar ditolak melalui modal.
Tidak ada upload server dan tidak dibuat tanda tangan pengganti.

**Muat Ulang Isian** membuang perubahan yang belum disimpan lalu membaca nilai
tersimpan pada sesi ini. Tombol ini tidak mereset seluruh konfigurasi aplikasi.

## Wali Kelas

Halaman Wali hanya menampilkan kelas/periode sebagai teks, NIPY dan pemilih
tanda tangan. Nama wali tetap mengikuti master guru dan penugasan Wali Kelas.

1. Pastikan ada penugasan Wali Kelas pada tahun aktif.
2. Periksa NIPY yang awalnya membaca NIP/NIY master guru. Perubahan di sini
   menjadi NIPY khusus cetak; tidak mengganti biodata master.
3. Pilih tanda tangan dan tekan **Simpan Pengaturan**.

Identitas cetak wali disimpan menurut **ID guru**. Ketika kelas mendapat wali
pengganti, tanda tangan wali sebelumnya tidak ikut dipindahkan. Jika satu guru
menangani lebih dari satu kelas, identitas cetaknya dipakai pada kelas terkait.
Jika belum ada penugasan atau akun guru tidak tersedia, form tidak ditampilkan.

## Periode dan hubungan antarmenu

Tahun/semester hanya diubah melalui **Periode Akademik**, bukan dipilih ulang
di form ini. Badge periode menunjukkan konteks yang sedang diatur.

| Pengaturan | Berlaku untuk |
| --- | --- |
| Kop, logo, identitas dan tanda tangan kepala | Lembaga, digunakan kembali lintas periode |
| Judul, tanggal, tempat, batas pengiriman dan kewajiban pendukung | Tahun dan semester aktif secara terpisah |
| NIPY dan tanda tangan wali | ID guru, dipakai sesuai penugasan |

Periode baru mendapat aturan/tanggal/tenggat awal, tidak menyalin tanggal lama.
Kembali ke periode sebelumnya membaca pengaturan periode itu selama sesi masih ada.
Ini belum membuat arsip historis kop atau tanda tangan.

Batas pengiriman berlaku sampai **23.59 WIB** pada tanggal yang dipilih. Setelah
itu pengisian, simpan, impor dan pengiriman pada Setor Nilai ditolak. Admin dapat
memperpanjang/mengosongkan tenggat. Status buka/tutup Periode Akademik dan kunci
Leger tetap berlaku; tenggat kosong tidak membuka periode yang sudah ditutup.
Koreksi Admin/Wali melalui Leger tidak ikut ditutup oleh tenggat guru.

Pratinjau dapat dibuka walaupun data belum lengkap. Saat mencetak dari **Leger**
atau **Cetak Raport**, seluruh nilai mapel aktif wajib terisi, termasuk nilai 0
yang sah. Bagian pendukung yang dicentang juga wajib terisi. Jumlah absensi 0
dianggap terisi. Modal validasi menyebut siswa, kelas dan isian yang kurang.
Bagian pendukung yang tidak dicentang boleh kosong. Kunci leger belum menjadi
syarat cetak pratinjau dan tidak dianggap penerbitan resmi.

Pratinjau menyimpan konfigurasi saat dibuka. Jika pengaturan, periode atau wali
berubah sebelum mencetak, tutup dan buka pratinjau kembali. Preview dan hasil
cetak menggunakan konfigurasi yang sama.

## Penyimpanan dan batas verifikasi

Pengaturan bertahan pada navigasi internal, tetapi hilang saat reload, logout
atau pergantian akun dummy. Belum ada komunikasi antarpengguna, autentikasi nyata,
backend Go, MySQL, arsip PDF server, pemulihan/idempotensi atau audit server.
Jangan menggunakan tanda tangan asli untuk demonstrasi publik.

Cara pemeriksaan ada pada [catatan teknis](../frontend/29-modul-report-settings.md).
