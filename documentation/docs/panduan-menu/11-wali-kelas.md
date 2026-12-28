---
title: 11. Wali Kelas
sidebar_position: 11
---

## Riwayat tugas yang diakhiri

Aksi pelepasan kini bernama **Akhiri** / **Akhiri Terpilih**. Mengganti guru,
mengosongkan wali pada editor massal, atau mengakhiri tugas menutup periode
lama tanpa menghapus catatannya. Riwayat Penugasan tetap menampilkan guru
lama dan waktu pencatatan perubahan. Simpan tanpa perubahan tidak menggandakan
periode. Ini masih memori frontend; reload/logout mengembalikan contoh.
Penugasan baru memerlukan akun aktif dan kepegawaian Aktif. Guru Berhenti/
Pensiun hanya dapat dipertahankan pada hubungan lama yang sama atau diakhiri;
perubahan status kepegawaian sendiri tidak mengakhiri tugas otomatis.

## Membuka halaman

Buka sidebar **Master Data → Penugasan Guru → Wali Kelas**, atau cari `wali kelas`
pada navbar. Halaman berada di `/wali-kelas`. Tautan `/guru/wali-kelas` juga
mengarahkan ke halaman ini.

Tabel memiliki kolom No, Kelas, Jumlah Siswa, Kode Guru, Wali Kelas, NIP/NIY, Nomor HP, Username,
Password dan Aksi, dengan checkbox untuk memilih kelas. Kolom Status dihapus. Username/sandi mengikuti akun guru yang sama dengan Data Guru.
Username guru aktif tampil persis seperti pada Data Guru; tidak dibuat akun
wali kelas terpisah. Jika akun guru dinonaktifkan, sel Username/Password digabung dengan badge
**Nonaktif** di tengah pada kedua tabel; tombol mata/reset/gembok disembunyikan. Mengaktifkan kembali guru akan
menampilkan akun yang sama. Kelas tanpa wali tetap menampilkan —.

Tabel menampilkan seluruh kelas resmi dari Master Kelas, termasuk yang belum
memiliki wali. Tahun aktif awal belum berisi penugasan; tahun 2024/2025 dan
2025/2026 masing-masing memiliki enam contoh wali untuk mencoba Riwayat
Penugasan. Jabatan Wali Kelas
pada Data Guru saja belum menentukan kelas/tahun penugasannya.
Penugasan awal dari Tambah/Impor Guru langsung muncul di sini. Perubahan
selanjutnya dilakukan di halaman ini dan terlihat kembali pada Detail Guru.

