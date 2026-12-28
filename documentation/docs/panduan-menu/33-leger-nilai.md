---
title: 33. Leger Nilai
sidebar_position: 33
---

## Tujuan dan kondisi saat ini

Buka **Penilaian → Penilaian & Raport → Leger Nilai** (`/leger`). Tabel interaktif
mengikuti pola RADISTER, dengan tema dan komponen bersama remake. Data siswa,
kelas, wali, mapel dan periode memakai sumber master yang sama.

Ini **pratinjau frontend**. Nilai, koreksi, data pendukung dan kunci bertahan pada
navigasi internal, tetapi hilang saat reload/logout/pergantian akun. Belum ada
MySQL, komunikasi antar pengguna, penerbitan arsip PDF atau status wali online.
Pratinjau raport memakai renderer PrintableRaport dari RADISTER dan dapat
dicetak/disimpan PDF melalui browser. Struktur kop, identitas dua kolom,
Angka/Huruf (terbilang), Mulok, kepribadian/absensi dan area tanda tangan sudah
diadopsi. Identitas sekolah yang belum diatur memakai tempat kosong; tidak
membuat nomor NSM/NPSN, tanda tangan atau tanggal pembagian palsu. Belum ada
penerbitan arsip PDF resmi di server.

Kop, tanggal, identitas kepala dan tanda tangan sekarang membaca
[Pengaturan Raport](35-pengaturan-raport.md). Sebelum cetak, seluruh nilai harus
terisi dan data pendukung mengikuti bagian yang diwajibkan di pengaturan.
Nilai maupun absensi 0 sah. Pratinjau tetap dapat dibuka saat data belum lengkap.

## Membuka kelas

Admin/Superuser dapat memilih semua kelas. Wali hanya mengelola kelas sesuai ID
guru dan penugasan tahun aktif. Guru mapel memakai Setor Nilai; siswa tidak
mendapat akses leger. Jika wali belum ditugaskan, halaman menjelaskan kondisi
tersebut dan tidak memberikan kelas sembarang. Fixture wali tahun aktif awal
memang belum mendapat penugasan wali; Admin dapat mengaturnya melalui Wali Kelas.

Tahun/semester mengikuti **Periode Akademik**, seperti RADISTER. Filter pribadi
tahun/semester di versi awal leger serta kartu ringkasan atas (`ledger-info`)
telah dihapus agar tabel leger langsung tampil di bawah header halaman.

Pilih **Kelas**, lalu **Bagian** untuk membuka satu leger. Kelas berubah akan
mengosongkan Bagian. Pencarian nama/NIS dan filter Status Nilai tersedia dengan
jumlah siswa Lengkap/Belum Lengkap serta Nilai di bawah KKM. Pilihan jumlah
baris atas/footer sinkron. Tabel tetap terlihat meski belum berisi siswa.

## Tab Nilai Mapel

1. Klik tab **Nilai … Mapel**. Header dua tingkat mengelompokkan seluruh mapel
   aktif; kode mapel disusun tegak dan memiliki tooltip nama lengkap.
2. Ketuk sel nilai untuk mengoreksi langsung. Masukkan angka 0–100, maksimal
   dua desimal; tekan Enter atau pindah fokus untuk menerapkan. Nilai tampilan
   dibulatkan seperti RADISTER. Nilai kosong bertanda `—`, sedangkan nol sah.
3. Koreksi mengubah nilai akhir leger, tidak mengubah UH/STS sumber. Kosongkan
   koreksi untuk kembali membaca setoran terakhir; jika sumber kosong hasil `—`.
4. **Jumlah**, **Rata-rata** dan **Rank** dihitung untuk seluruh kelas, bukan
   hasil pencarian/halaman. Rata-rata = jumlah dibagi seluruh mapel aktif,
   dibulatkan, termasuk jika sebagian mapel belum diisi. Belum ada nilai berarti
   statistik `—`. Peringkat mengikuti jumlah, lalu rata-rata, dan urutan siswa
   untuk nilai seri. Tiga peringkat awal ditandai.

Contoh: dua mapel aktif, satu nilai 75 dan satu kosong menghasilkan Jumlah 75,
Rata-rata 38, tetapi tetap **Belum Lengkap**. KKM masih contoh 70.

Nilai Setor Nilai baru masuk setelah **Kirim Nilai**. Draft guru tidak masuk.
Snapshot harus cocok dengan roster ID/NIS/nama dan satu penugasan mapel yang
sesuai. Koreksi leger memiliki prioritas sampai dihapus, termasuk setelah guru
mengirim ulang. Sumber dan data pendukung tidak disalin ke record biodata siswa.

## Tab Ekskul, Akhlak & Absensi

Isi langsung pada tabel:

- Jenis kegiatan pengembangan diri dan predikat (huruf, boleh diikuti +/−).
- Kelakuan, Kerajinan dan Kerapian: Sangat Baik, Baik, Cukup atau Kurang.
- Sakit, Izin dan Alpa: bilangan bulat 0–999 hari; kosong berbeda dengan nol.
- Memo untuk Orang Tua/catatan wali, maksimal 500 karakter.

Data mengikuti ID siswa dan kelas/periode. Klik **Simpan Leger** setelah memeriksa.
Tabel pendukung memakai sel transparan yang ringkas seperti tabel RADISTER:
predikat/absensi sempit, kegiatan/catatan lebih lebar, dan tiga pilihan akhlak
sejajar. Klik sel untuk mengisi; Enter atau pindah fokus menerapkan teks/angka,
sedangkan pilihan akhlak langsung diterapkan. Arahkan ke kegiatan atau catatan
untuk membaca teks panjang melalui tooltip. Tanda silang dapat mengosongkan
input. Saat terkunci seluruh editor kedua tab tidak dapat difokuskan.
Perubahan sel sudah masuk memori sesi; Simpan menandai versi yang diperiksa,
bukan mengirim ke server. Berpindah tab tidak menghapus perubahan.

