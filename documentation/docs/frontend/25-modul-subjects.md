---
title: 25. Modul Mata Pelajaran
sidebar_position: 25
---

## Acuan dan struktur

Acuan dibaca dari radister/frontend/src/app/mata-pelajaran/page.jsx dan
radister/frontend/src/lib/subjectCatalog.js serta docs/menu/08-mata-pelajaran.md
pada checkout lokal. Kesamaan yang diterapkan: tujuh kolom, semua baris,
ringkasan aktif/total, empat tombol langsung, checkbox status, urutan manual,
form induk/nama/kode dan aturan induk/submapel. Tetap tema Arsip Digital.

Route /settings/master/mapel mengimpor SubjectsView dari index publik subjects.
SubjectsProvider pada dashboard berada sebelum SubjectTeachersProvider.
Tidak menambah paket, API, backend atau data pribadi dari aplikasi sumber.

| File | Tanggung jawab |
| --- | --- |
| models/subjects.js | 19 fixture dari katalog bawaan source dengan 14 ID lama, normalisasi/validasi induk dan kode, visibleSubjects, setSubjectActive, reorderSubjects, removeSubject |
| controllers/SubjectsProvider.jsx | Registry identitas, mutasi guarded Admin/Superuser, stale edit/delete, tambah/edit/status/urutan/hapus |
| controllers/useSubjectsController.js | Seluruh visible rows, hitung aktif/total, draft, dialog dan useFeedback; tanpa pagination/filter |
| components/SubjectDialog.jsx | Form kode/induk/nama, status hanya saat tambah, konfirmasi hapus dengan pemberitahuan pelepasan anak |
| views/SubjectsView.jsx | Kolom No/Kode/Induk Mapel/Mata Pelajaran/Urutan/Status/Aksi; checkbox serta empat tombol langsung |
| styles/subjects.css | Ukuran kolom, gulir lokal 560px, sticky header dan hover aksi; palet tabel/radius bersama |

Pengecualian RowActionMenu diminta pengguna untuk menu ini agar empat tombol
sama dengan RADISTER. Panah ujung disabled karena tidak ada target pemindahan,
bukan syarat pemilihan toolbar. Tambah tetap PageAddButton pada header sesuai
tema aplikasi. Tidak ada toolbar/filter/pencarian tabel/page-size/pagination.

## Model hierarki, urutan dan identitas

Record memakai id/code/name/parentId/active/removed. Empat belas mapel yang sudah ada tetap memakai
subject-1..subject-14. Induk PAI/MULOK dan BD/AB/NU menambah lima ID. Katalog
awal berisi 19 mapel/16 aktif sesuai DEFAULT_SUBJECT_CATALOG dan isSubjectActive
di source RADISTER. Kode/nama/parent/urutan/status dipetakan, bukan sekadar
menyamakan header. Ini tidak membaca katalog database runtime RADISTER. Kelompok Agama/Umum/Muatan Lokal dan helper filter lama
dihapus, digantikan parentId. visibleSubjects mempertahankan urutan array.
reorderSubjects menukar dua posisi record terlihat tanpa menghilangkan identitas
removed di registry. Urutan ditampilkan ulang dengan nomor 1..N.

Validasi parent menolak diri sendiri, induk yang sudah mempunyai induk, dan
pemindahan mapel beranak ke induk lain. setSubjectActive menonaktifkan induk
atau anak saat counterpart diaktifkan; saudara tidak diubah. Edit aktif juga
melewati normalisasi hubungan agar induk dan anak tidak aktif bersamaan.
Kode wajib/unik maksimal 32, nama wajib maksimal 160; nama ganda tidak ditolak.
Kode record removed tetap dicadangkan pada registry agar identitas lama tidak
tertukar. Checkbox status tabel langsung menyimpan, tanpa tombol status lain.

removeSubject menandai removed=true/active=false dan mengosongkan parentId
anak. Bukan hapus fisik. Callback registerSubjectReferences/isUsed versi awal
dihapus karena penghapusan tidak lagi membuang identitas. Tidak ada tombol
restore/purge master. Registry ini tetap hanya memori, bukan tombstone database.

## Guru Mapel dan riwayat

subjects yang disediakan provider mencakup record removed agar label tugas lama
masih bisa dibaca. Master/filter Guru Mapel mengecualikan removed. Editor hanya
menyertakan removed jika itu nilai hubungan yang sedang diedit, dengan label
Dihapus dan disabled. Template Referensi membaca active saja; removed otomatis
nonaktif, sehingga tidak ikut. Planner/Excel menolak tugas baru mapel nonaktif.
Penugasan aktif lama boleh dipertahankan/dilepas tanpa mengganti subjectId.

Riwayat menyimpan snapshot label. subjectAssignmentLabel dan daftar operasional
memakai nama registry terkini. Perubahan nama tidak membuat periode tambahan
ketika hubungan terbuka disimpan ulang. Induk/status/urutan tidak mengubah ID
atau akun guru. Master/assignment berbagi siklus reset dashboard.

## Navigasi dan batas verifikasi

Pengaturan dan pencarian halaman tetap membuka /settings/master/mapel.
Ikon book-open sama pada dropdown/header. Katalog izin subject tetap read/create/
update/delete sebagai rancangan; guard peran Admin/Superuser ada pada mutasi.

Uji kolom/tombol persis terhadap sumber; tidak adanya view/filter/page controls;
semua baris di DOM; panah batas dan reorder; status induk/anak; form dan stale
record; soft delete/reparent; referensi tugas/riwayat; viewport sempit dan peran.
Jalankan lint/build frontend dan build Docusaurus. Hasil aktual dicatat pada
riwayat perubahan. Kegagalan jaringan/idempotensi server dan Leger belum diuji
karena backend/Leger belum dibuat dalam remake.

## Batas klaim kesamaan dengan RADISTER

Pemeriksaan ulang menemukan versi sebelum koreksi masih memakai 14 mapel datar dan ikon pen-to-square/trash-can. Katalog awal sekarang mengikuti 19 mapel bawaan source RADISTER beserta induk, kode, nama, urutan dan status; ikon empat aksi memakai arrow-up/arrow-down/pen/trash. Kesamaan diperiksa terhadap source lokal, bukan katalog database RADISTER yang mungkin sudah diedit pengguna. Tata visual tetap tema Arsip Digital dan backend/Leger/pemulihan proses belum disalin.

## Perataan checkbox pada modal tambah

SubjectDialog memberi kelas subjects-editor pada form untuk gap 14px antarbagian. Selector .data-editor label.subjects-active-check memakai flex horizontal agar aturan grid label teks tidak memisahkan checkbox dan teks Aktifkan di Leger. Checkbox tetap 13px, tidak menyusut dan margin 0; jarak teks 7px. Aturan khusus modal ini tidak mengubah checkbox status tabel atau perilaku simpan.

## Warna aksi baris

Pada subjects.css, panah urutan aktif berwarna hijau #087449, Edit biru
#2563eb dan Hapus merah #d83b50, termasuk sebelum hover. Hover menambah latar
lembut sesuai aksi; Edit memakai latar biru muda #e8f1ff dan Hapus mengikuti warna toolbar aplikasi. Panah batas
yang disabled tetap abu-abu #94a3b8 dengan opacity bersama dan tanpa hover.
Warna tidak mengubah ukuran tombol, urutan, tooltip atau callback.
