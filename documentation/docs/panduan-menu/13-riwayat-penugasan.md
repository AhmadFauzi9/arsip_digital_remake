---
title: 13. Riwayat Penugasan
sidebar_position: 13
---

## Membuka halaman

Buka **Master Data → Penugasan Guru → Riwayat Penugasan**, atau ketik Riwayat
Penugasan pada pencarian navbar. Halaman berada di `/guru/riwayat-penugasan`.

Menu ini memisahkan tampilan lintas tahun dari Detail Guru. Detail Guru hanya
menampilkan penugasan pada tahun aktif aplikasi, tanpa dropdown tahun atau
tombol Kelola.

## Membaca dan menyaring

1. Tabel menampilkan No, Tahun Ajaran, Guru, NIY, Wali Kelas,
   Jabatan, Guru Mapel, Status dan Aksi. Satu baris adalah satu guru pada satu tahun.
   NIY ditampilkan pada kolom sendiri setelah nama guru, menggunakan identitas
   yang sama dari Data Guru. Nilai yang belum diisi ditampilkan sebagai —.
2. Awalnya semua tahun tampil, tahun terbaru terlebih dahulu. Pilih tahun
   untuk membatasi hasil tanpa mengubah tahun aktif aplikasi.
3. Pencarian menerima nama/NIP/username guru, kelas, jabatan, mapel atau tahun.
   Contoh: `PIP` menemukan penugasan koordinator PIP.
4. Pilih 5/10/25/50/Semua baris melalui bagian atas atau bawah. Keduanya
   tersinkron. Filter/pencarian/jumlah baris mengembalikan halaman ke awal.
5. **Reset** menghapus filter. Jika tidak ada penugasan yang sesuai, tabel
   menampilkan keadaan kosong.
6. Filter **Status** menyediakan Aktif, Sebagian Berakhir dan Berakhir.
   Aktif berarti seluruh penugasan belum diakhiri pada tahun ajaran di baris
   tersebut, bukan bukti masih bertugas pada tahun aktif aplikasi. Sebagian
   Berakhir berarti beberapa tugas sudah berakhir dan sebagian masih aktif
   pada guru/tahun tersebut. Berakhir berarti seluruh tugas telah diakhiri.
   Status akun dan kepegawaian guru berdiri sendiri.

## Contoh data dummy

Fixture wali/jabatan menghasilkan **16 baris guru/tahun**, masing-masing 8 pada
**2024/2025** dan **2025/2026**. Ditambah 4 baris guru/tahun **2026/2027**
dari 5 pasangan Guru Mapel Ganjil, sehingga total awal **20 baris guru/tahun**. Contohnya Ahmad Fauzi berpindah dari wali VII A ke VIII A,
sekaligus menjadi koordinator PIP. Pada 2025/2026 ia juga mengisi BP/BK
bersama Siti Aminah. Ada pula guru yang hanya bertugas sebagai koordinator.

Data memakai identitas contoh dari Data Guru dan hubungan yang sama dengan
menu Wali Kelas/Master Jabatan. Pilih tahun lama pada menu tersebut untuk mencoba
mengubah penugasannya; hasilnya langsung tercermin di riwayat. Tahun aktif
2026/2027 belum memiliki wali/jabatan awal, tetapi sudah memiliki tugas mapel contoh. Muat ulang halaman bila contoh belum
terlihat setelah pembaruan aplikasi; perubahan sementara akan kembali ke contoh.

## Detail dan ekspor

Kolom jabatan menampilkan satu nama dengan potongan teks jika panjang. Badge
**+1**, **+2**, dan seterusnya menunjukkan jumlah jabatan tambahan. Lebar kolom
tetap; banyaknya jabatan tidak membuat baris bertambah tinggi. Klik ringkasan
jabatan atau **Aksi → Detail** untuk membaca seluruh jabatan, kelas, tahun dan
identitas guru pada modal.

Detail kini menampilkan setiap periode tugas: jenis, nama tugas, status,
Mulai Dicatat, Diakhiri, keterangan perubahan dan pelaku. Waktu memakai WIB.
Tanggal mulai fixture lama ditampilkan — karena belum ada sumber tanggalnya.
Waktu ini adalah saat perubahan dicatat di pratinjau, bukan tanggal SK atau
tanggal historis mulai/berakhir mengajar. Nama jabatan pada periode lama
dipertahankan walaupun nama di Master Jabatan diubah kemudian.

Toolbar menyediakan **Ekspor hasil filter** ke Excel. Seluruh hasil pencarian/
filter tahun ikut diekspor, termasuk halaman berikutnya; nama jabatan lengkap
tetap disertakan. Jika hasil kosong, muncul modal validasi. Ekspor mengikuti
filter, bukan checkbox pilihan untuk penyalinan.
Excel berisi satu baris per periode tugas, termasuk tugas berakhir serta
waktu/keterangan/pelaku, sehingga jumlah baris Excel dapat lebih besar daripada
jumlah baris guru/tahun pada tabel. Kredensial akun tidak disertakan.

