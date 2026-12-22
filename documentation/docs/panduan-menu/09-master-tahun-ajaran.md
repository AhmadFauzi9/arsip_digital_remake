---
title: 09. Master Tahun Ajaran
sidebar_position: 9
---

## Membuka tahun ajaran

Buka ikon pengaturan navbar → **Master Tahun Ajaran**, atau cari `master tahun`.
Halaman berada di `/settings/master/tahun`.

Susunan mengikuti SI-MATSAMA: kartu Tahun Pelajaran Aktif di kiri, lalu tabel
di kanan. Tambah Tahun Ajaran berada di kanan header dan membuka modal.
Pada ponsel, kartu aktif berada di atas tabel dan tombol tambah berupa ikon plus.
Data awal 2024/2025 sampai 2027/2028; tahun aktif awal 2026/2027.

## Menambah dan mengedit

1. Klik **Tambah Tahun Ajaran** di header, lalu isi **Tahun Mulai**, misalnya `2028`.
2. Format Tahun Ajaran dihitung otomatis menjadi `2028/2029`.
3. Klik **Simpan**. Tahun mulai harus empat angka antara 2000–2199, tanpa
   duplikat. Tahun baru berstatus **Tidak aktif**.
4. Klik ikon **Edit** pada kolom Aksi. Isian tahun mulai muncul langsung di tabel;
   ubah misalnya menjadi `2029`, lalu klik **Simpan** untuk menjadi `2029/2030`.
5. **Batal** pada baris menutup editor tanpa menerapkan draft. Tombol silang
   mengosongkan input. Draft tambah dan edit terpisah.

Tabel tanpa pencarian, filter status atau pagination. Aksi per baris memakai
tombol ikon langsung Aktifkan, Edit dan Hapus. Daftar panjang digulir di dalam panel.

## Mengaktifkan dan menghapus

- Klik ikon **Aktifkan**, periksa konfirmasi lalu klik Aktifkan.
  Kartu kiri dan dashboard langsung mengikuti tahun tersebut. Tahun sebelumnya
  menjadi tidak aktif; selalu hanya satu tahun aktif. Item Aktifkan untuk tahun aktif
  dinonaktifkan.
- Klik ikon **Hapus**, lalu konfirmasi. Tahun aktif tidak dapat dihapus;
  aktifkan tahun lain terlebih dahulu.
- Tahun yang dipakai penugasan wali kelas tidak dapat dihapus atau diganti
  identitasnya, meskipun berstatus tidak aktif. Penolakan memakai modal
  **Periksa data** dan mempertahankan draft.

Pergantian tahun aktif tidak memindahkan siswa atau penugasan. Semua tahun tetap
tersedia di modal penugasan guru; modal baru memilih tahun aktif secara otomatis.
Statistik siswa/guru serta grafik dashboard masih contoh awal.

## Batas penyimpanan

Tahun yang masih dipakai penugasan Master Jabatan/organisasi juga tidak dapat
diubah identitasnya atau dihapus. Pindahkan atau hapus penugasan terkait di
[Master Jabatan](12-koordinator.md) terlebih dahulu. Aturan tahun aktif tetap berlaku.

State hanya memori frontend. Navigasi internal mempertahankannya, sedangkan
reload, logout dan menutup tab mereset data. Belum ada backend Go/MySQL,
pembatasan akses nyata, semester atau perubahan arsip siswa.

Lihat [Master Kelas](08-master-kelas.md) dan [Data Guru](07-data-guru.md).
