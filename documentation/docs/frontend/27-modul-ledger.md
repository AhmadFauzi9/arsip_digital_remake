---
title: 27. Modul ledger
sidebar_position: 27
---

## Acuan dan struktur

Cetak Raport kini menggunakan renderer, pipeline cetak dan dialog yang sama.
`components/ReportPreviewDialog.jsx` dipakai LedgerDialog serta modul
[Cetak Raport](28-modul-report-printing.md); tidak ada salinan markup raport.

Acuan dibaca langsung dari RADISTER lokal: app/leger/page.jsx, lib/masterData.js,
lib/legerExcel.js, components/import/ImportDknModal.jsx, serta
components/raport/PrintableRaport.jsx. Implementasi awal hanya rekap dasar;
revisi menambahkan tabel inline, dua tab, data pendukung, statistik/ranking,
Simpan, Impor DKN dan pratinjau raport. Warna, toolbar, filter dan modal tetap
mengikuti komponen remake, bukan CSS RADISTER.

| File pada frontend/src | Tanggung jawab |
| --- | --- |
| modules/ledger/models/ledger.js | Scope wali, rekap sent-only, statistik/ranking, definisi/validasi data pendukung, kunci dan laporan |
| modules/ledger/models/ledgerDkn.js | ExcelJS DKN, header UH/STS atau nilai akhir, metadata dan identitas; rencana perubahan atomik |
| modules/ledger/models/studentReport.js | Adapter ID/nilai/pendukung ke props renderer RADISTER |
| modules/ledger/models/reportFormatting.js, terbilang.js | Statistik/format kepribadian dan terbilang untuk renderer |
| modules/ledger/components/PrintableRaport.jsx | Renderer RADISTER lokal; body markup dipertahankan, import diarahkan ke helper remake |
| modules/ledger/controllers/reportPrint.js | Pengukuran A4, skala dan kesiapan gambar dari RADISTER |
| modules/ledger/controllers/useLedgerController.js | Kelas, filter, tab, pagination, blur/Enter, impor, simpan, kunci dan output |
| modules/ledger/controllers/ledgerOutput.js | Workbook, data pendukung dan HTML cetak per siswa |
| modules/ledger/components/LedgerCell.jsx | Draft lokal input lalu validasi/mutasi pada blur/Enter |
| modules/ledger/components/LedgerTable.jsx | Header dua tingkat, kolom tetap dan editor nilai/pendukung |
| modules/ledger/components/LedgerDialog.jsx | Impor, konfirmasi kunci dan pratinjau raport |
| modules/ledger/components/StudentReportPreview.jsx | Wrapper renderer yang dipakai identik untuk preview dan print |
| modules/ledger/views/LedgerView.jsx | Header informasi, toolbar, tab dan tabel |
| modules/grade-submissions/controllers/GradeSubmissionsProvider.jsx | Sumber state nilai/koreksi/pendukung/kunci dan pemeriksaan mutasi |
| app/(dashboard)/leger/page.jsx | Route melalui index publik |

## Sumber dan aturan

Sumber siswa StudentRecordsProvider, mapel/tugas SubjectTeachersProvider dan
wali/periode MasterDataProvider. Tidak ada salinan biodata. Scope membaca ID guru,
tahun dan kelas wali; peran saja tidak cukup. Katalog Hak Akses tersedia, tetapi
izin granular shell belum ditegakkan menyeluruh; pemeriksaan peran/kelas/akun
pada provider tetap berlaku. Tidak ada server/autentikasi nyata.

