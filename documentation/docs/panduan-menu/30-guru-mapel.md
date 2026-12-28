---
title: 30. Guru Mapel
sidebar_position: 30
---

## Tujuan dan kondisi saat ini

Menu **Master Data → Penugasan Guru → Guru Mapel** mengatur guru yang mengajar mata pelajaran pada
kelas, tahun ajaran dan semester tertentu. Halaman khusus Admin/Superuser.
Guru, username, sandi dan kepegawaian mengikuti ID Data Guru yang sama; menu ini
tidak membuat salinan akun. Backend, nilai, leger serta autentikasi nyata belum
tersambung. Perubahan bertahan selama perpindahan halaman dalam portal,
tetapi kembali ke contoh awal ketika halaman dimuat ulang, logout atau akun
portal berganti. Provider penugasan masih berada di layout dashboard.

Tersedia 12 guru dan 5 contoh penugasan pada 2026/2027 Ganjil. Ahmad Fauzi
mengajar Matematika VII A dan VII B. Kelas dan tahun berasal dari master yang
sama dengan Wali Kelas. Daftar mapel berasal dari
[Mata Pelajaran](31-master-mata-pelajaran.md), diawali 19 mapel bawaan source RADISTER (16 aktif)
yang bisa ditambah/diedit/diurutkan/dinonaktifkan. Hapus menyembunyikan mapel dari pilihan baru, sementara identitas untuk tugas lama tetap tersimpan. ID lama tetap dipakai. Tahun dan semester awal mengikuti [Periode Akademik](09-master-tahun-ajaran.md).
Filter periode tetap dapat diganti untuk melihat atau mengatur tugas pada periode lain.
Status tutup pengisian nilai tidak mengakhiri tugas mapel.

## Melihat dan mencari

1. Pilih tahun dan semester. Filter kelas, mapel, Ada tugas/Tanpa tugas, serta
   pencarian mempersempit daftar guru.
2. Ringkasan Penugasan menampilkan satu pasangan dan badge jumlah tambahan.
   Tekan ringkasan atau **Aksi → Detail** untuk seluruh pasangan pada periode itu.
3. Username/sandi membaca akun Data Guru. Ikon mata, reset dan gembok memakai
   modal serta aturan akun bersama; menonaktifkan akun tidak mengakhiri tugas.
4. Jumlah tampilan atas/bawah dan pagination sinkron. Pada ponsel filter menjadi
   panel, pencarian di antara filter dan kebab toolbar; tabel bergulir di dalam
   area tabel jika semua kolom tidak muat.

## Tampilan akun nonaktif

Untuk **akun guru nonaktif**, sel Username dan Password digabung menjadi satu
sel dengan latar badge **Akun Nonaktif** yang memenuhi lebar gabungan dan teks di tengah. Kredensial dan ikon mata/reset/gembok
tidak ditampilkan, tetapi data akun tetap tersimpan pada ID guru yang sama.
Badge memakai latar merah muda, teks merah tua dan garis merah lembut agar
terbaca pada baris putih maupun abu-abu.
Tampilan bersama ini juga berlaku pada Data Guru dan Wali Kelas; bukan berarti
akun belum dibuat. Kelas tanpa guru tetap menampilkan dua tanda —.

Contoh dummy **Agus Setiawan** memiliki akun Nonaktif tetapi kepegawaian Aktif.
Badge pada kolom **Kepegawaian** hanya menunjukkan status bekerja, bukan status
akses akun. Saat ini Guru Mapel belum memiliki kolom Status Akun tersendiri.
Periksa atau aktifkan kembali akun melalui Data Guru/Guru Nonaktif. Pengaktifan
akun tidak otomatis mengubah kepegawaian atau menambah penugasan. Setelah akun
diaktifkan, baris otomatis kembali menjadi dua sel Username dan Password
terpisah beserta ikon akun, tanpa perlu memuat ulang. Header tetap dua kolom
karena baris aktif dan nonaktif bisa muncul bersama.
## Tambah dan edit penugasan

1. Tekan **Tambah Penugasan** di header. Pilih guru dari Data Guru.
2. Pilih kelas dan mapel. Gunakan **Tambah Pasangan** jika guru mengajar beberapa
   kelas/mapel, lalu **Simpan Penugasan**. Tambah mempertahankan tugas lama.
3. Untuk mengganti tugas, gunakan **Aksi → Edit**, atau centang beberapa guru
   lalu **Edit Terpilih**. Editor memuat seluruh tugas guru pada periode itu,
   termasuk yang tersembunyi filter kelas/mapel.
4. Ubah/tambah pasangan atau lepas dengan silang. Simpan tanpa pasangan berarti
   mengakhiri seluruh tugas lama guru tersebut pada periode ini.

