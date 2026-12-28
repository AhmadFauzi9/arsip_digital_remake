---
title: 07. Data Guru
sidebar_position: 7
---

## Membuka Daftar Guru

Buka **MASTER DATA → Data Guru → Daftar Guru** pada sidebar, atau cari `Data Guru`
di navbar. Judul halaman kini **Daftar Guru**. Halaman berada di `/guru/data` dan dapat dibuka langsung pada
http://127.0.0.1:3100/guru/data. Sidebar menandai submenu yang aktif.

Halaman mengikuti susunan Data Guru SI-MATSAMA: tombol Tambah Guru, kontrol
tabel, kolom biodata/akun, menu aksi per baris dan pagination. Saat ini
tersedia **12 guru contoh**, bukan data guru dari aplikasi sumber.

Header tabel memakai hijau yang lebih tegas daripada sorotan baris terpilih,
dengan teks hijau tua. Baris terpilih hijau lebih terang dan memiliki pemisah
tipis. Seluruh warna mengikuti tema tabel bersama seperti Wali Kelas,
Master Jabatan, master serta tabel modal.

## Mencari dan memilih guru

1. Ketik kode guru, nama, NIP/NIY, nomor HP atau username pada pencarian.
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

1. Tekan **Tambah Guru**. Isi Kode Guru dan Nama Lengkap (wajib), NIP/NIY,
   nomor telepon/WhatsApp, tempat/tanggal lahir dan jenis kelamin.
2. Contoh: kode guru `35`, nama `Guru Uji`, NIP/NIY `NIY-UJI-001`
   dan telepon `081234567890`.
3. NIP/NIY yang terisi harus berbeda dari guru lain. Tanggal lahir tidak boleh
   melewati hari ini di Jakarta, dan nomor telepon
   mengikuti aturan identitas bersama dengan menu Biodata.
   Email tidak ditampilkan pada Tambah, Edit Guru, maupun Edit Guru Terpilih.
   Nilai email yang sudah ada tetap tersimpan. Template/ekspor sekarang menyertakan Kode Guru.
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

## Status Kepegawaian

Kolom **Kepegawaian** terpisah dari **Status Akun**. Nilainya **Aktif**,
**Berhenti**, atau **Pensiun**. Status awal guru baru/impor serta fixture lama
adalah Aktif; ini default pratinjau, bukan hasil verifikasi kepegawaian nyata.
Agus Setiawan yang akunnya nonaktif tetap berkepegawaian Aktif pada data awal,
untuk memperlihatkan bahwa kedua status berbeda. Gunakan filter Kepegawaian
untuk membatasi daftar. Filter juga berlaku pada ekspor hasil pencarian.

1. Buka titik tiga guru → **Kepegawaian**.
2. Pilih status baru, tanggal perubahan dan catatan maksimal 1.000 karakter.
   Tanggal tidak boleh di masa depan, sebelum tanggal lahir, atau sebelum
   perubahan kepegawaian terakhir. Status sama tidak membuat catatan baru.
3. Tekan **Lanjutkan**. Konfirmasi menunjukkan perubahan, status akun yang
   tetap, dan jumlah hubungan penugasan yang masih tercatat lintas tahun.
4. Periksa lalu tekan **Simpan Status**. **Batal** pada konfirmasi kembali
   ke draft; menutup form tidak menyimpan. Validasi tampil di modal dan draft
   tetap ada. Checkbox Data Guru dibersihkan setelah perubahan berhasil.
5. Buka kembali Kepegawaian → **Riwayat kepegawaian** untuk melihat perubahan
   sebelum/sesudah, tanggal, catatan dan pelaku. Detail Guru juga menampilkan
   status serta tanggal/catatan terakhir. Edit biodata tidak mengubah status ini.

Contoh: ubah Ahmad Fauzi menjadi Pensiun. Akunnya tetap Aktif dan seluruh
penugasan lama tetap tercatat. Jika ingin menghentikan akses, gunakan ikon
gembok; jika ingin mengakhiri tugas, lakukan melalui Wali Kelas/Master Jabatan.
Ketika kembali Aktif, akun nonaktif tidak otomatis diaktifkan dan periode tugas
yang sudah berakhir tidak dibuka kembali.

Guru Berhenti/Pensiun tidak dapat menerima **tugas baru** melalui Wali Kelas,
Master Jabatan atau Salin ke Tahun Aktif. Hubungan lama yang sama masih dapat
dipertahankan atau diakhiri. Pembatasan ini juga diperiksa pada model simpan,
bukan hanya pilihan form. Mengaktifkan akun saja belum cukup untuk menerima
tugas baru jika status kepegawaiannya masih Berhenti/Pensiun.

