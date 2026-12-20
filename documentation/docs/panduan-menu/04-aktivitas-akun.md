---
title: 04. Aktivitas akun
sidebar_position: 4
---

## Tujuan dan langkah

Buka dropdown akun pada navbar lalu **Aktivitas Akun** (`/riwayat-akun`).
Halaman memakai satu kartu ringkas dengan pencarian, filter serta tabel
Aktivitas, Waktu dan Sumber. Jumlah seluruh catatan tampil di samping judul Riwayat.

## Pencarian dan filter

Ketik nama aktivitas pada **Cari aktivitas**, pilih **Jenis aktivitas** (Profil,
Keamanan, Akses & sesi) dan **Sumber catatan** (Data contoh/Simulasi frontend).
Filter dapat digabungkan dan bekerja langsung tanpa permintaan server.
**Reset** mengembalikan seluruh baris. Jika tidak ditemukan, gunakan
**Hapus filter** pada keadaan kosong. Kolom filter tidak memakai label visual
berulang; nama kontrol tetap tersedia untuk pembaca layar.

Riwayat diurutkan terbaru terlebih dahulu. Pilih 5, 10 atau 25 baris per halaman,
lalu gunakan tombol sebelumnya/berikutnya jika riwayat melebihi ukuran halaman.
Mengubah filter atau ukuran halaman kembali ke halaman pertama.
Jumlah di judul tetap menunjukkan keseluruhan riwayat, bukan hasil filter.
Pada ponsel, tabel dapat digeser mendatar tanpa menggeser seluruh halaman.
Keterangan privasi dapat dibuka melalui **Tentang riwayat ini** di bawah kartu.

Data awal berisi dua baris **Data contoh**. Setelah mencoba perubahan profil,
password atau pengaturan keamanan, tindakan simulasi ditambahkan dengan hasil
**Simulasi frontend**. Tabel menyimpan paling banyak 200 baris terbaru dalam
memori tab ini. Waktu ditampilkan sebagai Asia/Jakarta.

Untuk mencoba:

1. Simpan perubahan nama pada [Profil](03-profil.md).
2. Buka kembali Aktivitas Akun dan periksa baris Profil diperbarui.
3. Coba alur [Keamanan Akun](05-keamanan-akun-dan-logout.md), lalu kembali ke tabel.

## Apa yang dicatat

Hanya jenis tindakan, waktu dan status simulasi. Password, isi biodata, nama file,
foto, email dan kode tidak dimasukkan ke baris aktivitas.
Ini bukan log audit server atau bukti terjadinya perubahan akun nyata.

Reload dan logout mengembalikan tabel ke dua baris contoh awal. Riwayat tidak
dipulihkan dari database atau disimpan pada browser storage.
