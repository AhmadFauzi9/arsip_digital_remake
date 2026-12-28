---
title: 21. Modul SKL
sidebar_position: 21
---

## Acuan dan batas

Source WSL dibaca dari `app/(dashboard)/arsip_skl/page.jsx`,
`components/arsip_skl/ToolbarSKLAction.jsx`, `ActionButtonsSKL.jsx`,
`UploadSKLForm.jsx` dan `UploadBatchSKLForm.jsx`. Kolom/tindakan, hapus baris
ke trash, hapus toolbar permanen, batch Excel+ZIP dan skip NISN diadopsi.
Upload satuan dipindah ke PageAddButton header mengikuti aturan remake.
Tidak menyalin fetch API, global DOM event atau modal helper sumber.

## Tanggung jawab file

| File | Tanggung jawab |
| --- | --- |
| `app/(dashboard)/arsip_skl/page.jsx` | Routing melalui index publik |
| `modules/skl/models/skl.js` | Field, header Excel, validasi NISN, batas batch dan fixture |
| `controllers/SklProvider.jsx` | State lintas navigasi dan PDF dummy asinkron |
| `controllers/useSkl.js` | Filter, seleksi, modal, simpan/edit/hapus, batch serta unduhan |
| `views/SklView.jsx` | Komposisi UI bersama tanpa API/aturan bisnis |
| `controllers/useSklUploadLogs.js`, `views/SklUploadLogsView.jsx` | Wrapper log upload bersama dengan state SKL |
| `styles/skl.css` | Lebar kolom dan editor; radius/warna tabel mengikuti token |

Provider dipasang pada layout dashboard. Data SKL terpisah dari ijazah dan
Master Data Siswa. Fixture 12 nama/NISN fiktif; generator PDF memberi tanda
DUMMY. Hasil generator hanya melengkapi file kosong pada record yang masih
ada, tidak menghidupkan kembali record terhapus atau menimpa pengganti.

## Bagian bersama dengan Arsip Ijazah

`utils/archiveDocuments.js` menyediakan metadata identitas, validasi identitas
dan PDF, pembacaan pdf-lib serta klasifikasi keterangan. Model ijazah tetap
menambah aturan khusus nomor ijazah/keputusan; model SKL menambah unik NISN.
Tidak ada dependensi SKL ke modul diplomas.

`components/ui/ArchiveRecordField.jsx` merender form dari metadata: label
terlihat pada upload dan hanya aria-label pada tabel edit. Badge keterangan
memakai ArchiveDescriptionBadge; pola/warna dipakai kedua modul. DataToolbar,
ActionToolbar, RowActionMenu, FormDialog, Pagination dan PageSizeSelect tetap
komponen bersama. MENU_ICONS.skl dipakai header dan sidebar.
Input PDF Pengganti pada tabel edit SKL dan Ijazah memakai kelas bersama
`ui-archive-edit-file` di master-data.css: padding 2px pada semua sisi dan
tinggi mengikuti tombol file. Scope ini tidak mengubah form upload satuan/batch.

## Validasi dan batch

Validasi seluruh draft mendahului mutasi. PDF wajib pada upload dan opsional
pada edit, maksimal 1 MB, perlu dapat dibaca pdf-lib. Unik NISN mencakup
record aktif dan trash. Kelas/tahun harus ada pada master. Batch memeriksa
header template, maksimal 50 PDF di ZIP, ukuran file, keberadaan path dan
identitas baris baru. NISN yang telah ada/berulang dilewati. Kegagalan satu
baris baru membatalkan seluruh penambahan batch, bukan menyimpan sebagian.

Log Upload SKL tersedia di `/log_upload_skl`, memakai state uploadLogs pada
SklProvider dan [komponen log bersama](22-log-upload-bersama.md). Upload satuan
dan batch mencatat hasil; duplikat batch berstatus Dilewati. Kegagalan batch
mencatat satu pemeriksaan Excel beserta alasan, tanpa hasil sukses palsu.
PDF-only Edit belum dicatat. Panduan: [Log Upload SKL](../panduan-menu/26-log-upload-skl.md).

Belum ada validasi isi identitas PDF, OCR, antrean backend atau halaman trash.
Scope pengelolaan pratinjau saat ini Admin/Superuser, diperiksa
pada UI/controller. Pembatasan ini bukan otorisasi server atau implementasi
seluruh fitur Hak Akses SKL yang masih ditandai rencana.

## Verifikasi

Jalankan lint/build frontend dan build dokumentasi. Di browser periksa
validasi kosong/duplikat, upload PDF, edit pilihan tanpa label/nama file
berulang, template/batch valid dan duplikat, 51 PDF dan PDF di atas 1 MB,
ekspor/ZIP, kedua jenis hapus, serta panel ponsel. Arsip Ijazah juga perlu
regresi karena menggunakan utilitas/field/badge yang diekstrak bersama.
Hasil yang benar-benar dijalankan dicatat di riwayat perubahan.

Panduan: [Arsip SKL](../panduan-menu/25-arsip-skl.md).
