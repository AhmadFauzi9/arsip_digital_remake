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

### Data awal dari RADISTER

Data awal mengikuti gambar dan data RADISTER lokal yang diberikan pengguna:

| Isian | Nilai awal |
| --- | --- |
| Yayasan / Naungan | YAYASAN PONDOK PESANTREN DARUSSALAM |
| Nama Madrasah | MTs AL AMIRIYYAH |
| NSM | 121235100017 |
| NPSN | 20581701 |
| Alamat Singkat Kop | Blokagung Tegalsari Banyuwangi |
| Tahun Pelajaran / Semester | 2027/2028 / Ganjil |
| Judul | LAPORAN HASIL (STS) SUMATIF TENGAH SEMESTER |
| Batas Pengiriman Nilai | 28 Desember 2026 |
| Tanggal Pembagian Raport | 30 Desember 2026 |
| Tempat Titimangsa | Blokagung |
| Kepala Madrasah | AHMADI, M.Pd.I |
| NIPY Kepala | 51005980040021 |
| Logo | Logo madrasah yang sama dengan RADISTER |
| Tanda tangan kepala dan wali | Kosong |

Alamat lengkap: Jl. PP Darussalam Blokagung Karangdoro Tegalsari Banyuwangi Jawa
Timur; Telp: 0333-845973; web: blokagung.net; e-mail: mts.alamiriyyah@ymail.com.

Tahun dan tanggal di atas disalin sesuai sumber, tidak dihitung ulang otomatis.
Tanggal/tenggat tersebut hanya menjadi nilai awal periode **2027/2028 Ganjil**;
periode lain tetap membaca pengaturannya sendiri atau isian kosong. Setelah batas
tanggal berlalu, ubah/hapus tenggat untuk membuka kembali pengisian nilai guru.
Semua tanda tangan tetap kosong sesuai permintaan pengguna.

Jika halaman sudah terbuka sebelum pembaruan, muat ulang untuk memuat nilai awal.
Data contoh Guru Mapel dan nilai leger mengikuti periode awal yang sama sehingga
tetap dapat diperiksa pada 2027/2028 Ganjil. Riwayat penugasan lama tidak dipindah.

### Mengubah pengaturan

1. Lengkapi **Kop Surat Lembaga**: yayasan, nama sekolah, NSM, NPSN, alamat singkat,
   alamat lengkap/kontak dan logo. Nama sekolah wajib diisi. NSM opsional tetapi
   jika diisi harus 12 digit; NPSN opsional tetapi harus 8 digit.
2. Lengkapi **Dokumen & Tanda Tangan**: judul raport, batas pengiriman nilai,
   tanggal pembagian, tempat titimangsa, nama/NIPY kepala dan tanda tangan.
   Judul wajib. Tanggal pembagian berupa teks, misalnya **10 Oktober 2026**,
   mengikuti format kertas RADISTER. Batas pengiriman memakai kalender.
   Pilihan **Tahun Pelajaran** berasal dari Master Tahun Ajaran dan **Semester**
   mengikuti pilihan Ganjil/Genap aplikasi. Keduanya baru menjadi periode aktif
   bersama saat **Simpan Pengaturan**, mengikuti alur form RADISTER.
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

Admin dapat memilih Tahun Pelajaran dan Semester pada form Pengaturan Raport,
atau mengubahnya melalui Periode Akademik. Keduanya memakai state periode yang
sama. Memilih pada form hanya mengubah draft; **Simpan Pengaturan** menyimpan
konfigurasi ke periode pilihan sekaligus mengaktifkannya untuk Leger, Cetak Raport
dan Setor Nilai. Jika validasi gagal, periode aktif tidak berubah.

Saat memilih periode lain, tanggal/tenggat/aturan memuat data tersimpan periode
tujuan atau nilai awalnya. Draft kop sekolah tetap dipertahankan. Berpindah
kembali sebelum simpan mengembalikan draft periode yang tadi diedit. Hanya
periode yang sedang dipilih disimpan; **Muat Ulang Isian** kembali ke konfigurasi
dan periode aktif terakhir. Wali tetap melihat periode sebagai teks.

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
