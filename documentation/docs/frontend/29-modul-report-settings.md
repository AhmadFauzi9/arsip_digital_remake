---
title: 29. Modul Pengaturan Raport
sidebar_position: 29
---

## Struktur dan acuan

Acuan dibaca langsung dari RADISTER lokal: `app/pengaturan/page.jsx`,
`components/raport/RaportImageInput.jsx`, `lib/reportCompleteness.mjs` dan renderer
PrintableRaport. Form dibagi menjadi kop, dokumen/tanda tangan, kewajiban pendukung
untuk Admin; NIPY/tanda tangan sendiri untuk Wali. Periode tidak diduplikasi sebagai
editor kedua: sumber tahun/semester tetap MasterDataProvider.

| File di frontend/src | Tanggung jawab |
| --- | --- |
| modules/report-settings/models/reportSettings.js | Metadata/default, validasi field/gambar, scope kelas, normalisasi, konfigurasi cetak, tenggat WIB dan kelengkapan |
| modules/report-settings/controllers/ReportSettingsProvider.jsx | State lintas menu, guard simpan, token konfigurasi dan hubungan ID guru/kelas |
| modules/report-settings/controllers/useReportSettingsController.js | Draft, reset, simpan, pembacaan/decode gambar dan pesan useFeedback |
| modules/report-settings/components/ReportImageField.jsx | Input gambar, pratinjau serta hapus gambar |
| modules/report-settings/views/ReportSettingsView.jsx | Form sesuai peran dan komponen input/StaticField bersama |
| modules/report-settings/context.js, index.js | Kontrak provider/hook dan ekspor publik view |
| app/(dashboard)/settings/raport/page.jsx | Route tipis melalui index publik |
| styles/report-settings.css | Layout container responsif dan token radius/input; tidak menimpa fokus field |

Form memakai kelas data-editor bersama agar border/padding field selaras.
Pemilih gambar memakai ui-file-input, opt-in tombol file yang berbagi aturan
file-selector-button modal-theme.css; palet tombol tidak disalin ke CSS fitur.

Provider ditempatkan di dashboard setelah master/guru dan sebelum
GradeSubmissionsProvider. Dependensi: MasterDataProvider memberi periode/penugasan,
TeachersProvider memberi biodata, PreviewSessionProvider memberi aktor. Tidak ada
dependensi API, file privat RADISTER atau backend. Nilai sekolah awal hanya nama
yang sudah dipakai aplikasi; nomor, tanggal dan gambar tidak diisi data rekaan.

State berisi school global, periods dengan key JSON tahun/semester, wali dengan
key ID guru, dan version. Metadata model menjadi sumber field/validasi/pemisahan
state. Simpan Admin memvalidasi semua bagian sebelum satu mutasi atomik. Token
memuat akun/version/periode/revisi master. Simpan Wali memeriksa ulang tugas kelas,
status guru dan kepemilikan aktor, bukan hanya menyembunyikan form. NIPY cetak
mempunyai fallback master; override tidak mengubah biodata guru. Referensi tahun
diregistrasikan agar periode berkonfigurasi tidak dihapus selama sesi.

Kelas baru dengan wali lain membaca konfigurasi guru baru. Tidak ada tanda tangan
yang disimpan berdasarkan nama atau kelas saja. Image MIME/ukuran diperiksa
sebelum FileReader dan decode; hanya data URL PNG/JPEG/WebP yang diterima model.
Hasil pembacaan dibuang jika scope akun/periode berubah. Draft tidak mengubah
konfigurasi sampai simpan; readForm/readWaliForm membaca ref terbaru setelah save.

## Integrasi

- ReportPreviewDialog menyimpan snapshot konfigurasi/token. Kedua menu Leger
  dan Cetak Raport memakainya; tidak ada salinan renderer atau CSS kertas.
- StudentReportPreview meneruskan configuration ke radisterReportProps; adapter
  memasok schoolSettings/waliReportSettings pada renderer RADISTER yang sama.
- Cetak memeriksa token serta reportPrintIssue: seluruh mapel aktif terisi
  dan pendukung yang diwajibkan lengkap. Nilai/absensi 0 sah; pratinjau tetap
  dapat dibuka untuk pemeriksaan. Ketentuan ini berbeda dari RADISTER sumber
  yang menandai nilai `<= 0` belum lengkap; remake mempertahankan kontrak nilai 0.
- GradeSubmissionsProvider.contextFor memeriksa submissionIssue setelah guard
  periode, peran dan kunci. Semua mutasi Setor Nilai melalui contextFor, sehingga
  pemeriksaan tenggat dilakukan lagi saat klik, tanpa bergantung timer halaman.
  Tenggat per periode dihitung menggunakan tanggal Asia/Jakarta. Ini bukan worker.
- Sidebar, navbar pengaturan, pencarian dan katalog izin report_settings ikut
  terhubung. Wali hanya memperoleh tautan Pengaturan Raport pada dropdown
  pengaturan. Peran/penugasan ditegakkan oleh provider; granular permission
  catalog masih simulasi tampilan seperti modul lainnya, bukan otorisasi server.

## Pemeriksaan

`node frontend/scripts/verify-report-settings.mjs` memeriksa model dan fungsi
provider sebenarnya melalui hook storage deterministik: field, gambar, atomisitas,
read-after-save, token lama, peran, tugas wali, guru nonaktif, konfigurasi perperiode,
pergantian pemilik tanda tangan, batas hari WIB, nilai/absensi 0 dan aturan wajib.
verify-ledger juga memeriksa mutasi Setor Nilai ditolak saat tenggat lewat.
verify-navigation memeriksa route, pencarian dan visibilitas peran.

Jalankan lint/build frontend serta build dokumentasi. Hasil browser, PDF dan batas
verifikasi dicatat di catatan perubahan. Persistensi server, lintas akun/perangkat,
presence, audit, konflik riwayat migrasi dan pemulihan idempoten RADISTER belum
diimplementasikan. Periode aktif hanya STS, bukan pengaturan semester RDM terpisah.
