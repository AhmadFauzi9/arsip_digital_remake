---
title: 19. Modul student-reports
sidebar_position: 19
---

# Modul `student-reports`

Panduan pengguna: [Arsip Raport Semester](../panduan-menu/19-arsip-raport-semester.md).

## Kondisi frontend

Raport STS memakai SemesterReportsView dengan reportType sts. Judul, label,
ekspor, record key dan antrean membaca reportType bersama; default semester
mempertahankan alur lama. Tidak menyalin view/controller/style. Kedua jalur
pengajuan (batch dan edit) menyimpan reportType; antrean menyaring jenis sebelum
filter tahun/semester. Record lama tanpa jenis dianggap semester. queueAction
memeriksa jenis sebelum membuka/menghapus. Route sts melalui API publik modul,
mid hanya redirect. Kunci record mencakup jenis untuk mencegah tabrakan identitas.
Panduan: [Raport STS](../panduan-menu/20-arsip-raport-sts.md).

MAX_REPORT_BATCH_FILES pada model membatasi satu upload batch hingga 50 PDF.
MAX_REPORT_PDF_BYTES membatasi setiap PDF hingga 1 MB (1.048.576 byte), termasuk
PDF pengganti di Edit Terpilih. Pesan validasi dan dialog membaca konstanta yang
sama. Backend nantinya wajib menerapkan batas ukuran ini juga.
validateBatchFiles memeriksa jumlah saat pemilihan dan saat antrean disimpan;
kelebihan jumlah ditolak melalui modal validasi, bukan dipotong diam-diam.
Dialog membaca konstanta yang sama. Backend nantinya juga wajib menerapkan
batas maksimal 50 file per permintaan batch.

Isian PDF pada tabel edit memiliki border mengelilingi tombol Pilih PDF,
nama file dan tombol hapus, dengan radius input bersama dan latar putih.

Modal Edit Terpilih memakai editTerm tersendiri untuk tab Ganjil/Genap; tab tidak
mengubah filter halaman. editFiles dikunci dengan gabungan ID baris dan semester,
sehingga PDF tidak tertukar saat tab berpindah. saveSelected mengumpulkan kedua
semester ke antrean dengan term masing-masing. Kolom Semester membaca tab aktif.
Tabel memakai colgroup, layout fixed, header sticky, pemilih file ringkas serta
ellipsis nama file. Tab mendukung tombol panah/Home/End dan atribut ARIA.

Edit Terpilih memakai FormDialog lebar, teacher-bulk-dialog/scroll/count bersama
dan tabel bertema aplikasi seperti Data Guru. Controller menyimpan editRows dan
editFiles per ID, memvalidasi PDF serta semester, lalu menambahkan kandidat
proposedStudentId pada antrean dengan matchedStudentId tetap null. File opsional
per baris; tanpa file tidak ada penggantian. Upload PDF Batch tetap dialog terpisah.

REPORT_SORTS pada model adalah satu sumber opsi pengurutan dua arah untuk nama,
NIS, kelas dan tahun. Controller mengirim Master Kelas ke model; pembanding kelas
memakai nama kelas ternormalisasi, bukan ID record. Perbandingan numeric locale
mengurutkan NIS 2 sebelum 10. Nilai kosong tetap di akhir pada kedua arah;
nama/NIS/ID menjadi pemutus seri agar hasil stabil. Sort berlaku sebelum pagination.

Filter kelas memakai pasangan Tingkat dan Bagian melalui FilterSelect bersama.
Controller mengambil bagian dari Master Kelas dan mengosongkannya saat tingkat
berubah, lalu mengirim daftar ID kelas yang sesuai ke model filter. Helper
assignmentClassParts pada utils/assignments dipakai bersama Berkas Siswa untuk
mengenali kelas VII/VIII/IX maupun 7/8/9 tanpa menyalin aturan parsing.

Breadcrumb memperbolehkan label kelompok tanpa tujuan navigasi, misalnya
Arsip Raport. Komponen Breadcrumb bersama merender item tanpa href sebagai
teks, termasuk di tengah urutan. Hanya item yang memiliki href dirender dengan
Next Link; aria-current tetap khusus item terakhir. Ini mencegah runtime error
Link menerima href undefined saat membuka Raport Semester.

Rute `/raport_siswa/semester` mengimpor API publik modul. View memakai
DataToolbar, FilterSelect, PageSizeSelect, Pagination, FormDialog, tema tabel,
dan token radius bersama. Model membentuk satu baris per siswa/tahun dengan
kolom Ganjil/Genap dari StudentRecords. Toolbar **Upload PDF Batch** memilih banyak
PDF, menerapkan pemeriksaan tipe/ukuran di browser, lalu memasukkan file ke
antrean pratinjau. Status file adalah **Menunggu OCR backend**.

File dan antrean berada di state provider frontend. Data hilang saat reload,
tidak dikirim ke server, dan belum menjalankan OCR, pencocokan, atau verifikasi
identitas. Tabel masih menunjukkan **Belum diunggah** sampai hasil terverifikasi
disimpan pada tahap backend.