## Melanjutkan penugasan ke tahun aktif

Untuk satu guru, buka **Aksi → Salin Penugasan** pada baris yang diinginkan.
Tidak perlu mencentang checkbox. Pratinjau hanya memuat penugasan guru/tahun
pada baris tersebut, meskipun checkbox guru lain sedang dipilih. Pilih penugasan
yang diteruskan lalu simpan. Aturan tahun, konflik dan duplikat sama dengan
penyalinan melalui toolbar. Batal tidak mengubah pilihan checkbox.

1. Aktifkan tahun tujuan melalui **Periode Akademik**. Misalnya 2027/2028.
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
   Penugasan yang sudah diakhiri tidak ikut disalin. Jika seluruh tugas pada
   baris berakhir, tombol tetap aktif tetapi menampilkan modal validasi.
6. Baris dengan akun guru nonaktif, kepegawaian Berhenti/Pensiun, sumber yang berubah, kelas/jabatan hilang,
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

## Mengganti atau mengakhiri penugasan

1. Di Wali Kelas, Master Jabatan atau Guru Mapel, pilih periode dan tugas yang dimaksud.
2. **Edit** mengganti guru, memindahkan wali kelas, atau mengubah pilihan guru
   jabatan. Relasi lama yang dilepas ditutup; relasi baru mendapat periode baru.
3. **Aksi → Akhiri** atau toolbar **Akhiri Terpilih** mengakhiri tugas tanpa
   menghapus identitas guru maupun catatan tugas. Konfirmasi Batal tidak mencatat.
4. Periksa Riwayat Penugasan. Baris guru lama tetap ada meski semua tugasnya
   sudah berakhir. Detail memperlihatkan kapan dan oleh siapa perubahan dicatat.
5. Jika guru yang sama ditugaskan kembali ke tugas/tahun sama, dibuat periode
   baru; periode berakhir sebelumnya tidak dibuka kembali atau ditimpa.

Contoh: tahun 2025/2026 Ahmad Fauzi menjadi wali VIII A. Ganti wali menjadi
Rina Wulandari. Riwayat Ahmad tetap mencatat VIII A sebagai Berakhir, sementara
Rina memiliki periode baru. Akhiri tugas Rina: kedua periode tetap terlihat.
Jika Ahmad masih memiliki jabatan PIP, status barisnya Sebagian berakhir.

Simpan tanpa mengubah relasi/nama tugas tidak membuat periode ganda. Perubahan
nama jabatan menutup periode dengan nama lama dan membuka catatan bernama baru
untuk hubungan yang masih tersimpan, termasuk pada tahun lain karena katalog
jabatan berlaku lintas tahun. Ini waktu pencatatan perubahan, bukan pergantian
tahun ajaran otomatis. Mengganti tahun aktif tidak mengakhiri tugas tahun lama.

Guru yang memiliki riwayat wali, jabatan atau mapel tidak dapat dihapus melalui Data
Guru, meskipun tugasnya sudah berakhir. Tahun yang masih dirujuk riwayat tidak
dapat dihapus/diganti. Identitas/NIP guru pada daftar mengikuti Data Guru terkini,
sedangkan label tugas tiap periode disimpan dalam catatan. Nonaktifkan akun
tidak otomatis mengakhiri tugas; pengelolaan status akun tetap terpisah.

## Data yang ditampilkan dan batasnya

Seluruh data hanya memori frontend. Navigasi internal mempertahankan data,
sedangkan reload/logout mengembalikan contoh awal. Belum ada backend, database,
audit permanen atau pembatasan izin nyata. Halaman/ekspor/penyalinan dibatasi
Admin/Superuser pada pratinjau. Katalog Hak Akses Pengguna menyediakan
fitur Riwayat Penugasan dengan tindakan Lihat, Ekspor dan Kelola (penyalinan)
untuk rancangan integrasi nanti. Penguncian/Tutup Tahun Ajaran belum tersedia.

## Guru Mapel

Riwayat kini mencakup tugas dari [Guru Mapel](30-guru-mapel.md). Ringkasan memakai badge tambahan; Detail/Excel menampilkan periode tugas beserta semester pada labelnya. Salin ke Tahun Aktif masih khusus wali kelas/jabatan, belum menyalin mapel.

Kode Guru juga ditampilkan pada tabel/detail/ekspor dari record guru terkini.
Relasi dan snapshot penugasan tetap berdasarkan ID; perubahan kode tidak
membuat riwayat guru baru atau mengubah label tugas historis.
