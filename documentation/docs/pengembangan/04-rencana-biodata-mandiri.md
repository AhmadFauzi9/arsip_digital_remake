---
title: 04. Rencana Pengisian Biodata Mandiri dan Koordinasi Buku Induk
sidebar_position: 4
---

## Status dan tujuan

**Rencana pengguna, sebagian sudah berupa pratinjau frontend.** Akun tiap siswa,
login terkait biodata dan perubahan username/password siswa sudah tersedia;
pengisian mandiri biodata serta koordinasi kelengkapan belum dibuat. Dokumen ini menjadi acuan
pengembangan berikutnya untuk Data Siswa, akun pengguna dan Buku Induk.
Status berjalan dirinci pada [panduan Akun Siswa](../panduan-menu/16-akun-siswa.md).

Sebagian besar biodata siswa akan diisi oleh siswa sendiri atau orang tua siswa.
Tujuannya mengurangi pekerjaan input Admin/operator dan meningkatkan kevalidan
data karena pihak yang mengetahui serta bertanggung jawab atas biodata tersebut
mengisinya langsung. Pengisian oleh pemilik data merupakan upaya meningkatkan
akurasi, bukan jaminan bahwa semua data otomatis benar.

## Pembagian tanggung jawab

| Pihak | Tanggung jawab yang direncanakan |
| --- | --- |
| Siswa atau orang tua siswa | Mengisi sebagian besar biodata siswa, melengkapi kekurangan dan memperbaiki data yang keliru; bertanggung jawab atas kebenaran isian |
| Wali Kelas | Mengoordinasikan kelengkapan biodata siswa pada kelas yang diampunya, memantau kekurangan dan menindaklanjuti pengisian/perbaikan kepada siswa atau orang tua |
| Admin | Mengoordinasikan Wali Kelas dan memantau penyelesaian kelengkapan data antarkelas |
| Admin/operator Buku Induk | Mengisi atau menyusun Buku Induk menggunakan biodata yang telah dilengkapi, sehingga tidak perlu mengetik sebagian besar biodata siswa satu per satu |

Dalam rencana ini, **orang tua/wali siswa** berbeda dengan **Wali Kelas**.
Wali Kelas merupakan guru yang mengoordinasikan siswa di kelasnya.

## Alur yang dituju

1. Setiap siswa memiliki akun dengan username dan password. Pengelolaan dan
   tampilan informasi akun siswa mengacu pada pola akun di menu Data Guru.
2. Siswa atau orang tua mengisi biodata siswa yang bersangkutan.
3. Wali Kelas mengoordinasikan kelengkapan data kelasnya dan menindaklanjuti
   siswa yang masih perlu melengkapi atau memperbaiki isian.
4. Admin mengoordinasikan Wali Kelas agar kelengkapan biodata seluruh kelas
   dapat diselesaikan.
5. Admin/operator menggunakan biodata tersebut untuk pekerjaan Buku Induk.
   Fokus pekerjaannya adalah pengisian Buku Induk, bukan menjadi pengisi utama
   seluruh biodata siswa.

Contoh: orang tua membantu siswa melengkapi biodata. Wali Kelas menemukan isian
yang masih kosong lalu meminta siswa/orang tua melengkapinya. Admin memantau
tindak lanjut melalui koordinasi dengan Wali Kelas. Data yang sudah lengkap
digunakan Admin/operator untuk mengisi Buku Induk.

## Akun dan pengelolaan oleh pemiliknya

- Setiap siswa mempunyai akun sendiri yang terhubung ke biodata siswa tersebut.
- Akun Admin, Guru dan Siswa tetap dapat dikelola oleh masing-masing pemiliknya,
  termasuk perubahan username, password dan data diri lainnya sesuai hak akses.
- Biodata yang diisi siswa/orang tua, dipantau Wali Kelas dan digunakan untuk
  Buku Induk harus mengacu pada data siswa yang sama, agar tidak timbul salinan
  biodata yang berbeda antarhalaman.

Pada pratinjau, akun siswa dibuat otomatis saat tambah/impor dan reset
sandi dilakukan Admin/Superuser melalui Data Siswa. Rancangan akun produksi,
pemulihan mandiri, kebutuhan akun orang tua terpisah, rincian field yang dapat diubah setiap peran, indikator kelengkapan,
serta mekanisme pemeriksaan/persetujuan belum ditetapkan. Rincian tersebut
perlu ditentukan saat alur ini mulai dibuat; dokumen ini tidak menetapkan
tambahan kolom biodata, status persetujuan atau menu baru di luar rencana di atas.

## Kondisi saat ini dan batas penyimpanan

Saat ini [Data Siswa](../panduan-menu/15-data-siswa.md) dikelola Admin/Superuser
dengan data/foto/akun di satu store memori root. Setiap siswa mempunyai akun
login yang terhubung; Profil Saya siswa menampilkan biodatanya dan dapat
mengubah username/password akun tersebut. Pengisian mandiri siswa/orang tua, pemantauan kelengkapan oleh Wali Kelas,
koordinasi Admin dan pengisian/cetak Buku Induk belum dibuat.

Editor akun siswa sudah mengubah registry login pratinjau. Profil Admin/Guru
masih simulasi tersendiri dan belum mengubah registry loginnya. Seluruhnya
belum memakai autentikasi nyata.

Data/akun siswa bertahan saat logout/login internal, tetapi hilang saat reload.
Fitur lain mengikuti batas penyimpanan masing-masing. Belum ada backend
Go, MySQL atau penyimpanan permanen untuk alur ini. Tahap implementasi tetap
mengikuti arahan frontend dahulu. Penjelasan struktur saat ini ada pada
[modul students](../frontend/17-modul-students.md) dan
[sesi demo](../frontend/16-akun-demo-dan-admin.md).
