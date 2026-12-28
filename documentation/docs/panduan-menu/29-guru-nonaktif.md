---
title: 29. Guru Nonaktif
sidebar_position: 29
---

## Tujuan dan cakupan tahap pertama

Buka **Master Data → Data Guru → Guru Nonaktif** (`/guru/nonaktif`). Menu
khusus Admin/Superuser, terpisah dari Riwayat Penugasan karena status akun dan
riwayat tugas memiliki fungsi berbeda. Workflow merujuk Guru Nonaktif RADISTER,
dengan desain dan komponen bersama Arsip Digital.

Tahap ini mengelola **status akun contoh**, alasan/tanggal penonaktifan dan
aktivasi kembali. Belum mengakhiri penugasan, mencabut sesi server atau
menggabungkan backend RADISTER. Akun guru contoh belum dipetakan ke login
portal lima peran; jangan menganggap status ini sebagai pencabutan login nyata.
Pengakhiran tugas dilakukan terpisah melalui **Akhiri** di Wali Kelas/Master
Jabatan/Guru Mapel. Catatan periode yang diakhiri tetap tersedia di Riwayat Penugasan
selama sesi frontend. Nonaktifkan akun tidak menjalankan tindakan itu otomatis.

## Perbedaan akun dan penugasan

**Nonaktifkan Akun** mengatur akses akun, bukan menyatakan guru berhenti
menjadi wali kelas, mengajar atau memegang jabatan. Akun dapat diblokir
sementara tanpa mengubah penugasannya.

| Status akun | Penugasan | Arti |
| --- | --- | --- |
| Aktif | Masih tercatat | Akun aktif dan guru memiliki tugas |
| Aktif | Tidak ada/semua berakhir | Guru belum memiliki tugas atau tugasnya sudah diakhiri; belum tentu berhenti |
| Nonaktif | Masih tercatat | Akun diblokir tanpa otomatis mengakhiri tugas |
| Nonaktif | Semua berakhir | Akun dinonaktifkan dan seluruh tugas telah diakhiri secara terpisah |

Jika guru berhenti, catat **Status Kepegawaian: Berhenti/Pensiun** melalui aksi
Kepegawaian di Data Guru. Pengakhiran tugas dan pemblokiran akun tetap dua
tindakan terpisah: akhiri tugas melalui Wali Kelas/Master Jabatan/Guru Mapel, kemudian
nonaktifkan akun melalui Data Guru bila diperlukan.
Catatan tugas tetap tersedia di Riwayat Penugasan; akun masuk Guru Nonaktif.
Aktifkan Kembali hanya mengubah status akun, tidak membuka periode tugas yang
sudah berakhir. Sebaliknya, mengakhiri seluruh tugas tidak menonaktifkan akun.