Untuk melanjutkan wali dari tahun lama, gunakan **Salin ke Tahun Aktif** pada
[Riwayat Penugasan](13-riwayat-penugasan.md#melanjutkan-penugasan-ke-tahun-aktif).
Hasil yang valid tampil pada tahun aktif di sini. Kelas yang sudah terisi atau
guru yang sudah menjadi wali kelas lain tidak ditimpa.

Kolom **Jumlah Siswa** berada setelah Kelas dan ditampilkan rata tengah.
Saat ini nilainya **—** karena Data Siswa belum terhubung; tanda tersebut
berarti hitungan belum tersedia, bukan nol siswa. Klik ikon **i** pada judul
kolom untuk membaca penjelasannya. Jumlah siswa belum ikut dalam ekspor Excel.

## Memilih tahun dan mencari kelas

Pada layar yang menyempit, lebar filter dan pencarian ikut menyesuaikan.
Toolbar berubah menjadi tombol titik tiga (kebab) saat ruang kartu terbatas.
Tekan tombol tersebut untuk membuka aksi yang sama, dengan label ringkas
seperti **Impor Excel** dan **Ekspor Excel**. Pada ponsel, tekan ikon **Filter**
untuk membuka pilihan jumlah baris, urutan, tingkat, bagian dan tahun. Pilihan
langsung diterapkan; tutup lewat silang, tombol filter, Escape atau klik luar.
Pada ponsel, pencarian sejajar di antara ikon filter dan menu kebab. Area filter
tidak perlu digeser ke samping. Tabel yang memiliki banyak kolom tetap dapat
digeser di dalam kartu untuk melihat kolom di sebelah kanan.

1. Tahun aktif dipilih ketika halaman dibuka. Gunakan pilihan tahun untuk
   meninjau tahun lain tanpa mengganti tahun aktif aplikasi.
2. Filter mengikuti SI-MATSAMA: jumlah baris **10/25/50/100**, **Urutkan**
   (Kelas A ke Z atau Nama A ke Z), **Kelas** 7/8/9, **Bagian**, **Tahun Ajaran**
   dan pencarian kelas/nama wali/nomor telepon. Kode Guru/Username/NIP juga dapat dicari.
3. Bagian mengikuti kelas; mengganti kelas mengosongkan pilihan bagian.
   Silang mengosongkan pencarian. Kosongkan pilihan filter untuk menampilkan semua.
4. Pilihan jumlah baris juga tersedia di bawah tabel, identik dan tersinkron
   dengan bagian atas (10/25/50/100). Mengubahnya kembali ke halaman satu.
   Pagination berada di bawah tabel. Memilih tahun lain menghapus pilihan baris
   agar aksi tidak mengenai penugasan tahun sebelumnya.

## Toolbar dan pilihan baris

Toolbar mengikuti isi SI-MATSAMA, dengan desain hijau Data Guru dan ikon solid.
Toolbar Wali Kelas berurutan Edit, Impor, Ekspor, lalu Akhiri. Form satu
penugasan dibuka melalui Edit dalam dropdown Aksi setiap kelas.
Arahkan pointer atau fokuskan tombol untuk membaca tooltip.

1. **Edit Terpilih**: centang kelas, lalu ubah wali masing-masing pada modal.
   Tiap baris hanya berisi kelas dan pilihan guru; NIP/NIY maupun nomor HP
   tidak ditampilkan agar form lebih ringkas.
   Daftar memakai satu panel dengan judul kolom Kelas/Wali Kelas, pemisah tipis,
   badge kelas serta pilihan guru yang memenuhi sisa lebar. Tahun dan jumlah
   kelas terpilih tampil di atas daftar.
   Pilihan Tanpa wali melepas penugasan. Satu guru tidak boleh dipakai dua kali.

2. **Impor Excel**: unduh template, pilih file .xlsx dan periksa pratinjau.
   Isi Kelas, Tahun Ajaran dan Kode Guru dari Daftar Guru. File lama berbasis
   Username tetap diterima; jika keduanya tersedia harus merujuk ID yang sama. Hapus baris template
   yang tidak ingin diimpor. Batas 100 baris/2 MB. Seluruh baris harus valid
   sebelum Konfirmasi Impor. Kelas dengan wali berbeda tidak ditimpa; gunakan Edit.
3. **Ekspor Excel**: konfirmasi unduhan kelas terpilih, atau seluruh hasil filter
   bila tidak ada pilihan. Kolom: Kelas, Tahun Ajaran, Kode Guru, Nama Wali Kelas,
   No. Telepon, Username dan Password. Password hanya sandi contoh frontend.
4. **Akhiri Terpilih**: menampilkan konfirmasi kelas yang sudah memiliki wali.
   Batal mempertahankan data; konfirmasi hanya melepas penugasan tahun ini.

Checkbox di header memilih/melepas semua baris pada halaman saat ini. Pilihan
baris tetap ada saat berpindah halaman atau filter, dan dibersihkan setelah
simpan massal/impor. Ekspor mengutamakan pilihan tersebut meskipun sebagian
sedang tersembunyi oleh filter. Semua tombol toolbar tetap aktif. Klik Edit/Akhiri
tanpa pilihan membuka modal validasi. Akhiri pada kelas kosong juga menampilkan
validasi karena belum ada penugasan. Tahun harus dipilih; ekspor tanpa target
meminta pengguna mengubah filter atau memilih kelas.

## Menetapkan wali

1. Buka titik tiga pada kolom **Aksi**, lalu pilih **Edit** pada kelas yang akan ditugaskan.
2. Modal selalu berjudul **Edit Wali Kelas**, termasuk jika kelas belum memiliki
   wali. Kelas mengikuti baris yang diklik dan tahun mengikuti pilihan halaman;
   keduanya tampil sebagai teks. Pilih guru, misalnya `VII A`, tahun `2026/2027`, guru
   `Ahmad Fauzi`. Untuk kelas lain, tutup lalu Edit baris kelas tersebut.
3. NIP/NIY dan nomor HP muncul otomatis dari Data Guru, hanya untuk dibaca.
   Perubahan identitas/nomor dilakukan pada menu Data Guru.
   Kelas, tahun, NIP/NIY dan nomor HP tampil sebagai label/nilai teks, tanpa kotak
   input. Kelas/tahun tampil pada subjudul di bawah judul modal. Bagian isi
   dimulai dari Pilih Wali Kelas, lalu kartu guru terpilih berisi avatar/nama,
   pemisah dan NIP/NIY serta nomor HP dua kolom. Kartu muncul setelah guru
   dipilih; nilai yang belum tersedia ditandai — dan mengikuti pilihan guru.
4. Klik **Simpan**. Tabel dan data penugasan pada Data Guru langsung
   mengikuti perubahan. Jabatan Wali Kelas ditambahkan jika belum ada.

Satu kelas hanya memiliki satu wali pada satu tahun, dan satu guru hanya
memegang satu kelas pada tahun yang sama. Guru yang sudah memegang kelas lain
atau akunnya nonaktif dinonaktifkan pada pilihan. Guru tersebut tetap dapat
memegang kelas pada tahun lain jika akunnya aktif.

Pada kelas terisi, tombol Edit membuka penugasan saat ini untuk mengganti wali.
Akun yang menjadi nonaktif setelah ditugaskan tetap
terlihat dengan penanda nonaktif; data lama tidak hilang.

## Akun contoh dan menu aksi

Password tersamarkan di awal. Ikon mata melihat/menyembunyikan sandi contoh;
ikon reset di sampingnya membuka konfirmasi Reset Sandi Contoh. Hasil reset
memakai nilai contoh yang sama dengan Data Guru dan terhubung antarhalaman.
Tidak ada reset password akun nyata.

Kolom **Aksi** menampilkan dropdown titik tiga berisi **Edit** dan **Akhiri**,
dengan desain yang sama seperti Data Guru. Detail dan perubahan
biodata dilakukan melalui Data Guru. Ikon **gembok** setelah reset sandi
di kolom Password membuka **Nonaktifkan Akun**, sama seperti Data Guru. Isi
tanggal dan alasan lalu konfirmasikan; Batal tidak mengubah data. Perubahan
memakai ID guru yang sama, sehingga akun di Data Guru ikut Nonaktif dan muncul
di Guru Nonaktif. Kepegawaian serta penugasan tidak berubah. Username/Password
digabung menjadi satu sel dengan badge **Akun Nonaktif**; ikon akun disembunyikan
di kedua tabel. Aktivasi kembali melalui Data
Guru atau Guru Nonaktif, tanpa membuat akun atau penugasan baru.

## Mengedit dan mengakhiri penugasan

- **Edit** membuka form wali kelas. Pada kelas terisi, kelas/tahun tetap dan
  guru dapat diganti. Pada kelas kosong, form penugasan baru dibuka.
- **Akhiri** membuka konfirmasi nama guru, kelas dan tahun. **Batal** menutup
  tanpa menghapus; **Akhiri Penugasan** mengosongkan wali pada tahun terpilih.
  Jika kelas belum mempunyai wali, muncul modal validasi.
- Tahun ajaran harus dipilih sebelum menjalankan kedua tombol.

Mengganti wali menutup periode hubungan sebelumnya hanya pada kelas/tahun itu.
Mengakhiri penugasan tidak menghapus identitas guru, kelas atau penugasan tahun
lain. Jabatan yang ditambahkan otomatis dilepas setelah guru tidak memiliki
penugasan pada tahun mana pun; jabatan Wali Kelas yang diberikan manual tetap ada.

Master Kelas tetap memeriksa relasi yang masih tersimpan. Periode Akademik
mempertahankan tahun yang dirujuk catatan periode, termasuk setelah penugasan
terakhir diakhiri. Tahun aktif tetap tidak dapat dihapus.

## Pesan dan batas penyimpanan

Ikon **i** di judul menyimpan penjelasan tambahan. Pesan sukses menjadi toast;
validasi/error memakai modal. Form tetap menyimpan draft setelah pesan validasi
ditutup. Batal pada form tidak menerapkan perubahan.

Data guru, master dan penugasan memakai provider yang sama. Navigasi internal
mempertahankan hasil simpan; reload, logout atau menutup tab mereset seluruh
data contoh. Belum ada backend Go/MySQL, autentikasi atau izin nyata. Tidak ada
jumlah siswa fiktif atau pemindahan siswa di halaman ini. Impor/ekspor Excel
berjalan lokal pada browser.

Lihat [Data Guru](07-data-guru.md), [Master Kelas](08-master-kelas.md) dan
[Periode Akademik](09-master-tahun-ajaran.md).

Filter Kelas/Bagian memakai komponen bersama: Bagian aktif setelah Kelas
dipilih, opsinya mengikuti kelas tersebut dan direset saat Kelas berubah.
Perubahan berlaku pula di ponsel melalui panel filter yang sama.
