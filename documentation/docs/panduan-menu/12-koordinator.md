---
title: 12. Master Jabatan
sidebar_position: 12
---

## Riwayat tugas yang diakhiri

Aksi pelepasan kini bernama **Akhiri** / **Akhiri Terpilih**. Mengganti atau
melepas guru menutup periode tugas lama; nama jabatan lama dipertahankan pada
riwayat ketika katalog diganti nama. Riwayat Penugasan menampilkan seluruh
periode termasuk yang berakhir. Penugasan kembali membuka periode baru;
simpan tanpa perubahan tidak menggandakan catatan. Data tetap memori frontend.
Penugasan baru memerlukan akun aktif dan kepegawaian Aktif. Guru Berhenti/
Pensiun tidak dapat ditambahkan pada tugas baru, tetapi hubungan yang sudah
ada tetap dapat dipertahankan atau diakhiri.

## Alur halaman

Menu **Master Jabatan** menggantikan nama Koordinator dan mencakup jabatan umum
serta koordinator. Nama jabatan sumber seperti Koord. PIP tetap dipertahankan.
Alamat lama `/guru/koordinator` otomatis mengarah ke `/guru/master-jabatan`.

Buka **Master Data → Penugasan Guru → Master Jabatan** atau cari Master Jabatan di navbar.
Halaman `/guru/master-jabatan` menampilkan daftar jabatan lebih dahulu, seperti
daftar kelas pada Wali Kelas. Setiap jabatan tetap tampil meskipun belum diisi.

Kolom tabel: checkbox, No, Jabatan, Guru yang Ditugaskan dan Aksi.
Tahun aktif awal belum berisi penugasan; contoh tahun lama tersedia pada filter
tahun dan Riwayat Penugasan. Satu jabatan dapat diisi
beberapa guru pada tahun yang sama, sesuai pilihan pengguna. Satu guru juga
dapat memegang beberapa jabatan.
Penugasan awal juga boleh diisi saat Tambah/Impor Guru. Hubungannya sama dengan
halaman ini; perubahan berikutnya tetap melalui Master Jabatan. Detail Guru membaca
jabatan dan nama terkini per tahun. Katalog boleh ditambah jabatan nonkoordinator
melalui Tambah Jabatan bila diperlukan.

Kolom guru menampilkan satu nama dan badge **+N guru** jika ada guru lainnya.
Nama panjang dipotong dengan elipsis agar baris tetap ringkas. Klik badge untuk
membuka seluruh nama dan NIP/NIY pada modal; **Atur Penugasan** di modal membuka
form centang guru. Jumlah guru tidak memperlebar kolom atau menumpuk baris tabel.

## Sumber daftar jabatan

Daftar awal diambil dari `STRUKTUR_ORGANISASI_MTSA_2026-2027.xlsx`, lembar
**Data Guru Jabatan & Koordinator**, A6:E55. Jabatan gabungan dipisahkan pada
tanda **|**, hanya bagian yang memuat Koord./Koordinator diambil, lalu nama
jabatan yang sama digabung. Hasilnya **30 jabatan unik**. Tanda garis miring
pada nama jabatan tetap menjadi bagian nama sesuai sumber.

Nama yang tercantum pada Excel disimpan sebagai referensi sumber, tetapi tidak
otomatis ditugaskan. Nama/identitas guru yang dipilih selalu berasal dari
**Data Guru**, menggunakan ID guru. Tidak ada pencocokan nama perkiraan.
JP WKM dan Sumber tidak lagi menjadi isian penugasan ini.

## Menambah jabatan

Klik **Tambah Jabatan** di kanan header halaman (ikon plus pada ponsel).
Isi Nama Jabatan, misalnya
**Koordinator BP/BK 2**, lalu **Simpan**. Form ini hanya menambah jabatan baru,
dengan kondisi **Belum ditugaskan**. Jabatan berlaku lintas tahun dan tidak
memerlukan pilihan tahun saat dibuat.