Status Kepegawaian **Aktif/Berhenti/Pensiun** kini tersedia terpisah melalui
[Data Guru](07-data-guru.md#status-kepegawaian), dengan tanggal, catatan dan
riwayat perubahan. Mengubahnya tidak otomatis mengubah akun atau tugas, tetapi
Berhenti/Pensiun menahan pemberian tugas baru. Menu yang masih bernama **Guru Nonaktif**
menampilkan **akun guru nonaktif**, bukan kesimpulan bahwa orangnya sudah
berhenti bekerja. Pencabutan akses/sesi login nyata masih memerlukan integrasi
backend; saat ini yang berubah adalah status akun contoh pada frontend.

## Menonaktifkan akun

1. Di Data Guru, tekan ikon **gembok setelah reset sandi**, status **Aktif**,
   atau **Aksi → Nonaktifkan** pada guru.
   Ikon gembok setelah reset sandi di Wali Kelas/Guru Mapel membuka modal yang sama.
   Perubahan dari Wali Kelas langsung berlaku pada Data Guru karena ID akun
   guru sama; penugasan tidak ikut diakhiri.
2. Periksa nama. Isi **Tanggal Nonaktif** dan **Alasan** maksimal 1.000 karakter.
   Tanggal awal hari ini WIB; tanggal mendatang/tidak valid ditolak.
3. Tekan **Nonaktifkan**. Alasan kosong membuka modal validasi; draft tetap ada.
4. Guru muncul pada Guru Nonaktif. Data Guru tetap menampilkan identitasnya,
   dengan akun Nonaktif; sel Username/Password digabung dan berisi badge Akun Nonaktif.
   Biodata serta hubungan tugas tetap disimpan. Batal tidak menyimpan perubahan.

Contoh: Ahmad Fauzi dinonaktifkan dengan alasan `Akses sementara dihentikan`
pada tanggal hari ini. Riwayat wali/jabatannya tetap dapat dibaca; status akun
tidak dianggap sebagai tanggal berhenti mengajar atau tanggal berakhirnya tugas.

## Membaca daftar dan mengaktifkan kembali

- Tabel memuat No, Nama, NIP/NIY, Username, Kepegawaian, Tanggal Nonaktif, Alasan dan Aksi.
  Kepegawaian menampilkan Aktif/Berhenti/Pensiun dari record yang sama dengan
  Data Guru, memakai badge yang sama. Semua akun pada daftar ini sudah nonaktif;
  kepegawaian menjelaskan keadaan gurunya dan tidak menentukan akses akun.
  Username hanya untuk identifikasi; tidak ada kolom sandi.
- Pencarian membaca nama, NIP/NIY, username dan alasan. Urutan Nama A–Z/Z–A
  dan pilihan jumlah baris atas/bawah memakai komponen bersama.
- **Muat Ulang** menutup detail dan membaca state terkini, bukan reload browser.
- **Detail** menampilkan biodata, tanggal dan alasan sebagai teks.
- Dropdown aksi memakai lebar 168 px agar Detail dan Aktifkan Kembali tetap
  satu baris, melalui RowActionMenu bersama.
- **Aktifkan Kembali** meminta konfirmasi. Identitas dan username tetap sama,
  sandi contoh direset menjadi `contoh-reset123` dan dapat dilihat melalui
  ikon mata Data Guru. Baris keluar dari Guru Nonaktif setelah berhasil.
- Aktivasi tidak menambah, menyalin atau mengembalikan penugasan. Karena tahap
  ini belum mengakhiri penugasan, hubungan yang sudah ada tetap ada.

Alasan terakhir dan catatan perubahan status dipertahankan saat aktivasi;
penonaktifan berikutnya menyimpan alasan terakhir baru dan menambah kejadian
status pada identitas yang sama. Status yang berubah saat konfirmasi diperiksa
kembali dan tindakan ditolak bila daftar sudah berbeda.

Guru contoh Agus Setiawan sudah nonaktif pada fixture lama. Karena tidak ada
catatan tanggal/alasan lama, tabel menampilkan `—` dan **Belum ada catatan**;
sistem tidak mengarang riwayat. Tabel/filter/toolbar tetap tampil ketika kosong.

## Perlindungan data dan batas penyimpanan

Tidak ada Hapus Permanen pada menu ini. Hapus di Data Guru menolak guru nonaktif,
guru yang memiliki catatan perubahan status, atau riwayat wali/jabatan termasuk
yang sudah berakhir. Riwayat masih frontend; perlindungan relasi mapel RADISTER
belum diintegrasikan. Penyimpanan permanen tetap tahap lanjutan.

Status, tanggal, alasan dan catatan kejadian tersimpan sementara pada provider
guru di layout dashboard. Navigasi internal mempertahankan data; reload/logout
mengembalikan fixture. Belum ada MySQL, API Go, transaksi, idempotensi jaringan,
audit permanen, reset sandi aman atau penghentian sesi nyata. Aktivasi memakai
sandi contoh tetap, berbeda dari sandi acak enam karakter pada RADISTER.

Panduan terkait: [Data Guru](07-data-guru.md),
[Riwayat Penugasan](13-riwayat-penugasan.md).

Kode Guru tetap tampil dan tetap dimiliki guru yang sama ketika akunnya
nonaktif. Kode tersebut tidak boleh dipakai saat menambah guru lain.
