---
title: 20. Modul diplomas
sidebar_position: 20
---

## Acuan dan ruang lingkup

Acuan dibaca dari WSL `/home/jipau/arsip-digital/frontend/src/`:
`app/(dashboard)/arsip_ijazah/page.jsx`, `components/arsip_ijazah/ActionButtons.jsx`,
`ToolbarIjazahActions.jsx`, `UploadIjazahForm.jsx` dan `UploadBatchForm.jsx`.
Kolom dan tindakan Lihat/Edit/Download/Hapus, edit pilihan, Excel/ZIP dan upload
satuan/batch diadopsi. Adaptasi memakai komponen bersama remake: upload satuan
PageAddButton header; batch di toolbar; filter kelas tingkat/bagian. Tidak ada
penyalinan backend/cloud/job sumber atau klaim kesamaan piksel.

## Struktur dan dependensi

Input PDF Pengganti di tabel edit memakai `ui-archive-edit-file` bersama SKL:
padding 2px pada seluruh sisi dan tinggi mengikuti isi, tanpa mengubah upload.

Identitas/validasi PDF dan pembacaan pdf-lib kini berasal dari
`utils/archiveDocuments.js`; form field dan badge keterangan memakai
ArchiveRecordField/ArchiveDescriptionBadge bersama dengan SKL. Nomor ijazah
dan keputusan tetap aturan model diplomas, tanpa mengubah alur yang sudah ada.

### Log upload

Page, hook, model status/filter dan CSS log kini diekstrak ke bagian bersama
agar Log Upload SKL mengikuti tampilan/perilaku yang sama tanpa menyalin kode.
Wrapper diplomas tetap menyediakan state log sendiri. Rincian dependensi:
[Log upload arsip bersama](22-log-upload-bersama.md). Formatter waktu riwayat
diekspor ulang dari utils/archiveDateTime.js untuk mempertahankan pemakai lama.

Ikon header Log Upload Ijazah memakai `MENU_ICONS.uploadLog` dari
`utils/menuIcons.js`, sama dengan sidebar melalui resolver Icon bersama.
Arsip, Trash dan Riwayat Ijazah juga memakai konstanta ikon menu masing-masing.

Tanggal Upload, Uploader dan Aksi memakai lebar mengikuti isi dan tetap satu
baris. Minimum tabel 1500px dilepas agar tidak memaksa kolom menjadi renggang;
overflow pada layar kecil tetap berada di container tabel. Typography tetap.

Acuan dibaca dari WSL `app/(dashboard)/log_upload_ijazah/page.jsx`:
ringkasan batch 13 kolom, detail file, filter kalender/alasan, ekspor pilihan,
hapus batch dan catatan file. Adaptasi memakai DataToolbar, FilterSelect,
RowActionMenu (termasuk di detail) dan FormDialog bersama. Tidak menyalin
fetch API sumber, modal portal manual atau manipulasi scroll body.
RowActionMenu bersama menghitung lapisan portal di atas overlay FormDialog
jika pemicunya berada dalam modal; dropdown catatan file tetap dapat diklik.

`models/uploadLogs.js` memiliki fixture 12 batch/satuan, pembentukan ringkasan,
status/tone dan filter/sort murni. `useDiplomaUploadLogs` mengelola seleksi,
pagination, detail yang diturunkan dari ID, ekspor serta konfirmasi hapus.
`DiplomaUploadLogsView` menampilkan UI; route `/log_upload_ijazah` mengimpor
melalui index publik. `DiplomasProvider` menyimpan uploadLogs bersama rows dan
history. Semua setter menyebarkan state lama agar edit arsip tidak menghapus log.

