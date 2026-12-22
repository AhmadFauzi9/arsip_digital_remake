---
title: 13. Riwayat Penugasan
sidebar_position: 13
---

## Membuka halaman

Buka **Master Data → Data Guru → Riwayat Penugasan**, atau ketik Riwayat
Penugasan pada pencarian navbar. Halaman berada di `/guru/riwayat-penugasan`.

Menu ini memisahkan tampilan lintas tahun dari Detail Guru. Detail Guru hanya
menampilkan penugasan pada tahun aktif aplikasi, tanpa dropdown tahun atau
tombol Kelola.

## Membaca dan menyaring

1. Tabel menampilkan No, Tahun Ajaran, Guru, NIY, Wali Kelas,
   serta Jabatan. Satu baris adalah satu guru pada satu tahun.
   NIY ditampilkan pada kolom sendiri setelah nama guru, menggunakan identitas
   yang sama dari Data Guru. Nilai yang belum diisi ditampilkan sebagai —.
2. Awalnya semua tahun tampil, tahun terbaru terlebih dahulu. Pilih tahun
   untuk membatasi hasil tanpa mengubah tahun aktif aplikasi.
3. Pencarian menerima nama/NIP/username guru, kelas, jabatan atau tahun.
   Contoh: `PIP` menemukan penugasan koordinator PIP.
4. Pilih 5/10/25/50/Semua baris melalui bagian atas atau bawah. Keduanya
   tersinkron. Filter/pencarian/jumlah baris mengembalikan halaman ke awal.
5. **Reset** menghapus filter. Jika tidak ada penugasan yang sesuai, tabel
   menampilkan keadaan kosong.

## Contoh data dummy

Tersedia **16 baris guru/tahun**, masing-masing 8 pada **2024/2025** dan
**2025/2026**. Contohnya Ahmad Fauzi berpindah dari wali VII A ke VIII A,
sekaligus menjadi koordinator PIP. Pada 2025/2026 ia juga mengisi BP/BK
bersama Siti Aminah. Ada pula guru yang hanya bertugas sebagai koordinator.

Data memakai identitas contoh dari Data Guru dan hubungan yang sama dengan
menu Wali Kelas/Master Jabatan. Pilih tahun lama pada menu tersebut untuk mencoba
mengubah penugasannya; hasilnya langsung tercermin di riwayat. Tahun aktif
2026/2027 tetap tanpa penugasan awal. Muat ulang halaman bila contoh belum
terlihat setelah pembaruan aplikasi; perubahan sementara akan kembali ke contoh.

## Detail dan ekspor

Kolom jabatan menampilkan satu nama dengan potongan teks jika panjang. Badge
**+1**, **+2**, dan seterusnya menunjukkan jumlah jabatan tambahan. Lebar kolom
tetap; banyaknya jabatan tidak membuat baris bertambah tinggi. Klik ringkasan
jabatan atau **Aksi → Detail** untuk membaca seluruh jabatan, kelas, tahun dan
identitas guru pada modal.

Toolbar menyediakan **Ekspor hasil filter** ke Excel. Seluruh hasil pencarian/
filter tahun ikut diekspor, termasuk halaman berikutnya; nama jabatan lengkap
tetap disertakan. Jika hasil kosong, muncul modal validasi. Ekspor mengikuti
filter, bukan checkbox pilihan untuk penyalinan.

## Melanjutkan penugasan ke tahun aktif

Untuk satu guru, buka **Aksi → Salin Penugasan** pada baris yang diinginkan.
Tidak perlu mencentang checkbox. Pratinjau hanya memuat penugasan guru/tahun
pada baris tersebut, meskipun checkbox guru lain sedang dipilih. Pilih penugasan
yang diteruskan lalu simpan. Aturan tahun, konflik dan duplikat sama dengan
penyalinan melalui toolbar. Batal tidak mengubah pilihan checkbox.