Nama wajib diisi, maksimal 200 karakter. Nama ganda ditolak tanpa membedakan
huruf besar/kecil atau spasi berulang; awalan Koord. dan Koordinator dianggap
setara. Batal tidak menambah data. Setelah simpan, filter direset dan halaman
berpindah ke posisi jabatan baru agar langsung terlihat.

## Menugaskan guru

1. Pilih Tahun Ajaran pada halaman. Tahun aktif dipilih saat pertama dibuka.
2. Buka titik tiga **Aksi → Edit** pada baris jabatan, atau pilih satu/beberapa jabatan lalu Edit di toolbar.
3. Nama Jabatan dapat diubah pada form ini. Nama wajib diisi, maksimal
   200 karakter dan tidak sama dengan jabatan lain (Koord./Koordinator dianggap
   setara). Perubahan nama berlaku lintas tahun karena jabatan memakai ID tetap.
   Centang satu atau beberapa guru. Gunakan pencarian nama, NIP atau username.
   Pilihan tetap tersimpan saat daftar guru difilter.
4. Klik **Simpan Penugasan**. Nama dan NIP/NIY guru tampil pada baris jabatan.
   Boleh hanya mengganti nama tanpa menambahkan guru pada jabatan kosong.
   Nama dan pilihan guru diperiksa sebelum disimpan bersama; jika gagal,
   keduanya belum diterapkan. Penugasan guru tahun lain tetap terhubung.
   Tahun Ajaran tampil sebagai teks, mengikuti pilihan halaman.
   Batal/Escape menutup form tanpa menerapkan perubahan.

Guru nonaktif tidak dapat menerima penugasan baru. Guru yang dinonaktifkan
setelah ditugaskan tetap terlihat dan dapat dipertahankan atau dilepas dari
jabatan itu. Aktifkan kembali guru melalui Data Guru untuk penugasan baru.

Perubahan nama, NIP dan status di Data Guru langsung tercermin di Master Jabatan.
Jika guru dihapus dari Data Guru, hubungan penugasannya ikut dilepas; daftar
jabatan tetap ada. Penugasan ini tidak mengubah hak akses akun.

## Mengedit beberapa jabatan sekaligus

1. Pilih tahun ajaran dan centang minimal satu jabatan. Pilihan lintas halaman
   tetap disertakan. Tanpa pilihan, Edit menampilkan modal validasi.
2. Satu pilihan membuka form centang guru biasa. Beberapa pilihan membuka
   **Edit Jabatan Terpilih** berupa tabel lebar, satu jabatan per baris.
3. Pilih **Tambah guru...** pada baris untuk menambahkan guru. Ulangi untuk
   beberapa guru. Satu guru boleh ditugaskan pada jabatan berbeda. Guru nonaktif
   dan guru yang sudah dipilih di baris itu tidak dapat ditambahkan lagi.
4. Nama guru terpilih tampil di bawah pilihan. Klik silang **Lepas guru** untuk
   melepas satu guru; kosongkan semuanya untuk menghapus penugasan jabatan pada
   tahun ini. Jabatan kosong boleh tetap kosong. Penugasan lama guru nonaktif
   boleh dipertahankan atau dilepas, tetapi tidak ditambahkan kembali.
5. **Simpan Semua** memeriksa seluruh perubahan lalu menerapkannya sekaligus;
   kesalahan tidak menyimpan sebagian. Batal/Escape membuang seluruh draft.
   Tahun lain dan jabatan di luar pilihan tetap sama. Setelah berhasil, checkbox
   dibersihkan. Data Guru harus tersedia sebelum membuka form penugasan.

Pada layar kecil, geser tabel di dalam modal; footer tetap terlihat. Validasi
tetap modal dan pesan sukses toast. Perubahan hanya memori frontend.

## Mengubah dan mengakhiri penugasan

**Edit** membuka kembali centang guru. Hilangkan centang untuk melepas satu
guru, tambahkan centang untuk guru lain, lalu Simpan. Mengosongkan centang pada
jabatan terisi melepas seluruh guru dari jabatan itu pada tahun terpilih.

