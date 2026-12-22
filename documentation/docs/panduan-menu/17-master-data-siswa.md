---
title: 17. Master Data Siswa
sidebar_position: 17
---

## Tujuan

Menu **Pengaturan → Master Data Siswa** (`/settings/master/siswa`) menentukan
isian biodata yang wajib atau opsional. Tersedia untuk Admin/Superuser, juga
dapat ditemukan lewat pencarian navbar. Halaman ini mengatur kewajiban isian,
bukan hak akses pengguna atau penambahan kolom biodata baru.

Ada 68 isian biodata dan satu Foto Siswa. Aturan dipakai bersama oleh form
tambah/edit, validasi impor Excel, tanda bintang dan informasi template.
Pengisian mandiri siswa/orang tua tetap belum diaktifkan; pengaturan ini
menjadi acuan yang dapat dipakai ketika alur tersebut dibuat.

## Langkah mengatur

1. Buka ikon **Pengaturan**, pilih **Master Data Siswa**.
2. Cari nama isian atau pilih bagian seperti Identitas, Orang Tua, Data Tambahan
   dan Foto. Filter tidak menghilangkan perubahan pada isian yang tersembunyi.
3. Nyalakan sakelar untuk **Wajib**, matikan untuk **Opsional**.
4. Tekan **Simpan**. Perubahan yang belum disimpan belum memengaruhi form lain.
5. Buka Data Siswa lalu Tambah/Edit. Isian wajib diberi tanda * dan akan ditolak
   jika kosong. Modal menunjukkan isian yang perlu dilengkapi dan form membuka
   bagian terkait.

Contoh: pertahankan **Nama Lengkap** sebagai Wajib dan **Golongan Darah** sebagai
Opsional. Jika Golongan Darah dinyalakan lalu disimpan, siswa yang tidak memiliki
isian tersebut harus melengkapinya pada penyimpanan tambah/edit maupun impor.
Matikan dan simpan kembali untuk mengizinkan nilai kosong.

**Batal** mengembalikan draft ke aturan terakhir tersimpan. **Gunakan Bawaan**
mengisi draft dengan aturan awal; tekan Simpan untuk menerapkannya. Meninggalkan
halaman membuang draft yang belum disimpan.

## Aturan bersyarat dan format

- Secara bawaan NIS, Nama, Jenis Kelamin, Tanggal Lahir, Tahun Masuk dan Status
  Siswa wajib. Sebagian besar isian lain, termasuk Golongan Darah/Foto, opsional.
- Sakelar Kelas Saat Ini berlaku ketika status siswa Aktif. Sakelar tanggal dan
  alasan meninggalkan madrasah berlaku ketika status Lulus/Pindah/Keluar/Meninggal.
  Kondisi tercantum pada isian terkait. Menonaktifkan sakelar membolehkan kosong.
- Semua sakelar dapat diubah, termasuk isian identitas. Jika NIS opsional dan
  kosong saat tambah siswa, username otomatis memakai nama dasar `siswa` dengan
  akhiran unik. Jika Nama kosong, tampilan memakai NIS atau username sebagai
  pengenal; nilai Nama tidak diisi otomatis dengan pengenal tersebut.
- Opsional berarti boleh kosong. Format, keunikan identitas yang diisi, referensi
  kelas/tahun dan urutan tanggal tetap diperiksa. Status Aktif tetap tidak boleh
  disertai data meninggalkan madrasah yang bertentangan.
- Foto wajib berlaku pada form dan validasi simpan. Excel tidak membawa foto,
  sehingga impor baru tidak bisa disimpan ketika Foto Siswa wajib. Isi melalui
  form manual atau atur foto opsional untuk kebutuhan impor.

## Data lama dan Excel

Menyimpan aturan tidak mengubah/menghapus biodata lama dan tidak otomatis
memeriksa seluruh siswa. Aturan terbaru berlaku pada penyimpanan berikutnya.
Jika isian baru diwajibkan, edit siswa lama juga perlu melengkapinya sebelum
berhasil disimpan. Semua baris impor diperiksa sebelum mutasi; kegagalan satu
baris membatalkan seluruh batch dan pembuatan akun.

Template Excel memiliki lembar **Aturan Isian** yang mencatat pengaturan ketika
template diunduh, termasuk kondisi wajib. Saat impor, yang digunakan adalah
aturan aplikasi saat tombol Impor ditekan. Mengubah lembar Aturan Isian di file
tidak mengubah pengaturan aplikasi. Struktur kolom Data Siswa tetap sama.

## Penyimpanan dan batas

Aturan disimpan di memori root bersama data siswa dan bertahan saat navigasi serta
logout/login internal pada tab yang sama. Reload mengembalikan aturan bawaan.
Tidak ada penyimpanan server/MySQL. Pembatas peran masih pratinjau frontend.
Aturan ini tidak memberi izin edit biodata siswa; Profil Saya siswa tetap hanya
menampilkan biodata sebagai teks. Lihat [Data Siswa](15-data-siswa.md),
[Akun Siswa](16-akun-siswa.md) dan [catatan modul](../frontend/17-modul-students.md).