Roster frontend saat ini hanya memakai kelas siswa pada Master Data Siswa untuk
tahun aktif. Pemilihan tahun lama tidak membuat snapshot kelas masa lalu; roster
historis perlu disimpan bersama hasil arsip pada tahap backend.

## Struktur dan alur dependensi

Acuan yang dibaca: WSL Ubuntu `/home/jipau/arsip-digital/frontend/src/app/(dashboard)/raport_siswa/page.jsx`
dan rute `semester/page.jsx` yang mengekspor halaman induk. Sumber memakai
checkbox, kolom Ganjil/Genap, Edit/ZIP/Excel/Hapus serta menu Upload, View, Edit,
Download, Info dan Hapus. Remake memakai komponen toolbar/aksi bersama dan
menambah Upload PDF Batch sesuai permintaan. Ekspor metadata berjalan lokal;
aksi yang memerlukan PDF terverifikasi memberi modal validasi. Edit/upload
menyiapkan antrean, belum mengganti arsip final. Versi, Trash, restore dan gate
server sumber belum diimplementasikan. Ini adaptasi frontend, bukan kesetaraan
seluruh layanan backend sumber.

| File | Tanggung jawab |
| --- | --- |
| `app/(dashboard)/raport_siswa/semester/page.jsx` | Routing tipis |
| `modules/student-reports/index.js` | Ekspor publik view dan provider |
| `models/semesterReports.js` | Semester, kunci record, filter/sort dan validasi PDF dasar |
| `controllers/SemesterReportsStore.jsx` | State pratinjau antrean dan record raport |
| `controllers/useSemesterReports.js` | Filter, pagination, antrean, dan feedback |
| `components/` | Tabel siswa dan dialog upload batch |
| `views/SemesterReportsView.jsx` | Komposisi halaman dengan UI bersama |
| `styles/semester-reports.css` | Tata letak modul; token warna tabel/radius dipakai bersama |

View bergantung pada controller dan komponen bersama. Controller membaca
StudentRecords serta MasterData dan memakai `useFeedback`. Model tidak
bergantung pada React, UI, atau API.

## Rencana backend OCR dan pencocokan

1. Terima batch PDF dan validasi isi berkas di server (magic bytes), MIME,
   ukuran, jumlah file, serta hak akses. Validasi ekstensi browser bukan
   pemeriksaan keamanan.
2. Simpan tiap PDF asli dengan ID batch/file, pengunggah, checksum, tahun,
   semester, waktu, dan status pemrosesan.
3. Ekstrak teks PDF lebih dulu; jalankan OCR jika teks tidak memadai. Simpan
   hasil dan versi mesin/model untuk audit.
4. Cocokkan NIS/NISN dengan data siswa; pakai nama/kelas sebagai pemeriksaan
   tambahan. Hasil ganda, bertentangan, atau kurang yakin tidak boleh otomatis
   ditautkan ke siswa.
5. Sediakan status per file: menunggu, diproses, perlu pemeriksaan, cocok,
   gagal, atau dibatalkan. Operator menyelesaikan kasus ambigu sebelum arsip.
6. Rancang idempotensi, transaksi relasi, audit, batas unduh berbasis akses,
   dan retensi berkas/hasil OCR.
7. Validasi tahun/semester dan kelas historis dari isi dokumen terhadap enrollment
   siswa. Kesamaan nama saja tidak cukup. NIS dan NISN yang bertentangan harus
   ditahan; ketiadaan identitas tidak boleh dianggap cocok.
8. PDF multi siswa harus dipisah/dikelompokkan menurut rentang halaman dan
   diperiksa sebelum membuat relasi. Pertahankan PDF asli dan bukti teks per halaman.
9. Hasil cocok ditinjau dahulu pada layar review: identitas terbaca, kandidat
   master, alasan kecocokan, halaman PDF dan konflik. Duplikasi siswa/tahun/semester
   meminta keputusan eksplisit; jangan menimpa arsip secara diam-diam.
10. Rencana API: POST batch → ID pekerjaan; GET status per file; konfirmasi review
    → transaksi arsip beserta versi. Retry memakai idempotency key, pembatalan
    dan unggah ulang tidak boleh membuat relasi ganda. OCR tidak dijalankan pada
    pratinjau ini dan tidak ada hasil cocok palsu yang disimpan.

Skema, mesin OCR, ambang keyakinan, kebijakan privasi/retensi, dan API belum
ditetapkan. Tidak ada backend Go atau MySQL yang dibuat pada pekerjaan ini.

## Pemeriksaan

Lint frontend dan build Docusaurus berhasil. Build Next.js berhasil dengan
direktori `.next-verify` agar tidak menimpa cache server pratinjau. Uji browser
belum dilakukan. Jangan menafsirkan antrean pratinjau sebagai hasil OCR atau
arsip persisten.
