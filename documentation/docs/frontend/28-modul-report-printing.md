---
title: 28. Modul Cetak Raport
sidebar_position: 28
---

## Acuan dan dependensi

Acuan dibaca dari RADISTER lokal `frontend/src/app/cetak-raport/page.jsx`:
daftar siswa No/NIS/Nama/L-P/Kelas/Jumlah/Ranking/Rerata/Aksi, filter kelas dan
bagian, pencarian, pagination, pratinjau, cetak raport dan ekspor leger.
Komponen shell mengikuti tema remake. Penerbitan/arsip server, edit identitas
dan hapus keanggotaan dari halaman RADISTER belum dipindahkan ke halaman ini.

| File di frontend/src | Tanggung jawab |
| --- | --- |
| modules/report-printing/models/reports.js | Hasil pencarian lintas konteks kelas dan pemeriksaan snapshot sebelum output |
| modules/report-printing/controllers/useReportPrinting.js | Scope kelas wali/admin, periode aktif, filter, pagination, dialog dan validasi output |
| modules/report-printing/controllers/reportOutput.js | Excel seluruh hasil filter, nilai mapel dan metadata periode |
| modules/report-printing/views/ReportPrintingView.jsx | Tabel ringkas dan komponen filter/toolbar/dropdown bersama |
| modules/report-printing/index.js | Ekspor publik view |
| app/(dashboard)/cetak-raport/page.jsx | Routing tipis melalui index modul |
| modules/ledger/components/ReportPreviewDialog.jsx | Dialog, navigasi siswa dan frame raport bersama Cetak Raport/Leger |
| styles/report-printing.css | Ukuran kolom, ellipsis nama dan pembungkus tabel; warna memakai tema tabel bersama |

MasterDataProvider menyediakan kelas, wali dan periode. GradeSubmissionsProvider
tetap satu sumber `ledgerContext`: nilai terkirim, koreksi, statistik, peringkat,
pendukung, kunci dan token snapshot. Tidak ada provider nilai atau fixture baru.
Kelas VII A memakai 22 siswa dummy yang sama dengan Leger.

Setiap entri menyimpan pasangan siswa dan konteks kelasnya. Adapter raport
mengambil jumlah siswa/ranking dari konteks penuh, bukan daftar yang difilter.
`reportSnapshotIssue` memeriksa ulang izin, issue akun, token periode/version/
fingerprint dan keberadaan siswa sebelum Excel atau cetak. Tidak ada mutasi
nilai pada modul ini. Tombol dalam keadaan kosong tetap aktif dan memanggil
validasi controller melalui useFeedback.

## DRY dan output

Konfigurasi kop, dokumen, tanda tangan dan kewajiban pendukung sekarang membaca
[ReportSettingsProvider](29-modul-report-settings.md). ReportPreviewDialog
menyimpan konfigurasi saat dibuka, menolak token berubah dan memeriksa field
wajib sebelum output. Adapter tidak lagi mengunci identitas sekolah dalam view.

LedgerDialog menyerahkan tampilan raport ke ReportPreviewDialog. Komponen ini
memakai StudentReportPreview, PrintableRaport dan CSS RADISTER terisolasi yang
sudah ada. Cetak memakai printStudentReports yang sama, bukan HTML raport baru.
Renderer dan build CSS cetak tidak diubah. Modal lain pada Leger tetap dikelola
LedgerDialog. Kolom file/aksi modul lain tidak terpengaruh.

Ekspor memakai `ledgerReport` yang sama dengan Leger, melalui index publik
modul, lalu memberi nomor urut lintas kelas dan sheet Periode. Semua kelas
memakai katalog mapel aktif yang sama. NIS disimpan sebagai teks Excel.
Filter tidak mengubah ranking rombel. Pagination hanya memotong tampilan layar.

Sidebar dan pencarian memakai ikon `MENU_ICONS.reportPrinting`. Katalog hak
akses memiliki `report_print.read/export`, preset wali menyertakannya. Seperti
Leger, izin granular belum ditegakkan menyeluruh pada controller; scope peran,
akun dan tugas kelas diperiksa dari provider. Ini bukan keamanan server.

## Verifikasi

Jalankan `node frontend/scripts/verify-report-printing.mjs` untuk filter lintas
kelas, tidak mengubah ranking/roster, token berubah dan scope yang dicabut.
`verify-navigation.mjs` memeriksa route, pencarian serta visibilitas menu peran.
Jalankan lint, build frontend dan build dokumentasi setelah perubahan.
Pemeriksaan browser dan batas hasilnya dicatat pada catatan perubahan pekerjaan.
Backend, publikasi arsip, tanda tangan nyata serta printer fisik belum diuji.
