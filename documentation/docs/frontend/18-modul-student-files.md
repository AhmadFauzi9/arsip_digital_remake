---
title: 18. Modul student-files dan acuan SI-MATSAMA
sidebar_position: 18
---

## Ruang lingkup

Label toolbar Berkas Siswa/Arsip disingkat menjadi Download ZIP, Cetak Tabel
dan Hapus Semua Data. ActionToolbar memakai label yang sama untuk tooltip,
aria-label serta kebab. Cakupan tetap: ZIP kelas, cetak halaman terlihat dan
hapus seluruh data kelas yang dipilih; konfirmasi controller tetap menjelaskan.

Log Upload memakai route riwayat, UploadLogsView, useUploadLogs dan model
uploadLogs pada modul yang sama. Store root menyimpan logs/setLogs, fixture 12
log dan catatan commitUpload. Model memfilter kalender/status/query dan sort;
controller mengelola pagination/pilihan/detail/ekspor melalui ExcelJS. Semua
komponen tabel/filter/toolbar/modal dipakai bersama. Sumber WSL riwayat/page.jsx
menjadi acuan kolom/status/filter dan batas hapus log. Detail pratinjau hanya
menampilkan metadata lokal; polling, retry, recovery dan hapus server belum dibuat.

Frontend halaman aktif Berkas Siswa dibuat berdasarkan source WSL Ubuntu
`/home/jipau/arsip-digital`, diperiksa pada 23 Desember 2026. Salinan lama di
drive D berbeda dan tidak menjadi acuan. Backend sumber hanya dibaca untuk
memastikan arti tindakan; backend Go/MySQL pada remake belum diaktifkan.

Panduan pengguna: [Arsip Berkas Siswa](../panduan-menu/18-arsip-berkas-siswa.md).

## Rencana backend: idempotensi dan pemulihan otomatis

Route `/berkas_siswa/proses` kini membuka FileMonitoringView sebagai halaman
catatan rancangan, bukan dashboard proses aktif. RECOVERY_PLAN/RECOVERY_STATES
berada pada models/monitoringPlan.js; view memakai kartu/token bersama dan CSS
responsif file-monitoring.css. Sidebar membuka route untuk Admin/Superuser,
dengan pemeriksaan peran juga pada view. Tidak ada API, polling atau mutasi.
Tautan dokumentasi memakai situs Docusaurus lokal port 3003 dan memberi petunjuk
menjalankannya. Dokumentasi ini tetap sumber uraian lengkapnya.