Tahun/semester mengikuti periode aktif. ClassSectionFilters dan helper kelas
bersama dipakai; tepat satu kelas/bagian dipilih. Katalog aktif tetap urutan
master. Snapshot sent dengan roster cocok dan tugas tunggal memasok nilai sumber.
Draft tidak menimpa sent. Koreksi mengungguli sumber; kosong menghapus override.
Nilai ditampilkan bulat seperti subjectGrade RADISTER. Statistik menggunakan
jumlah seluruh nilai terisi dan rata-rata jumlah dibagi jumlah semua mapel aktif,
dibulatkan walaupun belum lengkap. Ranking dihitung pada seluruh roster sebelum
filter/pagination, total menurun lalu rerata; seri stabil menurut roster.

State ledgers di provider yang sama dikunci dengan JSON tahun/semester/classId:
corrections, support per ID siswa, locked, version, fingerprint, savedFingerprint,
period, at/by. Dukungan key/label/tipe/batas berada di LEDGER_SUPPORT dan dipakai
ulang tabel, validasi serta output. Angka absensi menerima kosong/0–999; keterangan
akhlak dan predikat divalidasi. Perubahan sel sudah di memori; save hanya memberi
checkpoint savedFingerprint. lock juga menyimpan fingerprint yang diperiksa.

ledgerContext membentuk token revision/version/fingerprint/period. Mutasi menolak
token lama, konteks berubah, peran/akun di luar scope, atau kunci. Perubahan roster,
katalog/tugas setelah kunci ditandai stale. Setor Nilai memeriksa kunci yang sama
pada contextFor serta commit, termasuk dialog yang sudah terbuka. Registry referensi
menahan penghapusan kelas/tahun yang dipakai koreksi/pendukung/kunci selama sesi.

## DKN dan keluaran

Template UH/STS memakai writeGradeWorkbook bersama. Bila belum ada satu tugas
mapel, template Admin memakai teacherId 0, bukan membuat guru/penugasan palsu.
Impor leger membaca kelas/mapel/periode bila metadata tersedia dan memeriksa nama/
NIS unik. Header lama seperti NAMA/INDUK/N.R diterima. Tanpa NIS, fallback nama
hanya jika unik pada kelas. Formula sumber tidak dianggap angka; UH/STS dihitung
ulang dan contoh bertanda DATA CONTOH ditolak. Kesalahan satu baris menolak batch.
DKN lama tanpa metadata mapel mengandalkan pilihan Admin. Hasil impor merupakan
koreksi nilai akhir, tidak menyamar sebagai kiriman guru/UH sumber.

ledgerReport menyediakan data nilai Excel termasuk Kelas/Jumlah/Rata-rata/Rank;
lembar tambahan menyertakan data pendukung/Periode. Workbook belum identik format
RDM RADISTER. radisterReportProps mengubah record leger menjadi props
PrintableRaport: grades per ID, data pengembangan diri, akhlak, absensi, wali
dan orang tua. Parent subject-mulok dipetakan ke kelompok Mulok. Nilai 0/kosong
dipisahkan. Terbilang diadopsi dari lib/terbilang.js, format A–D kepribadian dan
warna bawah KKM mengikuti helper RADISTER. Data sekolah yang belum ada memakai
tempat kosong; tidak membaca konfigurasi privat atau API aplikasi sumber.

Body komponen PrintableRaport.jsx sama dengan source lokal RADISTER pada saat
adaptasi (import saja disesuaikan). Source lib/raportPrint.js juga diadopsi untuk
mengukur setiap lembar pada lebar 186mm dan menentukan skala A4 portrait.
Preview merender snapshot hasil filter pada iframe terpisah per siswa. Komponen
PrintableRaport disalin dari RADISTER (body JSX sama; import diarahkan ke helper
remake). Blok laporan globals.css dari komentar Use the printable A4 width sampai
akhir aturan print disalin ke modules/ledger/styles/radister-paper.css. Konfigurasi
Tailwind laporan disalin ke tailwind.report.config.cjs, dengan content hanya
PrintableRaport.jsx. Perintah pnpm --dir frontend run build:report menghasilkan
public/reports/radister.css. Build frontend menjalankan langkah ini otomatis;
perubahan source layout/CSS harus membangkitkan stylesheet lagi. Tidak mengganti
versi Tailwind/Next/React aplikasi.

