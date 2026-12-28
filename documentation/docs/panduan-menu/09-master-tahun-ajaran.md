---
title: 09. Periode Akademik
sidebar_position: 9
---

## Tujuan dan kondisi saat ini

**Periode Akademik** menggantikan menu tahun ajaran sebelumnya. Buka ikon
Pengaturan pada navbar → **Periode Akademik**, atau cari tahun/semester/periode.
Alamat tetap "/settings/master/tahun" agar tautan lama tetap berlaku.

Satu periode aktif adalah pasangan **tahun ajaran dan semester** yang menjadi
pilihan awal modul akademik dalam portal ini. Data awal: 2026/2027 Ganjil,
pengisian nilai Dibuka. Tahun contoh tersedia dari 2024/2025 sampai 2027/2028.
Pasangan lain diawali Ditutup. Seluruh perubahan masih pratinjau frontend.

Kartu Periode Aktif berada di kiri dan daftar tahun di kanan. Pada ponsel,
kartu aktif berada di atas tabel. Tombol Tambah Tahun Ajaran tetap di header;
tabel menampilkan semua tahun tanpa filter atau pagination.

## Mengganti periode aktif

1. Klik **Ubah Periode** pada kartu aktif, atau ikon **Atur periode** pada baris tahun.
2. Pilih **Tahun Ajaran** dan **Semester**: Ganjil atau Genap.
3. Baca keterangan lalu klik **Aktifkan**. Batal menutup tanpa perubahan.
4. Kartu aktif dan dashboard langsung menampilkan pasangan yang dipilih.
   Buka Guru Mapel, Raport Semester atau Raport STS: pilihan awal mengikuti
   tahun dan semester tersebut. Tahun pada Wali Kelas/Master Jabatan mengikuti tahun aktif.

Contoh: aktifkan 2027/2028 Genap. Penugasan 2026/2027 tetap pada tahun asal,
bukan otomatis disalin. Tugas semester Ganjil juga tidak menjadi Genap.
Gunakan alur Salin Penugasan untuk melanjutkan wali/jabatan setelah meninjau konflik.

Filter historis tetap boleh dipilih manual. Membuka ulang halaman memulai dari
periode aktif; mengganti filter halaman tidak mengganti periode global.
Draft tahun/semester yang sudah dipilih pengguna tidak dipindahkan diam-diam.

## Membuka dan menutup pengisian nilai

1. Periksa tahun dan semester pada kartu aktif.
2. Klik **Tutup Pengisian Nilai** atau **Buka Pengisian Nilai**.
3. Periksa periode pada modal dan klik **Konfirmasi**.

Status disimpan terpisah untuk setiap pasangan tahun/semester. Mengaktifkan
periode lain tidak otomatis membukanya. Ketika kembali ke suatu periode,
statusnya mengikuti pengaturan terakhir selama sesi tersebut.

**Frontend saat ini:** [Setor Nilai](32-setor-nilai.md) memakai status ini untuk
menutup input, impor, isi cepat, penyimpanan draft dan pengiriman setoran pada
periode tertutup. [Leger Nilai](33-leger-nilai.md) juga mengikuti periode aktif
untuk perubahan/kunci; pembacaan boleh memilih periode lain. Pemeriksaan server
belum tersedia.
Menutup nilai tidak menonaktifkan akun, melepas tugas, menghalangi upload PDF,
atau mengunci biodata, arsip, cetak dan unduhan. Pengaturan periode dan tahun
hanya dapat diubah Admin/Superuser pada simulasi frontend, termasuk pemeriksaan mutasi.

## Menambah, mengedit dan menghapus tahun

1. Klik **Tambah Tahun Ajaran**, isi Tahun Mulai, misalnya 2028.
2. Format 2028/2029 dihitung otomatis. Klik **Simpan**.
   Tahun mulai harus empat angka antara 2000–2199 dan tidak duplikat.
3. Tahun baru belum aktif; kedua semesternya Ditutup. Pilih melalui Ubah Periode
   apabila sudah siap digunakan.
