---
title: 31. Mata Pelajaran
sidebar_position: 31
---

## Membuka halaman dan acuan

Buka **Pengaturan → Mata Pelajaran** atau cari menu pada navbar.
Alamat **/settings/master/mapel**, khusus Admin/Superuser dalam pratinjau.
Kolom dan kontrol mengikuti halaman Mata Pelajaran RADISTER, dengan warna,
komponen modal, tooltip, fokus dan radius Arsip Digital. Backend tidak disalin.

## Seluruh data dalam satu daftar

Semua mapel yang belum dihapus tampil sekaligus. Tidak ada pilihan jumlah
baris, pagination, pencarian, filter kelompok/status atau urutan alfabet.
Tabel bergulir di dalam container maksimal 560px dengan header tetap terlihat.
Ringkasan menampilkan **Daftar Mata Pelajaran (X aktif dari Y mapel)**.

Kolom persis berurutan: **No, Kode, Induk Mapel, Mata Pelajaran, Urutan, Status,
Aksi**. Induk Mapel menampilkan kode induk, atau – bila tanpa induk. No dan
Urutan mengikuti posisi di daftar. Data awal mengikuti **katalog bawaan source RADISTER: 19 mapel, 16 aktif**.
PAI menjadi induk AA/QH/FIK/SKI; MULOK menjadi induk BD/AB/NU. PAI, MULOK dan
BD awalnya nonaktif. Kode, nama, hubungan induk, urutan dan status awal dicocokkan
dengan source. Empat belas ID lama remake dipertahankan agar relasi guru tidak
terputus; lima ID ditambahkan untuk induk/submapel yang sebelumnya belum ada.
Ini katalog bawaan, bukan hasil membaca katalog yang tersimpan di database
RADISTER pengguna.

| Kontrol | Hasil |
| --- | --- |
| Tambah Mata Pelajaran | Membuka form baru; tombol di header mengikuti tema aplikasi |
| Checkbox Status | Mengaktifkan/menonaktifkan mapel; teks Aktif/Nonaktif mengikuti nilai checkbox |
| Pindah ke atas | Menukar posisi dengan baris sebelumnya; tidak tersedia pada baris pertama |
| Pindah ke bawah | Menukar posisi dengan baris berikutnya; tidak tersedia pada baris terakhir |
| Edit mata pelajaran | Mengubah kode, induk dan nama mapel |
| Hapus mata pelajaran | Konfirmasi untuk menghapus dari daftar, identitas lama tetap disimpan |

Empat tombol di kolom Aksi tampil langsung: **atas → bawah → edit → hapus**,
bukan dropdown. Ini pengecualian atas permintaan pengguna agar sama dengan
RADISTER. Tidak ada tombol Aktifkan/Nonaktifkan terpisah, toolbar massal,
impor/ekspor master, atau tombol pemulihan mapel.

## Tambah dan edit

1. Tekan **Tambah Mata Pelajaran**. Isi **Kode** dan **Mata Pelajaran**.
2. Pilih **Induk Mapel**, atau biarkan **Tanpa induk**. Pilihan induk hanya mapel
   utama yang tidak memiliki induk. Mapel tidak bisa menjadi induk dirinya sendiri.
3. Saat tambah, tentukan checkbox **Aktifkan di Leger**, lalu **Simpan**.
4. Saat Edit, isian hanya kode, induk dan nama. Status diubah melalui checkbox
   tabel. Mapel yang masih mempunyai anak tidak dapat diganti induknya.
5. **Batal** membuang draft. Validasi gagal mempertahankan draft dan membuka modal.

Kode wajib, maksimal 32 karakter dan unik tanpa membedakan kapital; disimpan
kapital. Nama wajib maksimal 160 karakter. Nama yang sama dengan kode berbeda
diperbolehkan mengikuti pemeriksaan form RADISTER. Identitas internal tetap
sama ketika kode atau nama diubah.

## Induk, submapel dan urutan

Aktifkan induk untuk memakai satu mapel gabungan: semua anaknya menjadi nonaktif.
Aktifkan submapel untuk pilihan terpisah: induknya menjadi nonaktif, tetapi
submapel saudara dapat tetap aktif. Contoh: PAI dan empat anak agamanya sudah tersedia. Mengaktifkan PAI
menonaktifkan AA/QH/FIK/SKI; mengaktifkan Akidah Akhlak akan menonaktifkan PAI. Leger sendiri belum tersedia di remake.

Gunakan panah atas/bawah untuk menentukan urutan. Urutan juga dibaca pada pilihan
mapel Guru Mapel dan template Referensi. Tidak ada pengurutan otomatis alfabet
yang menimpa hasil pemindahan.

## Hapus dan hubungan penugasan

Hapus selalu meminta konfirmasi. Mapel disembunyikan dari master dan pilihan
baru; record ber-ID sama tetap berada pada store frontend dengan status removed.
Karena itu tugas/detail/riwayat lama tetap bisa dibaca, termasuk jika mapel sudah
pernah digunakan. Ini menggantikan penolakan hapus berdasarkan history pada versi
awal remake. Jika induk dihapus, semua anak menjadi mapel tanpa induk.
Tidak ada tombol pemulihan mapel pada halaman ini, seperti RADISTER.

Nonaktif berbeda dari hapus: mapel nonaktif tetap tampil dalam daftar. Mapel
nonaktif/dihapus tidak menerima tugas baru atau impor tambahan, tetapi hubungan
lama dapat dipertahankan/dilepas. Penghapusan atau perubahan status tidak
mengubah akun guru atau mengakhiri tugas secara otomatis.

Nama master terkini tampil pada tugas operasional/Detail Guru/ekspor. Label
periode di Riwayat Penugasan tetap snapshot awal. Template Excel penugasan hanya
memuat mapel aktif. Impor/ekspor penugasan tetap melalui [Guru Mapel](30-guru-mapel.md).

## Penyimpanan, rencana dan verifikasi

Data hanya memori dashboard: navigasi internal mempertahankan perubahan;
reload/logout/pergantian ID akun portal mengembalikan contoh. Status aktif
memakai aturan sumber untuk rancangan Leger, belum mengubah kolom Leger nyata.
Backend Go/MySQL, transaksi, revisi katalog dan tombol pemulihan proses jaringan
RADISTER belum diimplementasikan; kontrol pemulihan bersyarat itu tidak dibuat
sebagai tombol simulasi tambahan. Akses frontend bukan keamanan server.

Lihat [catatan teknis](../frontend/25-modul-subjects.md) dan
[riwayat perubahan](../catatan/01-riwayat-perubahan.md) untuk pemeriksaan aktual.