**Akhiri** meminta konfirmasi dan melepas seluruh guru pada baris jabatan,
tanpa menghapus jabatan maupun Data Guru. Checkbox beberapa jabatan lalu Akhiri
di toolbar melepas penugasan pada jabatan-jabatan tersebut. Jabatan kosong
tidak dihapus. Jika belum ada penugasan, tampil modal validasi.

Penugasan tahun lain tidak berubah. Tahun yang masih dipakai penugasan tidak
dapat diganti identitasnya atau dihapus dari Periode Akademik.

## Filter dan jumlah tampilan

Cari jabatan, nama, NIP, nomor HP atau username guru. Filter **Sudah Diisi** /
**Belum Diisi**, urutkan jabatan atau nama guru pertama, serta pilih tahun
ajaran. Semua jabatan tetap tersedia untuk masing-masing tahun; guru di tahun
lain tidak disalin otomatis.

Jumlah baris 10/25/50/100/Semua tersedia di atas dan bawah tabel, tersinkron.
Mengganti filter/jumlah baris kembali ke halaman pertama dan melepas checkbox.
Toolbar tetap aktif; syarat yang belum terpenuhi membuka modal validasi.

## Impor dan ekspor

Unduh **Template Excel** dari modal Impor. Kolomnya **Jabatan, Tahun Ajaran,
Kode Guru**. Isi kode yang sudah ada di Daftar Guru dan hapus baris yang tidak
akan diimpor. Untuk beberapa guru pada jabatan sama, ulangi jabatan dengan
kode guru berbeda. Satu guru boleh muncul pada beberapa jabatan berbeda.

Impor menambahkan guru tanpa melepas guru lama. Pasangan jabatan/guru yang
sama ditolak, demikian pula kode guru/jabatan tidak dikenal, guru nonaktif,
tahun berbeda dan rumus. Seluruh baris harus valid sebelum konfirmasi.
Batas file .xlsx 2 MB dan 100 baris data. File organisasi lama yang hanya
berisi nama bukan format impor penugasan berbasis akun; gunakan template ini.

Ekspor mengutamakan jabatan terpilih, atau hasil filter bila tanpa checkbox.
Satu guru per baris Excel; jabatan kosong tetap mendapat satu baris kosong.
Kolomnya No, Jabatan, Kode Guru, Nama Guru, NIP/NIY, Nomor HP, Username dan Tahun Ajaran.
Tidak ada kolom password, JP WKM atau Sumber.

## Batas penyimpanan

Penugasan tahun lama dapat dilanjutkan melalui **Salin ke Tahun Aktif** pada
[Riwayat Penugasan](13-riwayat-penugasan.md#melanjutkan-penugasan-ke-tahun-aktif).
Setiap jabatan bisa dipilih terpisah pada pratinjau. Penugasan guru lain pada
jabatan tujuan tetap tersimpan; pasangan guru/jabatan yang sama tidak digandakan.

State hanya memori frontend. Navigasi internal mempertahankan hasil penugasan;
reload/logout mengembalikan 30 jabatan beserta contoh penugasan 2024/2025 dan
2025/2026. Tahun aktif awal 2026/2027 tetap tanpa penugasan. Contoh memakai
guru dummy dari Data Guru, bukan penugasan asli nama-nama pada Excel. Belum ada
backend, MySQL atau autentikasi nyata. Jabatan yang ditambahkan dan
penugasannya juga hanya tersimpan sementara selama navigasi pada tab ini.

Lihat [Data Guru](07-data-guru.md), [Wali Kelas](11-wali-kelas.md) dan
[Periode Akademik](09-master-tahun-ajaran.md).

Kode guru pada impor/ekspor membaca data guru yang sama. File lama berbasis
Username masih diterima. Bila kode dan username tersedia bersamaan, keduanya
wajib menunjuk guru yang sama; kode salah tidak dialihkan diam-diam.