Setiap iframe hanya memuat radister.css dan komponen laporan, tanpa CSS shell,
modal, tabel atau font override remake. Wrapper body mengikuti padding pratinjau
RADISTER 24px dan slate-100. CSS ledger-report.css hanya mengatur frame/modal,
bukan font, ukuran kolom atau aturan kertas. Pada layar sempit kertas bergulir
lokal agar proporsi tetap. Navigasi siswa tetap pada FormDialog bersama.

Cetak tidak lagi memakai createPrintDocument yang menyuntikkan font Rubik dan
CSS tabel SI-MATSAMA. Dokumen print kosong hanya memuat radister.css serta clone
print-container dari iframe yang sama. Pemisah memakai print-page-break asli.
Helper reportPrint.js disalin dari RADISTER; perubahan integrasi hanya ownerDocument
agar pengukuran, font dan area 186mm memakai dokumen iframe, bukan halaman induk.
Margin A4 10mm/12mm dan zoom hasil ukur mengikuti CSS asli. Mode baris mencetak
siswa aktif; mode toolbar mencetak semua hasil filter. Tidak merakit layout HTML
kedua. React tetap meng-escape data sebelum clone DOM.

Ringkasan kelas/periode/kelengkapan berulang dihapus dari view. Status kunci
ditulis sekali pada header tabel sebagai Nilai dapat diedit atau Nilai dikunci,
dengan InfoHint penjelasan. Kelengkapan tetap pada filter dan validasi lock.

UI memakai DataToolbar, ActionToolbar, ClassSectionFilters, FilterSelect,
RowActionMenu, ClearableInput, FormDialog, PageSizeSelect/Pagination, InfoHint,
useFeedback dan token radius/tabel. Aksi per baris tetap dropdown sesuai aturan
remake. Sticky identitas/aksi dan header serta scroll lokal menjaga tabel lebar.

## Batas frontend dan pemeriksaan

models/ledgerExamples.js membentuk fixture deterministik pada periode awal bersama
(DEFAULT_ACADEMIC_YEAR, sekarang 2027/2028 Ganjil) kelas
class-1 (VII A). createStudentExamples pada master menambahkan 20 identitas
fiktif, sehingga VII A memiliki 22 siswa, total siswa aktif contoh menjadi 32.
ID/NIS/NISN dan nomor absen unik; 12 identitas lama tetap dipertahankan.
createLedgerExamples dijalankan sekali sebagai initializer state ledgers,
berisi koreksi nilai semua mapel aktif dan data pendukung. Profil tinggi/sedang/
remidi dengan variasi per mapel memperlihatkan ranking dan filter KKM.
Tidak membuat penugasan atau snapshot sent palsu; Setor Nilai tidak dianggap
sudah dikirim. Kelas/periode lain tetap tanpa seed nilai. State example memberi
penanda Data dummy pada caption, dan tidak ada effect yang mengisi ulang hasil
edit. Reload/provider baru mengembalikan contoh; penambahan mapel/siswa sesudah
inisialisasi tidak diberi nilai otomatis.