## Toolbar, impor dan kunci

Toolbar mengikuti urutan bersama remake. Isinya **Impor DKN** (Admin/Superuser),
**Ekspor Excel**, **Simpan Leger**, **Kunci/Buka Kunci**, **Cetak Raport**,
menggunakan ikon Font Awesome solid seperti toolbar Data Guru, termasuk item
di dalam kebab. Fungsi, urutan dan warna hover tetap sama. Pada
layar sempit tampil sebagai kebab. Tombol tetap dapat diklik saat syarat belum
terpenuhi dan menampilkan modal validasi.

Impor: pilih mapel, unduh template, isi, pilih Excel .xlsx, periksa jumlah siswa
valid, kemudian **Terapkan**. Mendukung template UH/STS remake dan DKN bertajuk
Nama/NIS/Nilai seperti RADISTER. UH/STS dihitung ulang, bukan membaca formula
rata-rata yang mungkin lama. Jika lembar Periode ada, tahun/semester/kelas/mapel
harus cocok; penanda kelas pada DKN lama juga diperiksa bila tersedia. DKN lama
tanpa metadata mengandalkan tujuan mapel yang dipilih Admin dan kecocokan siswa,
bukan hasil identifikasi mapel otomatis. Identitas harus unik; tanpa NIS hanya
nama yang cocok tepat satu siswa diperbolehkan. File contoh ditolak. Seluruh
batch divalidasi sebelum diterapkan; satu baris salah menolak batch.

Kunci memeriksa **semua siswa dan mapel aktif**, bukan hanya hasil filter/halaman.
Kelas kosong/tanpa mapel atau nilai belum lengkap tidak dapat dikunci. Data
pendukung belum menjadi syarat kelengkapan nilai, mengikuti alur RADISTER.
Saat terkunci, sel nilai/pendukung tidak dapat difokuskan, dan perubahan serta
pengiriman Setor Nilai kelas/periode yang sama ditolak. **Buka Kunci** untuk
memperbaiki, simpan dan periksa sebelum mengunci ulang. Perubahan roster/katalog/
tugas setelah dikunci memberi status perlu diperiksa tanpa membuka kunci otomatis.

## Ekspor dan pratinjau raport

Excel memuat semua hasil filter dengan jumlah/rata-rata/rank serta lembar
Ekskul Akhlak Absensi dan Periode. Kolom NIS tetap teks. Layout workbook belum
menyalin format RDM/warna workbook RADISTER secara penuh.

**Aksi → Pratinjau Raport** membuka siswa tersebut, sedangkan **Cetak Raport**
pada toolbar menyiapkan semua hasil filter. Dialog kelas menampilkan siswa
pertama dan jumlah yang akan dicetak. Siswa Sebelumnya/Berikutnya memudahkan
pemeriksaan setiap lembar. Pada dialog per baris, cetak hanya siswa yang sedang
ditampilkan; dialog dari toolbar mencetak seluruh hasil filter.
**Cetak / Simpan PDF** memakai DOM dan stylesheet RADISTER khusus yang sama,
dengan pengukuran kertas A4 dan penyesuaian skala dari RADISTER. Kertas dimuat
melalui iframe, terpisah dari CSS modal/tabel aplikasi; pada ponsel geser kertas
untuk membaca tanpa merusak proporsinya. Nilai dan data
pendukung membaca leger yang sama; nilai di bawah KKM merah, nol tetap dicetak,
dan kepribadian dicetak sebagai A/B/C/D beserta keterangannya.
Dialog tetap bertanda Pratinjau frontend. Identitas kepala/tanggal/logo/tanda
tangan belum memiliki menu pengaturan pada remake, sehingga belum diisi.
Cetak browser tidak menerbitkan atau mengunci arsip PDF server.

Header tabel menampilkan jumlah siswa sekali, disertai **Nilai dapat diedit**
atau **Nilai dikunci · Hanya baca**. Ikon i menjelaskan fungsi kunci. Kata
Terbuka yang sebelumnya kurang jelas tidak lagi dipakai pada halaman.

## Contoh

Login `superuser` / `contoh123`, pilih 7/A pada 2026/2027 Ganjil. Tersedia **22
siswa dummy** (dua lama dan 20 tambahan) dengan seluruh mapel aktif berisi nilai
bervariasi, termasuk di bawah KKM 70. Kegiatan, akhlak, absensi dan catatan juga
terisi. Gunakan filter Remidi untuk melihat siswa dengan minimal satu nilai di
bawah KKM, dan coba halaman berikutnya atau tampilan 50 baris untuk melihat semua.

Nilai contoh adalah koreksi awal pratinjau, bukan setoran guru sungguhan. Halaman
diberi penanda Data dummy. Ubah beberapa sel, lihat jumlah/rata-rata/ranking
berubah, simpan dan coba kunci. Untuk menguji validasi belum lengkap, kosongkan
satu koreksi yang tidak memiliki sumber setoran. Buka kunci untuk perbaikan.
Fixture dibuat sekali saat provider dimuat dan tidak menimpa hasil edit saat
berpindah tab/halaman. Reload/login portal baru mengembalikan nilai contoh.
Identitas siswa dibaca dari master siswa yang sama; tidak ada daftar terpisah
khusus leger. Pengujian lintas login menunggu backend.
