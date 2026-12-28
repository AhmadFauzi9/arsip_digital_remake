---
title: 24. Modul Guru Mapel
sidebar_position: 24
---

## Struktur dan dependensi

Route /guru/mapel hanya mengimpor SubjectTeachersView dari index publik
modules/subject-teachers. Provider dipasang setelah TeachersProvider dan
CoordinatorsProvider di layout dashboard. Tidak menambah dependensi paket.

- models/subjectTeachers.js: semester, fixture relasi, identitas pasangan,
  perencanaan perubahan murni dan filter guru. Konflik dicek atas hasil akhir
  seluruh periode; perubahan dua guru dapat memindahkan pasangan dalam satu batch.
- models/subjectWorkbook.js: template/referensi dan laporan Excel, parser .xlsx
  berbatas ukuran/baris, identitas Kode Guru + Nama Guru dari master (legacy username tetap diterima) dan pemeriksaan rumus.
- controllers/SubjectTeachersProvider.jsx: satu state assignments/history,
  role guard Admin/Superuser, validasi snapshot sebelum simpan dan mutasi timeline.
- controllers/useSubjectTeachers.js: periode, filter/pagination, pilihan guru,
  draft editor, pemeriksaan impor lalu commit, ekspor dan useFeedback. Lock
  mencegah commit/pergantian filter selama pembacaan Excel.
- components/SubjectTeacherDialogs.jsx: editor pasangan, detail, konfirmasi
  pengakhiran dan impor; modal akun memakai komponen Data Guru.
- views/SubjectTeachersView.jsx: tabel, header Tambah, toolbar, filter dan footer
  bersama. styles/subject-teachers.css hanya layout; palet tabel, radius, focus,
  dropdown, responsivitas filter dan toolbar tetap milik komponen/token bersama.

## Identitas dan riwayat

Relasi menyimpan teacherId/classId/subjectId/year/semester. Kunci unik pasangan
adalah tahun+semester+kelas+mapel. Tidak ada duplikasi record guru/akun.
Pilihan awal tahun/semester membaca Periode Akademik global; filter historis
tetap lokal dan tidak mengubah periode aktif. Katalog dari SubjectsProvider, bukan
konstanta privat Guru Mapel. Lihat [Mata Pelajaran](25-modul-subjects.md).

assignmentTimeline merekam label mapel/kelas/semester dan waktu/aktor ketika
hubungan dilepas atau diganti. Metadata classId, subjectId dan semester disimpan
bersama periode. Fixture tidak mengarang waktu awal (null). Provider mendaftarkan
tahun dan teacherId dari seluruh riwayat ke MasterDataProvider, sehingga tidak
terhapus ketika hanya tugas lama yang tersisa. registerClassReferences menahan
hapus kelas yang digunakan tugas/riwayat mapel. Ganti nama kelas tetap memakai
ID; label periode lama adalah snapshot saat pencatatan/perubahan penugasan.

Riwayat Penugasan menggabungkan history wali, jabatan dan mapel dengan model
teacherAssignmentHistory yang sama. Ringkasan Guru Mapel tetap satu baris/badge,
detail dan Excel memakai assignmentKindLabel. useTeacherIntake membaca tugas
mapel operasional tahun aktif untuk Detail Guru. Salin riwayat belum menyalin
mapel; informasi dan validasi menyatakan batas tersebut.

## Semantik editor dan ekspor

Filter kelas+mapel harus cocok pada pasangan yang sama, bukan dua tugas berbeda.
Editor/akhiri penuh memakai semua pasangan guru dalam periode, bukan subset
filter; pengakhiran detail menyisakan pasangan yang tidak dicentang. Ekspor
memangkas pasangan sesuai kelas/mapel setelah memilih guru hasil filter.

planSubjectAssignments menolak guru/kelas/mapel/tahun tidak dikenal, tugas baru
untuk guru tidak tersedia, pengulangan pasangan, dan lebih dari 100 pasangan per
guru. Hubungan lama guru nonaktif dapat dipertahankan/dilepas. Seluruh batch
valid sebelum commit. Pembanding snapshot mencegah draft menimpa perubahan lama.
Ini simulasi dalam satu tab, bukan transaksi, konkurensi atau idempotensi server.

## Pemeriksaan dan batas

Pemeriksaan pekerjaan ini ditulis pada riwayat perubahan sesudah dijalankan.
Gunakan pnpm frontend lint/build serta documentation build. Uji browser mencakup
perubahan periode, editor banyak guru, konflik, pengakhiran sebagian dan riwayat,
Excel, akun satu ID, peran serta ukuran layar. Backend tidak disentuh.

Konfirmasi kepegawaian juga menghitung relasi Guru Mapel melalui provider yang sama; mengganti kepegawaian tidak mengakhiri tugas tersebut.

State Guru Mapel berada di layout dashboard. Navigasi internal mempertahankannya; reload, logout atau pergantian ID akun portal mereset fixture. Provider ini belum dipindah ke root/persistensi server.

Lint/build frontend dan build dokumentasi berhasil pada pemeriksaan pekerjaan ini. Uji model serta Chrome headless (CRUD penugasan, konflik, banyak guru, Excel, riwayat, akun, peran dan lima ukuran layar) dijelaskan di [riwayat perubahan](../catatan/01-riwayat-perubahan.md). Pengujian memakai Chrome desktop yang diubah viewport, bukan perangkat fisik/Safari.

## Sumber master mapel terbaru

SubjectTeachersProvider berada di dalam SubjectsProvider. Seluruh model dan workbook menerima subjects; tidak ada SUBJECTS hardcode lain. Master yang dihapus hanya ditandai removed/nonaktif; registry tetap menyimpan ID agar history tidak kehilangan referensi. Label hubungan terbuka dipertahankan saat menyimpan tugas lain agar rename master tidak menambah periode. Label periode baru memakai nama terbaru.

## Konsumen Setor Nilai

subjectAssignmentKey diekspor melalui index publik dan dipakai GradeSubmissionsProvider
untuk key nilai. Sumber tugas/ID siswa/mapel tidak disalin. Pengisian hanya oleh
guru pemilik tugas pada periode terbuka; rincian ada pada
[modul nilai](26-modul-grade-submissions.md).

Workbook penugasan memakai resolveTeacherIdentity di utils/teacherCode.js.
Tidak ada fallback dari kode yang salah ke username. Nama yang terisi harus
sesuai pemilik kode. Key relasi tetap teacherId; ganti kode hanya label identitas
master, tidak menyalin tugas atau mengganti akun.

Tugas mapel baru memerlukan Kode Guru valid. Bila kode record lama dikosongkan,
perbaiki dahulu melalui Daftar Guru. Hubungan lama tetap boleh dipertahankan
atau diakhiri tanpa kode; tidak ada penghapusan tugas otomatis.

Filter rombel diganti grade/section melalui ClassSectionFilters.
buildSubjectTeacherRows dan ekspor sama-sama memakai matchesClassId; filter
mapel dan kelas harus cocok pada satu item tugas. Semua kontrol Bagian mengikuti
aturan bersama yang dijelaskan pada [responsivitas](15-responsivitas.md#filter-kelas-dan-bagian-bersama).