4. Ikon **Edit** membuka isian tahun mulai di tabel. Simpan atau Batal tersedia langsung.
5. Ikon **Hapus** membuka konfirmasi. Tahun aktif atau tahun yang masih dirujuk
   biodata, penugasan, riwayat, antrean raport, berkas siswa, ijazah atau SKL tidak dapat dihapus.
   Penggantian nama tahun yang masih dirujuk juga ditolak.

Aksi tabel tetap berupa ikon langsung sesuai pengecualian Master Kelas/Tahun.
Kelas tetap merupakan daftar bersama lintas tahun, bukan dibuat ulang tiap semester.

## Hubungan dengan seluruh modul

| Modul | Pemakaian periode |
| --- | --- |
| Dashboard | Tahun, semester dan status pengisian nilai aktif dari sumber bersama; angka/grafik contoh tetap dummy |
| Wali Kelas dan Master Jabatan | Pilihan awal tahun aktif; relasi tetap tahunan, tidak dibagi dua semester |
| Guru Mapel | Pilihan awal tahun dan semester aktif; tugas lama tetap pada pasangan asal |
| Setor Nilai | Tugas guru sesuai periode aktif; penulisan nilai hanya saat Dibuka, draft/setoran lama tetap pada key periode asal |
| Riwayat Penugasan dan Guru Nonaktif | Riwayat lintas tahun tetap dapat dibaca; target salin wali/jabatan mengikuti tahun aktif, tidak menyalin tugas mapel |
| Tambah/Impor Guru dan Detail Guru | Penugasan awal dan detail mengikuti tahun aktif; tahun dalam impor eksplisit tetap divalidasi terhadap master |
| Data Siswa dan Alumni | Tahun masuk awal dan tahun kelulusan awal mengikuti tahun aktif; biodata/kelas/kelulusan yang sudah tersimpan tidak berubah |
| Berkas Siswa | Upload baru memakai tahun aktif bila tidak ada tahun yang dipilih; arsip/trash memakai tahun record asal |
| Raport Semester dan STS | Tahun dan semester awal pada filter/upload mengikuti periode aktif; antrean PDF mempertahankan pasangan saat unggah |
| Ijazah dan SKL | Upload baru menawarkan tahun aktif sebagai tahun lulus; edit dan arsip lama mempertahankan nilainya |
| Kleper, ekspor dan cetak | Pilihan tahun dari master yang sama; hasil mengikuti record/filter, bukan mengganti tahun masuk/keluar |
| Profil, akun, hak akses, log dan monitoring | Tidak dipisah semester; periode tidak mengubah identitas, kredensial, izin atau tanggal log |
| Mata Pelajaran, Master Kelas dan aturan biodata siswa | Katalog bersama lintas periode; tidak disalin saat ganti semester |

Raport saat ini menampilkan calon arsip dari data siswa pada tahun aktif dan
antrean PDF yang belum diverifikasi OCR. Tabel tahun lama dapat kosong bila belum
ada arsip terverifikasi; pergantian periode tidak menghasilkan arsip historis baru.
Berkas aktif tanpa upload hanya memakai tahun aktif sebagai konteks calon upload;
file yang sudah diunggah memiliki tahun tersimpan sendiri.

## Penyimpanan dan integrasi berikutnya

Navigasi internal mempertahankan master/periode dan data dalam memori portal.
Reload, logout/login internal, pergantian akun atau menutup tab mereset master,
periode dan penugasan ke contoh awal. Data siswa dan berkas pada provider root
memiliki batas reset sendiri: bertahan logout internal dan direset saat reload.
Ini belum pengaturan sekolah yang tersimpan lintas pengguna/perangkat.

Pekerjaan ini menghubungkan modul yang relevan dalam **aplikasi remake ini**.
Source dan backend RADISTER/SI-MATSAMA lain tidak diubah. Penyatuan antar aplikasi
memerlukan sumber periode pada backend bersama; rencananya dijelaskan pada
[catatan teknis master](../frontend/09-modul-master.md#rencana-backend-dan-penyatuan-aplikasi).
Tidak ada backend Go/MySQL, autentikasi nyata atau migrasi data pada pekerjaan ini.

Lihat [Master Kelas](08-master-kelas.md), [Guru Mapel](30-guru-mapel.md),
[Riwayat Penugasan](13-riwayat-penugasan.md) dan [Raport Semester](19-arsip-raport-semester.md).
