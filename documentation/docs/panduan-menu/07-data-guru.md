---
title: 07. Data Guru
sidebar_position: 7
---

## Membuka Data Guru

Buka **MASTER DATA → Data Guru → Data Guru** pada sidebar, atau cari `Data Guru`
di navbar. Halaman berada di `/guru/data` dan dapat dibuka langsung pada
http://127.0.0.1:3100/guru/data. Sidebar menandai submenu yang aktif.

Halaman mengikuti susunan Data Guru SI-MATSAMA: tombol Tambah Guru, kontrol
tabel, kolom biodata/akun, menu aksi per baris dan pagination. Saat ini
tersedia **12 guru contoh**, bukan data guru dari aplikasi sumber.

Header tabel memakai hijau yang lebih tegas daripada sorotan baris terpilih,
dengan teks hijau tua. Baris terpilih hijau lebih terang dan memiliki pemisah
tipis. Seluruh warna mengikuti tema tabel bersama seperti Wali Kelas,
Master Jabatan, master serta tabel modal.

## Mencari dan memilih guru

1. Ketik nama, NIP/NIY, nomor HP atau username pada pencarian.
   Contoh: `Ahmad` menampilkan guru yang namanya memuat Ahmad.
2. Gunakan **Urutkan** untuk nama A–Z, Z–A, atau NIP/NIY.
3. Pilih 5, 10, 25, 50 atau Semua baris melalui pilihan di atas atau bawah tabel.
   Kedua pilihan identik dan tersinkron; menggantinya kembali ke halaman satu.
   Tombol nomor/sebelumnya/berikutnya
   berpindah halaman. Keterangan jumlah mengikuti hasil pencarian.
4. Centang guru yang dipilih. Checkbox paling atas memilih semua guru pada
   halaman saat ini, bukan seluruh hasil pada halaman lain.
5. **Edit Terpilih** menerima satu atau beberapa guru, termasuk pilihan
   pada halaman berbeda. Hapus di toolbar masih menerima tepat satu guru.
   Pilihan dibersihkan saat pencarian, pengurutan atau ukuran halaman berubah.

**Tambah Guru** berada di kanan header halaman; pada ponsel berupa ikon plus.
Toolbar tabel berurutan Edit Terpilih, Impor Excel, Ekspor Excel, lalu Hapus
Terpilih. Label aksi tidak mengulang nama menu. Pada ruang sempit, buka aksi
melalui kebab dan pilihan filter melalui ikon filter; pencarian berada di
antara kedua tombol pada ponsel.

Toolbar hanya menampilkan ikon, tanpa teks jumlah `N dipilih`. Pilihan tetap
ditandai lewat checkbox dan warna baris, serta digunakan oleh edit/hapus/ekspor.
Arahkan pointer atau fokuskan tombol dengan Tab untuk melihat tooltip keterangannya.

## Menambah dan mengedit

1. Tekan **Tambah Guru**. Isi Nama Lengkap (wajib), NIP/NIY,
   nomor telepon/WhatsApp, tempat/tanggal lahir dan jenis kelamin.
2. Contoh: nama `Guru Uji`, NIP/NIY `NIY-UJI-001`
   dan telepon `081234567890`.
3. NIP/NIY yang terisi harus berbeda dari guru lain. Tanggal lahir tidak boleh
   melewati hari ini di Jakarta, dan nomor telepon
   mengikuti aturan identitas bersama dengan menu Biodata.
   Email tidak ditampilkan pada Tambah, Edit Guru, maupun Edit Guru Terpilih.
   Nilai email yang sudah ada tetap tersimpan; format impor/ekspor belum berubah.
4. Jika sudah diketahui, buka **Penugasan Awal — Opsional**. Pilih tahun,
   kelas wali dan satu/beberapa jabatan/koordinator. Boleh dikosongkan.
   Kelas yang sudah terisi tidak dapat dipilih; mengganti tahun mereset kelas.
   Pilihan jabatan mengikuti katalog Master Jabatan. Jika belum ada, tambahkan
   jabatan di menu Master Jabatan terlebih dahulu, termasuk jabatan nonkoordinator.
5. Tekan **Simpan**. Biodata dan seluruh penugasan diperiksa sebelum diterapkan
   bersama. Jika gagal, tidak ada guru/penugasan tersimpan dan draft tetap ada.
   Guru ditambahkan ke akhir daftar contoh dan halaman
   otomatis membuka bagian yang memuat guru baru. Username contoh `guruNN`
   dan sandi contoh `contoh123` disiapkan untuk melihat rancangan alurnya.