Controller arsip memanggil recordUpload setelah upload baru/batch berhasil;
catch pembacaan PDF satuan/batch mencatat alasan sebenarnya. Kegagalan batch
menyimpan satu catatan pemeriksaan Excel dengan nol sukses, bukan jumlah PDF
yang belum diketahui. Seluruh batch frontend tetap all-or-nothing. Fixture
Parsial tidak berarti ada alur penyimpanan parsial yang berjalan. PDF-only edit
belum dicatat. Hapus file log tidak mengubah ringkasan historis, arsip atau PDF.

Panduan: [Log Upload Ijazah](../panduan-menu/24-log-upload-ijazah.md).
Backend memerlukan job/hasil per file, actor server, idempotensi dan kebijakan
retensi/hapus log; halaman frontend tidak menjalankan proses pemulihan.

### Riwayat metadata

Pengecilan typography hanya berlaku pada **data tabel** Riwayat Ijazah:
`tbody td` berukuran 10,5px dan berbobot normal 400, termasuk nilai perubahan.
Header `th` mengikuti style tabel bersama, tanpa override typography fitur.
Judul halaman, filter, pencarian,
pagination, keterangan dan modal memakai typography bersama seperti sebelum
perubahan. Kelas scope typography halaman dihapus. Hanya selector `tbody td`
yang mengecilkan teks data; tidak ada pengecilan di luar data tabel.
Kolom berisi nilai berformat tetap (NISN, Tahun Lulus, Waktu Perubahan dan
Aksi) memakai penanda `data-history-field` yang sama pada header/sel. Lebarnya
mengikuti isi tanpa membungkus, bukan minimum 110px per kolom. Minimum tabel
2600px dihapus agar tidak memaksakan ruang kosong; overflow tetap di container.

Acuan Riwayat Ijazah dibaca dari source WSL `app/(dashboard)/riwayat_ijazah/page.jsx`
dan `components/logs/ToolbarLogActions.jsx`. Remake mengikuti tabel perbandingan
8 kelompok, pengubah/waktu, ekspor pilihan dan hapus log. Filter sumber yang
berisi label file upload tidak disalin: urutan waktu/NISN dan tanggal kalender
benar-benar memfilter waktu perubahan. Filter Alasan yang tidak terhubung pada
halaman sumber tidak ditambahkan sebagai kontrol kosong.

`models/history.js` menyimpan snapshot metadata tanpa file, kelompok kolom,
formatter waktu WIB, perbandingan dan fixture. Contoh nama sebelum/sesudah
tidak diberi tambahan keterangan di dalam nama. `DiplomasProvider.saveRecords`
memperbarui rows/history dalam satu state update; hanya edit metadata berbeda
yang menambah snapshot. Nama kelas disalin pada saat perubahan agar riwayat
tidak bergantung pada rename master berikutnya. PDF tidak disalin ke log.
Pembuatan UUID/waktu terjadi sebelum updater untuk aman pada Strict Mode.
`useDiplomaHistory` mengelola filter, pagination, seleksi, ekspor dan konfirmasi
hapus; `DiplomaHistoryView` hanya merender komponen bersama. Route
`/riwayat_ijazah` mengimpor melalui index publik modul.

Hapus log tidak mengubah rows/trash dan tidak mengembalikan nilai sebelumnya.
Tidak ada pencatatan edit tanpa perubahan atau PDF-only. Backend perlu transaksi
arsip/log, actor server, otorisasi/retensi dan idempotensi; state frontend ini
bukan audit permanen. Panduan: [Riwayat Ijazah](../panduan-menu/23-riwayat-ijazah.md).

### Arsip dan trash

Keterangan arsip dan trash memakai `diplomaDescriptionTone` pada model yang sama:
lengkap/aman/lunas/sudah diambil berwarna hijau, tanggungan/tunggakan/belum lunas
merah, belum/kurang/menunggu jingga. Teks kosong atau keterangan lain netral
abu-abu; warna tidak mengganti teks. Dropdown baris trash memakai `menuWidth`
164px pada RowActionMenu bersama agar Hapus Permanen satu baris, tetap dibatasi
lebar viewport oleh komponen bersama.

