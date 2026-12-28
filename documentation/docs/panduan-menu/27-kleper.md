---
title: 27. Kleper
sidebar_position: 27
---

## Tujuan dan acuan

Buka **Buku Induk Siswa → Kleper** sebagai Admin/Superuser. Menu menyusun
indeks siswa per huruf awal nama A–Z seperti lembar KLEPER pada file
`KLEPER 2018-2019-2020.xlsx`. File hanya menjadi acuan layout, bukan sumber
impor identitas. Data berasal langsung dari Master Data Siswa berdasarkan ID.

Kolom No, No Induk, Nama dan Keterangan dipertahankan. Kolom gabungan pada
Excel dipisah menjadi **Kelas Masuk, Tahun Masuk, Kelas Keluar, Tahun Keluar**.
No berurutan dalam masing-masing kelompok huruf. Nama dengan awal non-A–Z
berada pada kelompok #. Baris aktif tidak menampilkan data keluar.

## Sumber dan pembaruan data

Nama/No Induk/keterangan mengikuti record siswa, bukan salinan khusus Kleper.
Jika siswa diedit/dihapus pada Master Data Siswa, Kleper ikut berubah selama
navigasi portal. Tidak ada fitur tambah/impor/edit/hapus biodata di Kleper.
Dropdown **Detail** menampilkan informasi Kleper dan ID siswa yang dirujuk.

Lengkapi data melalui Master Data Siswa:

1. Bagian Penerimaan: Diterima di Kelas (pilihan Master Kelas) dan Tahun Ajaran
   Masuk (Periode Akademik). Kelas Saat Ini tetap terpisah dari kelas masuk.
2. Bagian Status & Keluar: status, Kelas Keluar dan Tahun Ajaran Keluar dari
   master. Isi tanggal/alasan keluar sesuai kewajiban biodata yang berlaku.
3. Simpan lalu buka Kleper. Tidak perlu menambah data yang sama kembali.

Kelas masuk mempertahankan nilai nama historis yang sudah dipakai biodata;
kelas keluar memakai ID kelas. Tahun mengikuti nilai master yang sudah dipakai
Data Siswa dan dicatat sebagai referensi agar tidak dihapus/diubah saat dipakai.
Jika data masuk/keluar belum diisi, kolom menampilkan —; sistem tidak menebak
dari kelas saat ini atau tanggal kalender. Keterangan menampilkan status/alasan
keluar bila bukan Aktif dan catatan Buku Induk dari biodata.

## Filter dan pencarian

Gunakan pencarian nama/nomor induk/keterangan, huruf awal, kelas masuk/keluar,
dan tahun masuk/keluar. Opsi kelas/tahun mengikuti master. Semua kondisi
digabungkan; kosong berarti tidak membatasi. Data otomatis diurutkan A–Z;
tidak ada pilihan urutan terpisah karena sudah tersedia filter huruf.
Kontrol jumlah tampilan atas/footer tersinkron. Panel filter/kebab ponsel
mengikuti komponen bersama; tabel bergulir di containernya.

Contoh: pilih Huruf A dan Tahun Masuk 2026/2027. Hanya siswa yang memenuhi
keduanya tampil. Detail membaca record berdasarkan ID, sehingga nama berubah
tidak memutus hubungan data.

## Ekspor Excel dan Print

Toolbar **hanya Ekspor Excel dan Print**. Keduanya memproses seluruh hasil
filter, termasuk halaman lain, bukan hanya baris yang terlihat. Tanpa filter,
seluruh siswa diproses. Tidak ada checkbox atau pilihan per baris yang membatasi
ekspor. Hasil kosong menampilkan modal validasi tanpa membuat berkas/cetakan.

Excel berisi lembar per huruf yang memiliki data, judul BUKU KLEPER (A), dst.,
delapan kolom data terpisah, border dan informasi filter. Nomor Induk disimpan
sebagai teks agar nol awal tidak hilang. Susunan per huruf diadaptasi dari
blok-blok horizontal A–Z pada file acuan menjadi lembar tersendiri agar mudah
dicetak. Tidak menyertakan kolom Aksi, ID internal atau kredensial siswa.

Print membuka dialog cetak browser dengan tabel kelompok huruf pada halaman
terpisah, A4 portrait, header kolom berulang saat tabel panjang. Aksi/filter/
sidebar tidak ikut dicetak. Hasil fisik tetap bergantung pengaturan printer,
margin dan skala yang dipilih pengguna; periksa pratinjau sebelum mencetak.
Kop nama madrasah bergaris, judul, ukuran teks, border tabel dan header abu-abu
memakai gaya cetak SI-MATSAMA yang sama dengan checklist Berkas Siswa.
Susunan delapan kolom dan pemisahan kelompok huruf tetap mengikuti Excel
acuan karena sumber SI-MATSAMA belum memiliki menu Kleper.

## Batas penyimpanan

Tidak ada penyimpanan Kleper baru. Master Data Siswa/kelas/tahun masih state
pratinjau frontend; reload mengembalikan dummy. Excel yang diunduh adalah
snapshot pada saat ekspor, tidak otomatis berubah setelah biodata diedit.
Belum ada API Go/MySQL atau autentikasi server. Jangan memakai data asli pada
portal demo. Template impor Data Siswa harus diunduh ulang untuk kolom baru
Kelas Keluar/Tahun Ajaran Keluar.

## Filter kelas masuk dan keluar

Masing-masing filter sekarang berupa pasangan Kelas masuk + Bagian masuk,
dan Kelas keluar + Bagian keluar. Pilihan tahun masuk/keluar tetap terpisah.
Bagian mengikuti Kelas dan dikosongkan saat Kelas berubah. Semua pasangan memakai
komponen bersama; filter keluar tetap hanya cocok pada catatan siswa yang telah
keluar/lulus. Ekspor dan Print memuat hasil serta keterangan filter yang sama.