6. Untuk mengedit, buka **⋮ → Edit**, atau pilih satu guru lalu tekan
   ikon Edit. Form ini hanya biodata; tidak memuat editor penugasan awal.
   Username/status tidak diubah oleh form biodata.
7. Tekan **Batal**, tombol tutup atau Escape untuk menutup tanpa menyimpan.

Klik nama guru atau **⋮ → Detail** untuk membaca seluruh biodata.
Tombol **Edit Guru** pada detail membuka form yang sama.

Detail hanya menampilkan **Penugasan Tahun Aktif**: Wali Kelas dan
Jabatan dibaca dari data terkini, termasuk setelah diubah di menu
lain. Tidak ada pilihan tahun atau tombol Kelola di modal ini. Untuk lintas
tahun, buka [Riwayat Penugasan](13-riwayat-penugasan.md) pada kelompok Data Guru.
Tahun ditempatkan di samping judul. Ikon **i** di dekatnya menjelaskan bahwa
pengaturan penugasan dilakukan di menu Wali Kelas dan Master Jabatan.
Tabel Data Guru tetap tanpa kolom penugasan. Jabatan/koordinator bukan hak akses
akun; izin fitur tetap melalui Hak Akses Pengguna.

## Mengedit beberapa guru sekaligus

1. Centang beberapa guru, atau checkbox kepala tabel untuk memilih satu halaman.
2. Klik **Edit Terpilih**. Pilihan satu guru membuka form Edit Guru biasa;
   pilihan lebih dari satu membuka **Edit Terpilih**.
3. Modal lebar menampilkan tabel input seperti Edit Terpilih Arsip Ijazah
   SI-MATSAMA. Setiap guru memiliki satu baris. Ubah biodata langsung pada sel;
   geser tabel ke kanan untuk kolom berikutnya. Header tetap terlihat saat daftar
   digulir. Username, sandi dan status akun tetap terpisah dari biodata.
4. Klik **Simpan Semua** untuk menerapkan seluruh perubahan. Semua guru diperiksa
   lebih dahulu, termasuk keunikan NIP terhadap sesama pilihan dan guru lainnya.
   Jika bermasalah, tidak ada perubahan tersimpan; modal validasi menyebut guru
   yang perlu diperbaiki dan barisnya ditandai serta digulir ke dalam tampilan.
5. Batal/Escape menutup tanpa menyimpan seluruh draft. Setelah berhasil, checkbox
   dibersihkan. Data tetap hanya tersimpan sementara di memori frontend.

## Mencoba alur akun dan hapus

- Pada akun nonaktif, kolom Username dan Password di tabel dikosongkan, termasuk
  tombol mata/reset. Mengaktifkan akun kembali menampilkan akun contoh yang sama;
  data username/sandi tidak dihapus dari penyimpanan sementara.
- Ikon mata memperlihatkan/menyembunyikan **sandi contoh** pada baris tersebut.
- Klik status Aktif/Nonaktif atau aksi status di menu ⋮. Konfirmasi hanya
  mengubah status contoh dalam daftar, bukan hak akses login nyata.
- Ikon **reset (panah melingkar)** di samping ikon mata pada kolom Password
  meminta konfirmasi dan mengubah nilai contoh
  menjadi `contoh-reset123`. Password siapa pun di server tidak berubah.
- **⋮ → Hapus** atau tombol hapus guru terpilih meminta konfirmasi.
  Batal mempertahankan data, sedangkan Hapus Guru menghapus baris contoh.

## Impor Excel

1. Tekan ikon **Impor Excel** untuk membuka modal, lalu **Unduh Template**.
2. Isi lembar pertama, **Data Guru**, dengan judul kolom yang sudah tersedia.
   Lembar **Petunjuk** berisi langkah/contoh; **Referensi** memuat kelas, tahun
   dan jabatan yang tersedia saat template diunduh. Jangan mengubah judul kolom.
3. Isi Nama Lengkap (wajib), NIP/NIY, email, nomor telepon, tempat lahir,
   tanggal lahir `YYYY-MM-DD` dan jenis kelamin `L`/`P`.
   Kolom Jabatan pada lembar biodata file lama diabaikan. Ekspor tetap biodata/akun.
4. Jika ingin mengisi penugasan awal, beri **Kode Guru** unik pada setiap guru,
   misalnya `G001`. Ini penghubung antarlembar dalam file, bukan username/NIP.
   Isi lembar **Penugasan Awal** dengan Kode Guru, Tahun Ajaran, Jenis Penugasan
   (`Wali Kelas` atau `Master Jabatan`) dan Tujuan (kelas atau nama jabatan).
   Boleh memakai kode yang sama untuk beberapa koordinator atau tahun.
   Kosongkan lembar ini jika hanya ingin menambah biodata. File lama tanpa
   Kode Guru/lembar penugasan tetap diterima untuk biodata saja.