Tabel nilai memakai colgroup dan table-layout fixed: No 32px, NIS 68px, Nama
190px, L/P 32px, Kelas 44px, setiap mapel 44px, Jumlah 56px, Rata-rata 64px,
Rank 44px dan Aksi 42px. Lebar dasar 572px ditambah 44px per mapel, minimal
selebar container. Header kelompok 24px dan header kode tegak minimum 44px (total aktual sekitar 72px), bukan
100px. Sel input/silang dipadatkan agar angka tiga digit tetap terbaca tanpa
memperlebar kolom.
Tab pendukung juga memakai colgroup/table-layout fixed. Lebar tiap field berada
pada metadata LEDGER_SUPPORT: kegiatan 130px, predikat 44px, masing-masing
akhlak 116px, masing-masing absensi 44px dan catatan 180px. Total dasar 1242px,
minimal selebar container. Identitas, typography 11px, baris 36px, editor 28px,
dan tombol silang memakai aturan CSS bersama kedua tab. Header pendukung dua
baris sekitar 48px. Input/select transparan menyerupai sel spreadsheet RADISTER;
border/halo fokus tetap mengikuti token global. Teks kegiatan/catatan rata kiri
dan tooltip menampilkan isi panjang, angka/predikat di tengah. Dropdown akhlak
berubah langsung; teks/angka diterapkan pada blur/Enter dengan validasi provider.
Ini mempertahankan validasi remake, bukan menyalin penulisan API RADISTER.
Ketika seluruh kolom tidak muat, scroll tetap lokal pada tabel.

Header statistik memakai pembungkus label selebar sel dan lebar yang cukup
untuk teks beserta padding/border. Jumlah dan Rank tidak melintasi garis kolom;
Rata-rata mendapat ruang satu baris. Overflow header dibatasi di sel, termasuk
saat berdekatan dengan Aksi sticky. Ukuran mapel/input dan aturan hitung tetap.

Seluruh header kedua tab memakai pembungkus satu baris tanpa pemecahan kata,
termasuk header kelompok/kepribadian. Kode mapel tegak yang panjang dibatasi
dan nama lengkap tetap lewat tooltip. Identitas memakai ledger-cell-text dengan
ellipsis dan tooltip NIS/nama/kelas. Semua sel/editor dibatasi lebar kolom.
Typography tabel ditetapkan 11px dengan selector khusus agar aturan kepadatan
dashboard 12px tidak menimpanya. Padding header dikunci 4px dengan selector
khusus tabel Leger agar stylesheet menu lain yang sudah dimuat tidak mengambil
ruang teks. Rata-rata 64px memuat kata utuh beserta padding/border. Aturan
tersebut hanya untuk Leger; struktur header kelompok tetap dua tingkat.

Lebar identitas/statistik berada sekali dalam konfigurasi LedgerTable; jumlah
lebar minimum dihitung dari kolom yang benar-benar dirender dan metadata
LEDGER_SUPPORT. Nama Siswa menampung ruang sisa (minimal 190px). Kolom No/NIS
tetap tepat 32/68px saat container melebar sehingga offset sticky 0/32/100px
tidak tumpang tindih. Sebelumnya peregangan semua kolom membuat offset sticky
tidak cocok dengan lebar aktual. Border/warna tetap memakai token bersama,
dropdown aksi tetap portal dan isi panjang tidak melebarkan tabel.

Kop, tanggal, kepala, tanda tangan dan aturan kelengkapan membaca
[ReportSettingsProvider](29-modul-report-settings.md) melalui dialog bersama.
Belum ada status wali online atau blokir Admin ketika wali online seperti RADISTER;
pratinjau satu sesi belum memiliki presence. Roster historis, audit server,
transaksi/idempotensi dan penerbitan/pembaruan PDF
setelah kunci ulang belum dibuat. Nilai/kunci hilang saat reload/logout/ganti akun.
Data pendukung belum menjadi syarat kunci nilai; sebelum cetak, kewajiban
pendukung mengikuti Pengaturan Raport.

Jalankan verify-ledger.mjs, verify-grade-submissions.mjs, verify-class-filters.mjs,
verify-navigation.mjs, lint/build frontend dan build dokumentasi. Harness di script
menggunakan hook deterministik untuk menjalankan fungsi mutasi provider asli tanpa
menambahkan endpoint/kontrol uji pada aplikasi. Browser memeriksa input inline,
tab pendukung, statistik, impor, simpan, kunci, ekspor, pratinjau/cetak dan ukuran
sempit. Catatan perubahan menyimpan bukti serta batas pemeriksaan aktual.