Satu kelas–mapel hanya boleh dipegang satu guru pada tahun dan semester yang
sama. Contoh: Matematika VII A 2026/2027 Ganjil tidak dapat ditambahkan ke guru
lain selama masih ditugaskan kepada Ahmad Fauzi. Genap/tahun lain terpisah.
Akun nonaktif atau kepegawaian Berhenti/Pensiun tidak menerima tugas baru;
tugas lama dapat dipertahankan/dilepas. Semua perubahan batch diperiksa sebelum
mutasi, sehingga konflik satu guru menggagalkan seluruh penyimpanan batch.

## Mengakhiri tugas dan riwayat

- **Aksi → Akhiri** menutup seluruh tugas guru pada periode yang sedang dilihat.
- Centang guru lalu **Akhiri Terpilih** untuk beberapa guru. Filter kelas/mapel
  tidak membatasi tugas guru yang diakhiri; modal menjelaskan cakupannya.
- Untuk sebagian tugas saja, buka Detail, centang pasangan, **Akhiri Terpilih**,
  lalu konfirmasi.

Tugas yang dilepas tetap tercatat pada **Riwayat Penugasan**, kolom Guru Mapel,
detail periode dan Excel. Detail Guru juga membaca tugas pada tahun aktif
beserta semesternya. Akun, kepegawaian, wali kelas dan jabatan tetap terpisah.
Salin Penugasan pada Riwayat saat ini masih khusus wali kelas/jabatan;
penyalinan mapel lintas tahun/semester belum tersedia.

## Impor dan ekspor

1. Pilih periode, tekan **Impor Excel → Unduh Template**.
2. Isi lembar Penugasan: **Kode Guru, Nama Guru, Kelas, Mata Pelajaran**. Lembar Referensi
   berisi data yang tersedia. Kode Guru dan nama harus sesuai Daftar Guru. Kode berulang boleh untuk
   beberapa kelas/mapel, tetapi pasangan tugas ganda tetap ditolak.
3. Pilih file .xlsx maksimal 2 MB/500 baris. Sel harus nilai biasa, bukan rumus.
   Setelah jumlah baris siap tampil, tekan **Impor**.
4. Salah identitas, pasangan berulang, konflik atau guru tidak tersedia
   menggagalkan seluruh batch; tidak ada guru/akun yang dibuat otomatis.

Impor menambah pasangan tanpa mengganti tugas lama. Periode mengikuti halaman.
Ekspor berisi pasangan sesuai filter kelas/mapel dan guru yang dicentang; tanpa
centang memakai seluruh hasil filter, termasuk halaman lain. Tidak mengekspor
password. File ekspor adalah laporan, bukan template lintas periode.

## Rencana integrasi RADISTER

Acuan alur adalah Guru Mapel RADISTER: banyak pasangan per guru, periode, edit
terpilih, Excel dan pengakhiran tugas. Tahap ini sengaja memakai master guru yang
sudah ada. Kode kurikulum resmi, master per kurikulum, pencocokan/impor nama guru baru,
penyimpanan server, pemulihan idempoten, penyalinan mapel dan hubungan nilai/leger
masih rencana. Jangan menganggap validasi/peran frontend sebagai keamanan server.

## Pemeriksaan

Bukti dan batas pemeriksaan dicatat pada [catatan teknis](../frontend/24-modul-subject-teachers.md)
dan [riwayat perubahan](../catatan/01-riwayat-perubahan.md).

## Mapel nonaktif dan nama terbaru

Filter menampilkan seluruh mapel master, termasuk yang nonaktif. Editor tidak mengizinkan opsi nonaktif untuk tugas baru; hubungan lama tetap dapat dipertahankan atau diakhiri. Template Excel hanya memberi referensi aktif; tambahan mapel nonaktif ditolak saat impor. Nama master terbaru tampil pada daftar/detail dan ekspor, sedangkan label periode riwayat tetap snapshot awal.

## Melanjutkan ke pengisian nilai

Guru pemilik tugas aktif dapat membuka [Setor Nilai](32-setor-nilai.md) untuk
kelas/mapel pada periode aktif yang Dibuka. Admin memantau setoran melalui menu
yang sama. Nilai masih memori frontend dan belum terhubung ke Leger/backend.

Kolom Kode Guru membaca identitas Data Guru yang sama, bukan username.
Pilihan guru menampilkan kode beserta nama. Kode diedit melalui Daftar Guru,
tanpa mengubah relasi tugas. File penugasan lama berbasis Username tetap dapat
dibaca; bila kode dan username ada keduanya harus merujuk ID guru yang sama.

Tugas mapel baru memerlukan Kode Guru valid. Bila kode record lama dikosongkan,
perbaiki dahulu melalui Daftar Guru. Hubungan lama tetap boleh dipertahankan
atau diakhiri tanpa kode; tidak ada penghapusan tugas otomatis.

Filter kelas/rombel kini dua kontrol bersama Kelas dan Bagian. Memilih Kelas
menampilkan tugas pada seluruh bagiannya; pilih Bagian untuk satu rombel. Bagian
baru dapat dipilih setelah Kelas dan direset ketika Kelas berganti. Ekspor hanya
memuat pasangan tugas yang sesuai Kelas/Bagian serta filter mapel.