5. Periksa nama dan hasil validasi setiap baris pada modal. NIP/NIY yang sudah
   digunakan atau berulang dalam file akan ditandai. Impor menambah guru baru,
   tidak memperbarui atau menimpa guru yang sudah ada.
6. **Impor N Guru** aktif setelah seluruh biodata dan penugasan valid. Semua
   baris diterapkan sekaligus, dengan akun dan sandi contoh otomatis.
   **Batal** menutup tanpa mengubah daftar.

Contoh isi Penugasan Awal:

| Kode Guru | Tahun Ajaran | Jenis Penugasan | Tujuan |
| --- | --- | --- | --- |
| G001 | 2026/2027 | Wali Kelas | VII A |
| G001 | 2026/2027 | Jabatan | Koord. PIP |
| G002 | 2026/2027 | Jabatan | Koord. PIP |

Satu guru hanya satu kelas per tahun; kelas terisi tidak ditimpa. Satu
jabatan boleh beberapa guru dan satu guru boleh beberapa jabatan. Penugasan
yang sama berulang ditolak. Guru tanpa NIP bisa dirujuk memakai Kode Guru.
Kode yang tidak ditemukan/berulang atau tujuan/tahun tidak tersedia harus
diperbaiki. Batas `.xlsx` **2 MB, 100 guru, 500 penugasan**, maksimal 16 kolom
per lembar data. Rumus pada kolom yang dibaca tidak diterima.

## Ekspor Excel

1. Tekan ikon **Ekspor Excel**. Pilih hasil pencarian, guru terpilih, atau semua guru.
   Jika sebelumnya ada baris dipilih, cakupan awal adalah guru terpilih.
2. Isi nama berkas. Modal menampilkan jumlah dan pratinjau lima guru pertama.
3. Pilihan **Sertakan sandi contoh** awalnya tidak dicentang.
4. Tekan **Unduh Excel** untuk membuat `.xlsx` di browser. Nama berkas dirapikan
   otomatis, dan nomor telepon/NIP ditulis sebagai teks agar nol awal tetap ada.

## Penugasan Wali Kelas

Penugasan awal boleh diisi saat Tambah Guru/impor. Perubahan setelahnya
dikelola melalui halaman [Wali Kelas](11-wali-kelas.md) dan
[Master Jabatan](12-koordinator.md).
Tombol penugasan pada toolbar Data Guru sudah dihapus. Gunakan menu Wali Kelas
untuk menambah, mengganti atau menghapus penugasan berdasarkan kelas/tahun.

Detail guru tetap menampilkan penugasan yang tersimpan dari state bersama.
Jabatan Wali Kelas mengikuti penugasan; menghapus guru juga membersihkan
penugasan contohnya. Seluruh perubahan masih sementara di memori frontend.

Daftar kelas/tahun mengikuti [Master Kelas](08-master-kelas.md) dan
[Master Tahun Ajaran](09-master-tahun-ajaran.md), tetap berupa data contoh lokal.
Halaman Wali Kelas memakai penugasan yang sama.
[Master Jabatan](12-koordinator.md) memakai data struktur organisasi dari Excel.
Semua modal Data Guru memiliki garis header dan footer penuh sampai sisi
kiri/kanan; tombol footer tetap terlihat saat isi panjang digulir. Pesan sukses
dan informasi singkat muncul sebagai toast beranimasi. Validasi seperti wajib
isi, NIP ganda atau pemilihan guru yang belum sesuai muncul pada modal
**Periksa data**. Kegagalan proses membuka modal **Terjadi kesalahan**.
Form yang sedang dibuka tetap menyimpan draft di belakang pesan, sehingga
dapat diperbaiki setelah modal pesan ditutup.

## Batas penyimpanan

Perubahan tersimpan dalam memori selama layout dashboard masih terpasang.
Berpindah ke dashboard atau menu akun lalu kembali tetap mempertahankan data.
Reload, logout dan menutup tab mengembalikan 12 guru contoh. Tidak ada API,
MySQL, autentikasi, pembuatan akun nyata, atau penyimpanan browser.
Pembacaan/penulisan Excel berlangsung lokal di browser. File ekspor/template
yang diunduh tetap berada di perangkat meskipun data pratinjau direset.

Guru contoh belum dipetakan ke pengguna yang sedang masuk. Mengedit guru
tidak mengubah profil/biodata Admin pada navbar; hubungan akun guru yang nyata
akan ditentukan saat backend dibuat.