Editor pilihan memakai header tabel sebagai label visual satu kali. Kontrol
di dalam sel memiliki aria-label berisi nama field dan nomor baris, tanpa
label visual berulang. Form upload satuan tetap menampilkan label setiap field.
Kolom PDF Pengganti hanya menampilkan input file; nama PDF lama tidak diulang
di bawahnya. Tanpa pilihan file baru, controller tetap mempertahankan PDF lama.

Input file memakai skin modal bersama pada `styles/components/modal-theme.css`:
padding atas/bawah sama, line-height eksplisit dan tinggi menyesuaikan isi.
Aturan editor bersama tidak memaksa tinggi file seperti input teks, sehingga
tombol pemilih file tidak terpotong di bagian bawah.

Panel filter sempit mengikuti penataan otomatis DataToolbar bersama: dua
kontrol per baris, tahun berpasangan dengan keterangan. Tidak ada CSS filter
khusus diplomas; perbaikan tata letak berlaku juga pada modul lain.

| File | Peran |
| --- | --- |
| `app/(dashboard)/arsip_ijazah/page.jsx` | Route melalui index publik modul |
| `modules/diplomas/models/diplomas.js` | Metadata form/header Excel, default, validasi |
| `controllers/DiplomasProvider.jsx` | Record dan soft-trash dalam state portal |
| `models/examples.js` | Fixture 12 aktif/6 trash dan generator PDF DUMMY |
| `controllers/useDiplomasController.js` | Filter/pilihan/dialog, validasi sebelum mutasi, PDF/ZIP/Excel |
| `views/DiplomasView.jsx` | Tabel, toolbar, form satuan/batch/edit dan konfirmasi |
| `styles/diplomas.css` | Lebar tabel serta editor; warna/radius mengikuti token bersama |

Model tidak membaca UI/API. Controller memakai MasterData, PreviewSession,
useFeedback, useRowSelection dan usePageSearch. Form memakai ClearableInput dan
select dengan token bersama. ExcelJS/JSZip/pdf-lib adalah dependensi yang sudah
ada; tidak mengganti framework. Provider di layout dashboard mempertahankan
state selama navigasi; dibersihkan saat portal unmount/reload.

PDF diperiksa melalui pdf-lib sebelum simpan. Batch membaca sheet pertama dan
header template persis, mencari nama/path PDF di ZIP, membatasi file 1 MB dan
memvalidasi seluruh baris sebelum setRows. Ini belum hardening importer server:
batas total ZIP, batas jumlah baris, streaming/decompression budget, verifikasi
otorisasi server dan idempotensi harus dirancang pada tahap backend. Penghapusan
hanya state lokal. Route `/trash_ijazah` memakai `DiplomasView trash` dan
controller yang sama dengan arsip untuk filter/seleksi/tabel; aksi dibatasi
menjadi pulihkan/hapus permanen. Pemulihan memeriksa konflik nomor aktif dan
antar pilihan sebelum mutasi seluruh batch; tanggal dihapus disetel pada
hapus lunak dan dikosongkan setelah pulih. Hapus permanen melepas record,
bukan menghapus file fisik di server. Semua batas pratinjau
harus dijelaskan sebelum integrasi produksi.

Panduan: [Arsip Ijazah](../panduan-menu/21-arsip-ijazah.md).
[Trash Ijazah](../panduan-menu/22-trash-ijazah.md) memakai provider yang sama.
Fixture diinisialisasi sekali per mount. PDF dibuat asinkron di browser;
hasil hanya melengkapi file kosong pada record yang masih ada, sehingga tidak
menghidupkan kembali record terhapus atau menimpa PDF pengganti. Cleanup effect
mengabaikan hasil ketika provider sudah dilepas.
Hasil pemeriksaan dicatat pada riwayat perubahan, bukan dianggap berhasil
berdasarkan pemeriksaan visual source saja.