Ekspor Data Guru menyertakan Status Kepegawaian, Tanggal Status Kepegawaian
dan Catatan Kepegawaian terakhir. Template/impor tetap untuk biodata dan
penugasan awal; status kepegawaian diatur terpisah melalui aksi di atas.
Riwayat kepegawaian tidak dihapus saat akun dinonaktifkan/diaktifkan atau
biodata diedit. Hapus Guru ditolak jika sudah memiliki riwayat kepegawaian.
Hanya Admin/Superuser dapat mengubahnya. Semua masih memori frontend;
reload/logout mengembalikan fixture. Tidak ada perubahan backend.

## Mengedit biodata beberapa guru sekaligus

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

Status akun berbeda dari status tugas. Mengakhiri semua tugas tidak otomatis
menonaktifkan akun; memblokir akun juga tidak otomatis mengakhiri tugas.
Lihat [perbedaan akun dan penugasan](29-guru-nonaktif.md#perbedaan-akun-dan-penugasan)
untuk contoh guru tanpa tugas, pemblokiran sementara dan guru berhenti.

- Ikon **gembok** di kolom Password, tepat setelah reset sandi, membuka
  **Nonaktifkan Akun**. Isi tanggal dan alasan lalu konfirmasikan. Tombol ini
  memakai alur yang sama dengan status akun/dropdown; tidak mengakhiri tugas.
  Pada akun nonaktif, sel Username/Password digabung dengan badge **Akun Nonaktif**. Aktifkan kembali
  melalui status akun, dropdown, atau menu Guru Nonaktif.

- Pada akun nonaktif, sel Username dan Password digabung dengan badge **Akun Nonaktif**
  di tengah; tombol mata/reset/gembok tidak ditampilkan. Akun juga tersedia pada [Guru Nonaktif](29-guru-nonaktif.md).
  Nonaktifkan meminta tanggal dan alasan. Aktifkan Kembali mempertahankan
  identitas/username dan mereset sandi contoh menjadi `contoh-reset123`.
- Ikon mata memperlihatkan/menyembunyikan **sandi contoh** pada baris tersebut.
- Klik status Aktif/Nonaktif atau aksi status di menu ⋮. Konfirmasi mengubah
  status akun contoh dan mencatat alasan/tanggal; penugasan tidak diakhiri.
  Ini belum pencabutan sesi atau akses login nyata.
- Ikon **reset (panah melingkar)** di samping ikon mata pada kolom Password
  meminta konfirmasi dan mengubah nilai contoh
  menjadi `contoh-reset123`. Password siapa pun di server tidak berubah.
- **⋮ → Hapus** atau tombol hapus guru terpilih meminta konfirmasi.
  Batal mempertahankan data, sedangkan Hapus Guru menghapus baris contoh.
  Penghapusan ditolak untuk guru nonaktif, memiliki kejadian status atau
  penugasan wali, untuk menghindari hilangnya identitas/riwayat terkait.

## Impor Excel

1. Tekan ikon **Impor Excel** untuk membuka modal, lalu **Unduh Template**.
2. Isi lembar pertama, **Data Guru**, dengan judul kolom yang sudah tersedia.
   Lembar **Petunjuk** berisi langkah/contoh; **Referensi** memuat kelas, tahun
   dan jabatan yang tersedia saat template diunduh. Jangan mengubah judul kolom.
3. Isi Kode Guru dan Nama Lengkap (wajib), NIP/NIY, email, nomor telepon, tempat lahir,
   tanggal lahir `YYYY-MM-DD` dan jenis kelamin `L`/`P`.
   Kolom Jabatan pada lembar biodata file lama diabaikan. Ekspor tetap biodata/akun.
4. Jika ingin mengisi penugasan awal, beri **Kode Guru** unik pada setiap guru,
   misalnya `35`. Kode tersimpan pada guru, sekaligus penghubung antarlembar, bukan username/NIP.
   Isi lembar **Penugasan Awal** dengan Kode Guru, Tahun Ajaran, Jenis Penugasan
   (`Wali Kelas` atau `Master Jabatan`) dan Tujuan (kelas atau nama jabatan).
   Boleh memakai kode yang sama untuk beberapa koordinator atau tahun.
   Kosongkan lembar ini jika hanya ingin menambah biodata. Kode Guru tetap
   wajib pada lembar Data Guru; perbarui file lama dari template baru.
5. Periksa nama dan hasil validasi setiap baris pada modal. NIP/NIY yang sudah
   digunakan atau berulang dalam file akan ditandai. Impor menambah guru baru,
   tidak memperbarui atau menimpa guru yang sudah ada.
6. **Impor N Guru** aktif setelah seluruh biodata dan penugasan valid. Semua
   baris diterapkan sekaligus, dengan akun dan sandi contoh otomatis.
   **Batal** menutup tanpa mengubah daftar.

Contoh isi Penugasan Awal:

| Kode Guru | Tahun Ajaran | Jenis Penugasan | Tujuan |
| --- | --- | --- | --- |
| 35 | 2026/2027 | Wali Kelas | VII A |
| 35 | 2026/2027 | Jabatan | Koord. PIP |
| 36 | 2026/2027 | Jabatan | Koord. PIP |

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
Jabatan Wali Kelas mengikuti penugasan. Guru yang dirujuk catatan wali/jabatan
tidak dapat dihapus, termasuk jika tugasnya sudah berakhir. Seluruh perubahan
masih sementara di memori frontend.

Daftar kelas/tahun mengikuti [Master Kelas](08-master-kelas.md) dan
[Periode Akademik](09-master-tahun-ajaran.md), tetap berupa data contoh lokal.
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

## Penugasan mengajar

Detail Guru kini juga menampilkan tugas mapel tahun aktif beserta semester. Ubah pasangan kelas–mapel melalui [Guru Mapel](30-guru-mapel.md), tanpa membuat akun guru baru.

## Kode Guru mengikuti RADISTER

Kode Guru adalah kode kurikulum manual berupa **1–16 digit angka**, bukan ID
internal, NIP/NIY atau username. Contoh 35 atau 0035; kode disimpan sebagai teks
agar nol awal tetap ada. Kode 35 dan 0035 berbeda, tidak diubah menjadi nomor urut.
Data contoh diberi kode 1–12 untuk guru yang sudah ada, tanpa membuat akun baru.

- Tambah/impor guru baru wajib mengisi kode, termasuk guru tanpa penugasan.
- Kode harus unik pada seluruh guru, termasuk akun nonaktif/pegawai pensiun.
  Jika sudah terpakai, gunakan Edit pada guru yang benar, bukan menambah akun kedua.
- Edit dan Edit Terpilih dapat memperbarui kode. Seperti editor RADISTER, kode
  pada record yang sudah ada boleh dikosongkan; tampil sebagai tanda — sampai
  diperbaiki melalui Daftar Guru. Guru tanpa kode tidak dapat dirujuk template
  penugasan baru berbasis kode; file lama berbasis username tetap dapat dibaca.
- Edit Terpilih memvalidasi kondisi akhir seluruh batch. Pertukaran kode dua
  guru boleh jika hasil akhir unik; duplikasi menolak seluruh batch.
- Ganti kode tidak mengganti ID, username/sandi, status akun, penugasan, nilai
  atau riwayat. Kode mengidentifikasi guru yang sudah terdaftar pada impor
  penugasan; nama/username yang berbeda tidak digabung otomatis.

Kode tampil pada Daftar Guru, Guru Nonaktif, Wali Kelas, Guru Mapel, Riwayat
Penugasan, detail dan pemantauan Setor Nilai. Pencarian mendukung kode.
Editor kode berada di Daftar Guru karena merupakan biodata bersama, sedangkan
perubahan tugas berikutnya tetap pada menu penugasan masing-masing.

**Excel Data Guru:** Kode Guru kini kolom tersimpan yang wajib ada, sekaligus
penghubung Penugasan Awal. Gunakan nilai yang sama pada kedua lembar. Contoh:
Data Guru berisi 35 / Guru Uji; Penugasan Awal berisi 35 / 2027/2028 / Wali Kelas /
VII A. Jangan gunakan kode file sementara G001. File lama tanpa Kode Guru atau
berkode huruf perlu diperbarui dari template baru. Impor Data Guru menambah
record baru, bukan mengedit/menimpa guru yang kodenya sudah terdaftar.

Template penugasan Wali Kelas/Jabatan/Guru Mapel sekarang memakai Kode Guru;
file penugasan lama berbasis Username tetap diterima. Bila dua identitas tersedia,
keduanya harus menunjuk guru yang sama; kode salah tidak dialihkan ke username.
Guru Mapel juga memeriksa Nama Guru sesuai kode. Impor tugas tidak membuat guru
atau akun baru. Data dan kode masih memori dashboard, direset pada reload/logout.