Keputusan pengguna 25 Desember 2026: alur yang ditangani manual lewat Pemantauan
Berkas SI-MATSAMA dipindahkan menjadi penanganan sistem. Acuan kebutuhan utama
dan contoh operasional berada di [panduan Berkas Siswa](../panduan-menu/18-arsip-berkas-siswa.md#catatan-rencana-pemulihan-berkas-otomatis-oleh-sistem).
Catatan sumber berasal dari pengguna, belum verifikasi runtime atau audit
implementasi idempotensi RADISTER. Bagian ini adalah rancangan backend berikutnya.

1. **Identitas operasi persisten.** Satu tindakan bisnis memiliki operation ID
   dan idempotency key yang dipertahankan untuk retry. Scope mencakup pelaku,
   jenis operasi dan target; fingerprint payload/file disimpan. Key yang sama
   dengan payload berbeda ditolak sebagai konflik. Key yang sama dengan payload
   sama mengembalikan operasi/hasil terdahulu, bukan membuat job baru.
2. **Pencatatan tahap dan antrean tahan restart.** Simpan operasi, tahap,
   referensi siswa/file, hasil storage, metadata, cleanup dan audit di database.
   Gunakan transaksi/outbox untuk perubahan metadata dan penjadwalan worker.
   Storage dan database tidak dianggap sebagai satu transaksi atomik: setiap
   efek eksternal memerlukan pemeriksaan hasil serta langkah lanjutan/kompensasi.
3. **Eksekusi ulang yang aman.** Worker mengklaim pekerjaan dengan lease/lock,
   versi/fencing atau pemeriksaan status bersyarat. At-least-once delivery tetap
   harus menghasilkan satu perubahan logis; jangan menjanjikan exactly-once
   untuk seluruh layanan. Restart/lease kedaluwarsa tidak boleh membuat worker
   lama menimpa hasil worker baru. Serialisasi konflik per siswa/slot/versi file.
4. **Rekonsiliasi sebelum mengulang.** Setelah timeout, baca storage dan metadata
   untuk menentukan apakah tahap sudah selesai. Gunakan identitas objek/versi
   dan checksum; jangan mengandalkan nama file saja. Hasil belum pasti tetap
   berstatus belum pasti sampai diperiksa, bukan sukses/gagal yang ditebak.
5. **Retry terjadwal.** Gangguan sementara memakai backoff, jitter, batas
   percobaan dan jadwal berikutnya. Pengulangan melanjutkan operasi yang sama.
   Kesalahan permanen, konflik kepemilikan/referensi dan hasil ambigu dihentikan
   untuk pemeriksaan. Batas habis menghasilkan eskalasi yang dapat ditelusuri.
6. **Cleanup terpisah.** Commit file baru tidak dibatalkan hanya karena cleanup
   tertunda. Sebelum hapus file lama, periksa tidak ada referensi aktif/arsip/
   restore yang memakainya, termasuk konflik perubahan saat pemeriksaan.
   Simpan ID/versi objek yang akan dihapus; jangan menghapus berdasarkan nama.
7. **Pemindahan dan restore.** Catat lokasi asal/tujuan, tahap dan hasil yang
   terverifikasi. Sistem memutuskan lanjut/kompensasi berdasarkan state persisten.
   Pemulihan lokasi tidak otomatis mengulang perintah awal seperti hapus atau
   arsip bila prasyarat bisnis berubah. Aksi baru yang membutuhkan keputusan
   eksplisit tetap meminta otorisasi, bukan disamakan dengan retry teknis.
8. **Status dan izin dari backend.** UI membaca operation ID, status utama,
   status cleanup/recovery, attempts, next attempt dan allowed actions. API
   memeriksa ulang izin/prasyarat saat tindakan diminta. Log dan data diagnostik
   global hanya untuk Admin/Superuser; pengguna lain hanya operasi miliknya.
   Retensi idempotency key/job/audit harus cukup untuk jendela retry/recovery,
   dan tidak boleh dihapus ketika masih dipakai pekerjaan berjalan.
9. **Kesehatan worker.** Heartbeat, pekerjaan macet, lease kedaluwarsa, retry
   habis dan antrean tertunda menghasilkan peringatan sistem. Polling frontend
   bukan scheduler dan tidak menggantikan worker. Status dijadwalkan tetap
   dibedakan dari selesai; proses yang perlu intervensi memberi alasan spesifik.

Kriteria penerimaan tahap backend: klik ganda, retry setelah respons hilang,
crash sebelum/sesudah efek storage, worker restart/bersamaan, cleanup tertunda,
file masih direferensikan, restore sebagian dan konflik payload diuji tanpa
duplikasi atau kehilangan file. Uji izin lintas akun, key reuse, hasil yang
belum pasti serta pemulihan setelah worker mati. Pemeriksaan tersebut masih
rencana; tidak ada backend/worker atau tes integrasi yang dibuat pada perubahan ini.

## Pemetaan fitur sumber

| Acuan aktif | Hasil di remake |
| --- | --- |
| `app/(dashboard)/berkas_siswa/BerkasSiswaClientPage.jsx` | Tabel dua header, 11 kolom efektif, filter dan konteks kelas/wali/tahun; pencarian pada navbar |
| `components/berkas_siswa/ToolbarBerkasSiswaAction.jsx` | Tambah siswa melalui modal, arsip kelas 9, kenaikan tingkat 8/7, ZIP, cetak, hapus kelas; impor sumber ditiadakan atas permintaan pengguna |
| `components/berkas_siswa/ActionButtonsBerkasSiswa.jsx` | Tiga lihat file, Edit & Upload, Download, Hapus; tidak menambah aksi lain |
| `components/berkas_siswa/uploadBerkasSiswaFormModal.jsx` | Tambah dengan pemilihan Master Siswa, empat mode ijazah, KK, 11 keterangan, batas 1 MB, overwrite, panduan kompres |
| `utils/berkasSiswaActionHandler.js` dan handler backend sumber | Hapus lunak record berkas; hapus kelas tidak dibatasi filter tahun; urutan arsip 9 → naik 8 → naik 7 |

Sidik SHA256 empat file utama pada waktu pemeriksaan:

```text
BerkasSiswaClientPage.jsx
36bf3ac05cf58bb984f738442c713827c5bfe67d3b0849da6739827e1cdfb723
ToolbarBerkasSiswaAction.jsx
2d8c0220168e01dcc70d1e1586dd2a9c2d851abd0814978325ae2dfa11d2e835
ActionButtonsBerkasSiswa.jsx
70634714686ca4addc30d095d6002ef7b8f707488354ade597c7bef10409efdb
uploadBerkasSiswaFormModal.jsx
3d8b4de0df982d3ae66792aafbf628316e557681e1716b9b8b4da7e495f7e5a6
```

Pemeriksaan ulang sumber menggantikan snapshot pengalihan `/master_siswa` yang
dicatat sebelumnya. Callback `handleAddSiswa` sekarang membuka form dengan
MasterStudentSelect; `handleOpenUploadBatch` memeriksa tingkat lalu membuka impor.
Remake mempertahankan modal Tambah di header. Atas instruksi terbaru pengguna,
impor di Berkas Siswa dihapus: biodata berasal dari Master Data Siswa dan impor
cukup dilakukan di menu Data Siswa. Tombol, modal, handler, model workbook dan
dependensi xlsx khusus impor berkas telah dihapus. Tidak menambah ekspor.
Empat gambar tutorial disalin dari aset publik sumber; tidak menyalin data siswa
atau file arsip sebenarnya.

## Penyesuaian dengan aturan remake

Atas permintaan pengguna, tabel ditambah kolom checkbox (12 kolom efektif),
pilih semua halaman dan status indeterminate. Baris terpilih memakai is-selected
dari tema tabel bersama. `hooks/useRowSelection.js` dipakai Berkas Siswa dan
Data Siswa untuk mengelola pilihan satu baris/halaman serta membersihkan ID yang
tidak lagi tersedia. Pilihan bertahan antarfilter/pagination; belum mengubah
cakupan toolbar kelas atau menambahkan aksi massal baru. Header kosong memakai
colSpan 12; cetak tetap checklist tanpa checkbox.

Warna, radius, font, toolbar, dropdown aksi, validasi/modal dan toast memakai
komponen bersama aplikasi ini. Tambah berada di kanan header dan jumlah tampilan
diulang pada footer sesuai aturan tetap proyek. Tabel tetap tabel pada ponsel;
area tabel dapat digeser, area filter tidak.

Metadata unggah memakai StaticField karena siswa terhubung ke Master Data Siswa.
Form sumber menampilkan input, tetapi backend sumber menolak perubahan identitas
terhubung. Remake menampilkan aturan efektif tersebut secara langsung, tanpa
input yang seolah dapat disimpan. Format identitas untuk unggah (NISN 10 digit,
Induk, Nama maksimal 50 karakter, kelas/tahun valid) mengikuti arsip sumber,
bukan kebijakan wajib/opsional biodata Buku Induk.

Tidak ada klaim kesamaan backend atau pembandingan piksel dengan UI sumber yang
sedang berjalan. Acuan diperiksa melalui kode, CSS dan handler sumber. Antrean,
polling, retry job, penyimpanan cloud, pemulihan dari Sampah serta halaman arsip,
riwayat dan monitor belum diimplementasikan dalam pekerjaan frontend ini.

## Struktur dan alur dependensi

| File di `frontend/src/` | Tanggung jawab |
| --- | --- |
| `app/(dashboard)/berkas_siswa/page.jsx`, `[tingkat]/page.jsx` | Routing tipis ke API publik modul; tingkat `kelas_7/8/9` |
| `modules/student-files/models/studentFiles.js` | Empat mode, keterangan, filter/sort, validasi dan rencana kenaikan seluruh tingkat |
| `modules/student-files/models/fileDownloads.js` | Validasi file, penggabungan PDF/gambar, daftar unduhan dan ZIP |
| `modules/student-files/controllers/StudentFilesStore.jsx` | State root berkas per studentId, status active/archived/trash |
| `modules/student-files/controllers/useStudentFiles.js` | Interaksi, validasi sebelum mutasi, konfirmasi, pencarian navbar, peran dan transaksi pratinjau |
| `modules/student-files/controllers/printStudentFiles.js` | Checklist SI-MATSAMA: kop, konteks kelas/wali, tabel delapan kolom, badge dan tanda tangan; halaman terlihat dan nomor pagination |
| `utils/printDocument.js` | CSS laporan, kop sekolah dan iframe cetak bersama Kleper; data melalui textContent, cleanup afterprint/fallback 60 detik |
| `modules/student-files/components/` | Tabel, form unggah, konfirmasi dan tutorial; hanya merender state/callback |
| `modules/student-files/views/StudentFilesView.jsx` | Komposisi halaman menggunakan komponen bersama |
| `modules/shell/controllers/usePageSearch.js` | Pendaftaran sementara pencarian kontekstual; cleanup mengembalikan pencarian halaman |
| `utils/blobDownload.js` | Mengunduh Blob lokal tanpa ketergantungan fitur |

Unduhan workbook lama juga memakai downloadBlob agar pembuatan URL/elemen unduh
tidak diduplikasi; penamaan Excel tetap. Ikon Download memakai glyph lokal
Font Awesome karena aset fallback `download-green.svg` tidak tersedia.

Root StudentFilesStoreProvider berada di bawah StudentRecordsProvider.
Record yang ditambah lewat pemilihan master merujuk studentId, sehingga identitas,
kelas dan akun tetap satu sumber dengan Data Siswa. Fixture awal memiliki record
berkas contoh, sedangkan siswa baru belum masuk daftar berkas sebelum ditambahkan.
Tidak ada jalur impor yang membuat record berkas tanpa tautan master.
Pembacaan snapshot `entry.record` tetap kompatibel dengan record sementara yang
telah dibuat sebelum penghapusan impor; menghapus tombol tidak menghapus record
tersebut dari tab yang masih terbuka. Reload mengembalikan fixture awal.
Duplikasi penambahan diperiksa terhadap record aktif/arsip/sampah.
File menggunakan
objek File lokal; tidak memakai flag palsu yang mengaku punya file. Saat kenaikan,
kelas siswa bersama berubah, tahun berkas menjadi tahun tujuan dan tahun masuk
biodata tetap. State arsip/sampah tidak menghapus identitas Data Siswa.

DataToolbar mendukung halaman tanpa pencarian tabel melalui `data-has-search`.
Lebar pencarian yang dicadangkan menjadi nol; algoritme filter responsif bersama
tetap digunakan. Tidak ada salinan algoritme toolbar di modul.

Dependensi tambahan eksplisit: **pdf-lib 1.17.1** untuk PDF dan **jszip 3.10.1**
untuk ZIP. Parser xlsx khusus impor berkas dihapus; impor menu lain tetap memakai
ExcelJS yang sudah ada. Next.js/React tidak diganti. Acuan API:
[pdf-lib](https://pdf-lib.js.org/) dan
[JSZip generateAsync](https://stuk.github.io/jszip/documentation/api_jszip/generate_async.html).
File ijazah gabungan satu sumber dideduplikasi berdasarkan objek File yang sama.
PDF terpisah disatukan sesuai urutan depan/belakang; JPG/PNG menjadi halaman A4.
KK tetap file aslinya. Proses berjalan di browser, bukan layanan konversi.

## Verifikasi

Gunakan akun admin dummy dan file PDF/gambar contoh, bukan dokumen pribadi.

1. Periksa 4 mode, 11 keterangan, pencarian navbar dan Tambah Siswa.
   Tambah memerlukan pilihan master; identitas otomatis, pilihan reset saat kelas/
   tahun berubah, dan upsert tidak menggandakan record. Daftar pratinjau hanya
   memiliki relasi kelas tahun aktif, belum roster historis.
2. Pastikan Impor Excel tidak muncul pada toolbar desktop maupun kebab ponsel.
   Impor Data Siswa tetap tersedia pada menu asalnya.
3. Unggah satu sisi pada mode pasangan: harus ditolak. Unggah dua sisi/utuh dan
   KK, periksa centang, lihat tab Blob, overwrite Batal/Timpa dan unduh byte nyata.
4. Periksa ZIP per kelas dan isi PDF gabungan; file utuh tidak digandakan.
5. Pilih kelas/tahun, cetak halaman terlihat. Coba naik sebelum arsip kelas 9,
   kemudian arsip seluruh bagian 9 dan naik seluruh tingkat 8 serta 7.
6. Periksa validasi format/batas file, tutorial kompres dan dialog berlapis.
7. Periksa 320/390/768/1024/1440px, peran tanpa tindakan Admin dan pencarian
   navbar normal pada halaman lain.

Hasil pemeriksaan yang benar-benar dijalankan dicatat pada
[riwayat perubahan](../catatan/01-riwayat-perubahan.md). Build/lint tidak membuktikan
integrasi server, hasil cetak fisik atau tampilan semua jenis dokumen pengguna.

## Arsip Tersimpan (25 Desember 2026)

### Sampah Berkas

Dropdown aksi baris Sampah memakai menuWidth 152px agar sesuai dua labelnya.
Daftar berkas aktif/arsip tetap 196px untuk label lihat dokumen yang lebih panjang.

Ikon Pulihkan memakai glyph rotate-left dari font lokal. Fallback undo-green.svg
yang tidak tersedia di public dihapus dari resolver bersama agar dropdown
menampilkan ikon, sama seperti toolbar yang memakai font secara eksplisit.

Route `/berkas_siswa/trash_berkas_siswa` mengimpor TrashFilesView publik, yang
memakai StudentFilesView dengan trashMode. Model membaca snapshot trash dan
controller menyaring status trash pada store bersama. Toolbar mengikuti sumber
`components/trash_berkas_siswa/ToolbarTrashBerkasSiswaActions.jsx`: pulihkan dan
hapus permanen pilihan; menu baris memakai aksi yang sama. Mode sampah tidak
menyediakan edit/upload, ZIP atau cetak. Akses tampilan serta mutasi diperiksa
untuk Admin/Superuser. Konfirmasi memeriksa status trash terkini sebelum mutasi.
Restore mengubah state active dan menyediakan record snapshot untuk fixture
tanpa master. Hapus permanen menghapus entry, tidak memanggil mutasi students.
createTrashExamples membuat enam snapshot dengan ID/Induk/NISN terpisah dari
arsip/aktif. PDF dummy menggunakan generator contoh yang sama. Tabel/filter/
pagination selalu dirender meski kosong. Pengamanan ini hanya simulasi frontend.

`models/archiveExamples.js` menyediakan 12 snapshot dummy dengan ID terpisah,
dua tahun dan dua kelas, digabung pada initial state StudentFilesStoreProvider.
Tidak membuat akun/record master. createArchiveExampleFiles membuat PDF lokal
bertanda DUMMY dengan pdf-lib sesuai keterangan. Provider menyiapkan objek File
setelah mount, tanpa mengganti file yang sudah ada. Indikator file tetap membaca
objek File nyata, bukan menebak dari keterangan pada renderer tabel.
Penanda data dummy tampil pada halaman arsip. Filter/pagination memakai alur yang
sama dengan arsip hasil tindakan kelas 9.

Penyesuaian terbaru: indeks kartu tahun diganti daftar langsung melalui
StudentFilesView archiveMode. Tabel, filter, pagination dan toolbar ZIP/cetak
tetap tampil saat data kosong. archiveMode membatasi record berstatus archived
tanpa mewajibkan satu tahun; archiveYear tetap dipakai route khusus tahun.
Filter tahun dapat diubah pada indeks. Fixture arsip berisi 12 snapshot dummy
yang dijelaskan di atas; perubahan layout tidak membuat salinan fixture tambahan.

Acuan WSL: `app/(dashboard)/berkas_siswa/arsip/page.jsx` menampilkan kartu tahun;
`arsip/[tahun]/page.jsx` memakai BerkasSiswaClientPage readOnly. Remake menyediakan
StoredFilesView untuk indeks dan StudentFilesView dengan archiveYear untuk tabel.
Hook/model/tabel/unduhan/cetak dipakai ulang. Controller readOnly membatasi mutasi
dan hanya menerima ZIP/cetak pada aksi kelas. Snapshot record dan nama kelas
dibaca untuk arsip, sementara status archived disaring per tahun. Arsip lama
tanpa snapshot memakai data yang tersedia; tidak merekonstruksi sejarah palsu.

Route statis arsip mendahului route tingkat; tahun mendukung slash terenkode dan
format dash, menolak tahun tidak berurutan. Sidebar dan pencarian menu membuka
indeks arsip. Tidak ada API/backend baru atau mekanisme restore. Rencana halaman
arsip yang disebut belum tersedia pada catatan lama kini digantikan bagian ini.
