---
title: 23. Modul Kleper
sidebar_position: 23
---

## Acuan dan struktur

Acuan lokal `E:\BUKU KLEPER\BUKU KLEPER JOSS\KLEPER 2018-2019-2020.xlsx`
memiliki lembar INDUK dan KLEPER tahun 2017–2020. Lembar KLEPER memuat 26 blok
A–Z dengan judul gabungan serta enam kolom NO, NO INDUK, NAMA, KELAS/TAHUN
MASUK, KELAS/TAHUN KELUAR, KET. Hanya layout dibaca; identitas file tidak disalin
ke fixture/aplikasi. Data lama dan instruksi dalam workbook bukan perintah kode.

| File | Tanggung jawab |
| --- | --- |
| `modules/kleper/models/kleper.js` | Kolom, lookup master, kelompok huruf, filter/sort dan penomoran |
| `models/workbook.js` | Ekspor ExcelJS dengan dependensi aplikasi yang sudah ada |
| `controllers/useKleper.js` | State filter/pagination/detail ID, otorisasi preview, ekspor/cetak |
| `controllers/printKleper.js` | Susunan kelompok huruf/delapan kolom, memakai utilitas cetak bersama |
| `utils/printDocument.js` | Kop sekolah, CSS tabel laporan dan iframe cetak bersama Berkas Siswa |
| `views/KleperView.jsx` | UI komponen bersama tanpa mutasi/API |
| `app/(dashboard)/kleper/page.jsx` | Route melalui index publik modul |
| `styles/kleper.css` | Lebar kolom dan header kelompok memakai token tabel |

## Hubungan data

useKleper membaca `useStudents`/`useMasterData` lewat API publik modul. Tidak
ada provider/salinan record khusus Kleper. `id` pada baris/detail berasal dari
student.id; detail diturunkan kembali setiap render agar tidak menyimpan nama
lama setelah edit/hapus. Filter/ekspor/cetak memakai array filtered yang sama;
pagination hanya memotong tampilan. Penomoran reset per huruf setelah filter.
Urutan selalu A–Z dari model. Kontrol/state sort terpisah tidak disediakan;
filter huruf tetap menyaring kelompok tanpa mengubah aturan ekspor/cetak.

Model Data Siswa menambah field opsional `kelas_keluar_id` (ID Master Kelas)
dan `tahun_keluar` (nama Master Tahun), termasuk fieldRules, validasi,
normalisasi, detail, template dan impor. `kelas_diterima` yang sebelumnya teks
historis kini memilih nama dari Master Kelas, tanpa mengganti arti menjadi
kelas saat ini. Referensi tahun siswa mencakup tahun masuk/keluar. Mapping
Kleper tidak mengarang tahun keluar dari tanggal atau kelas keluar dari kelas
saat ini; siswa aktif selalu menyembunyikan kolom keluar.

Nilai kelas masuk tetap nama historis, bukan ID; rename master berikutnya tidak
merombak riwayat penerimaan. Kelas keluar dilookup lewat ID. Perlindungan
hapus/rename kelas oleh referensi siswa secara menyeluruh masih pekerjaan
integrasi master; jangan menyatakan seluruh hubungan database sudah enforced.

## Output

Workbook Excel dibuat runtime dengan ExcelJS yang sudah dipakai aplikasi,
bukan menambah generator/dependensi. Setiap huruf hasil filter menjadi satu
sheet, judul A1:H1, metadata filter baris 2, header baris 3, printTitles 1:3,
A4 landscape. NIS disimpan string/numFmt teks. Tidak ada formula atau data
akun/foto siswa dalam ekspor. Tidak menyertakan worksheet sumber yang asli.

Print memakai A4 portrait. Pengaturan halaman workbook Excel tetap landscape.
Gaya cetak mengikuti `styles/print.css` SI-MATSAMA dan font Rubik lokal: kop bergaris, judul 16 px,
teks kop 12 px, tabel 11 px, border hitam, padding sel 4 px dan header abu-abu.
Margin halaman 5 mm dan ruang dalam 20 px; kolom nama rata kiri. Sumber
SI-MATSAMA yang diperiksa tidak memiliki menu Kleper, sehingga struktur tetap
mengikuti Excel acuan dengan delapan kolom dan halaman baru per huruf.
Tidak menambahkan tanda tangan checklist kelas pada indeks Kleper.
Print dibuat pada dokumen iframe terpisah dengan textContent agar identitas
tidak menjadi HTML aktif. CSS @page hanya berada dalam iframe sehingga tidak
mengubah cetak menu lain. Cleanup setelah afterprint atau fallback 60 detik.
Cetak memuat seluruh hasil filter dengan pemisah halaman per huruf; pagination
layar tidak membatasi output. Hak akses diperiksa pada controller action.

## Verifikasi

Periksa edit siswa tetap pada ID sama lalu Kleper ikut berubah, data keluar
kosong/terisi sesuai master, filter gabungan, jumlah atas/bawah, ekspor semua
halaman, nilai NIS dengan nol awal serta urutan sheet/kolom/merges workbook.
Periksa Print memuat data sama tanpa Aksi, dan tidak memasukkan nama sebagai
HTML. Periksa master siswa template/impor baru, detail, kosong dan layar sempit.
Jalankan lint/build frontend dan build dokumentasi; catat hasil aktual.

Panduan: [Kleper](../panduan-menu/27-kleper.md).

Filter kelas masuk/keluar kini memakai entryGrade/entrySection dan
exitGrade/exitSection. Model filterKleper menggunakan matchesClassFilter pada
label historis masing-masing; ringkasan cetak/Excel dibentuk dari pasangan itu.
Opsi menggabungkan master serta nama kelas historis. Dua pasangan dirender
ClassSectionFilters dengan context masuk/keluar, tanpa wrapper grid tambahan.