1. Aktifkan tahun tujuan melalui **Master Tahun Ajaran**. Misalnya 2027/2028.
   Penugasan tahun lama tetap tersimpan pada tahunnya; tidak dipindahkan atau
   dihapus ketika tahun aktif berganti.
2. Buka **Riwayat Penugasan**, pilih satu tahun sumber, misalnya 2026/2027.
   Untuk mencoba data dummy awal, gunakan 2025/2026 ke tahun aktif 2026/2027.
3. Centang guru yang akan dilanjutkan. Checkbox header memilih seluruh baris
   pada halaman ini. Untuk semua halaman, klik **Pilih semua ... hasil filter**
   setelah memilih minimal satu baris. Pilihan tetap tersimpan saat berganti
   halaman; mengganti filter/pencarian/jumlah baris atau Reset mengosongkannya.
4. Klik toolbar **Salin ke Tahun Aktif**. Guru harus berasal dari satu tahun
   sebelum tahun aktif; pilihan campuran tahun, tahun aktif atau tahun mendatang
   ditolak lewat modal validasi.
5. Modal menampilkan tahun sumber/tujuan serta daftar wali kelas dan jabatan
   secara terpisah. Awalnya semua yang tersedia dicentang. Lepaskan centang
   penugasan yang tidak diteruskan. **Pilih yang tersedia** memilih semua yang
   lolos pemeriksaan; **Kosongkan pilihan** melepas semua centang.
6. Baris dengan guru nonaktif, sumber yang berubah, kelas/jabatan hilang,
   penugasan yang sudah ada atau konflik diberi keterangan. Kelas yang sudah
   memiliki wali dan guru yang sudah menjadi wali kelas lain tidak ditimpa.
   Satu jabatan boleh diisi beberapa guru, tetapi pasangan guru/jabatan yang
   sudah ada tidak diduplikasi.
7. Klik **Salin Penugasan**. Minimal satu penugasan harus dipilih. Seluruh
   pilihan diperiksa kembali sebelum perubahan diterapkan bersama. Jika ada
   masalah pada pilihan, tidak ada penugasan lain yang disimpan sebagian.
   **Batal** menutup pratinjau tanpa perubahan.

Hasil tampil di Wali Kelas/Master Jabatan dan Detail Guru pada tahun aktif,
serta menjadi baris tahun tujuan pada Riwayat Penugasan. Data tahun sumber
tetap utuh. Penyalinan ulang menandai yang sudah ada sehingga tidak menggandakan
data. Perubahan setelah penyalinan dilakukan melalui menu Wali Kelas/Master Jabatan.
Penyalinan tidak mengubah biodata, username, atau sandi guru.

Halaman digunakan untuk meninjau dan mengekspor. Perubahan penugasan tetap melalui Wali Kelas atau
Master Jabatan, sedangkan biodata melalui Data Guru. Keterangan lebih lanjut
tersedia pada ikon **i** di judul halaman. Pada ponsel, tabel dapat digeser
di dalam kartu tanpa melebarkan seluruh halaman.

## Data yang ditampilkan dan batasnya

Riwayat membaca penugasan per tahun yang masih tersimpan pada sumber data
bersama. Penugasan awal manual/impor langsung terlihat. Nama guru/jabatan
mengikuti perubahan terbaru. Ini bukan log setiap pengeditan atau snapshot
identitas lama: penugasan yang dilepas tidak lagi tampil, dan guru yang dihapus
tidak memiliki baris riwayat. Jika salah satu penugasan masih ada, baris guru/
tahun tetap muncul dengan informasi tersebut.

Seluruh data hanya memori frontend. Navigasi internal mempertahankan data,
sedangkan reload/logout mengembalikan contoh awal. Belum ada backend, database,
audit permanen atau pembatasan izin nyata. Katalog Hak Akses Pengguna menyediakan
fitur Riwayat Penugasan dengan tindakan Lihat, Ekspor dan Kelola (penyalinan)
untuk rancangan integrasi nanti. Penguncian/Tutup Tahun Ajaran belum tersedia.
