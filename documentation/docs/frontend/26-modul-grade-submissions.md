---
title: 26. Modul grade-submissions
sidebar_position: 26
---

## Integrasi tenggat raport

GradeSubmissionsProvider membaca ReportSettingsProvider. contextFor dan commit
memeriksa batas tanggal WIB per tahun/semester, setelah guard peran, periode dan
kunci. Tenggat lewat memblokir edit/save/impor/send; koreksi Leger memakai alur
sendiri. Lihat [modul Pengaturan Raport](29-modul-report-settings.md).

## Sumber dan struktur

Alur diperiksa dari RADISTER lokal `frontend/src/app/setor-nilai/page.jsx`,
`components/grades/SubmissionTable.jsx` dan `lib/dknScores.js`: guru mengisi UH 1–5
dan STS, simpan draft/kirim, Admin memantau. Remake menerapkan frontend yang
terhubung master, bukan menyalin controller API/pemulihan jaringan aplikasi sumber.
KKM contoh 70 berasal dari `lib/masterData.js`; pengaturan KKM belum dibuat.

| File pada modules/grade-submissions | Tanggung jawab |
| --- | --- |
| models/grades.js | Kolom, parsing angka, roster, guard penulisan/token, rata-rata, validasi, status dan rencana impor atomik |
| models/gradeWorkbook.js | ExcelJS DKN/Periode, formula, metadata, verifikasi struktur dan identitas impor |
| controllers/GradeSubmissionsProvider.jsx | Isian/draft/snapshot terkirim, versi, pemeriksaan pemilik tugas dan konteks sebelum mutasi |
| controllers/useGradeSubmissionsController.js | Pilihan/filter, pagination, dialog, isi cepat, impor/ekspor dan feedback |
| components/GradeTable.jsx | Tabel siswa untuk editor guru dan detail Admin sebagai teks |
| components/GradeDialogs.jsx | Konfirmasi kirim, form isi cepat, impor dan detail |
| views/GradeSubmissionsView.jsx | Tampilan guru/Admin, komponen toolbar/filter/tabel bersama |
| index.js | Ekspor provider/hook dan view publik |

Route `/setor-nilai` hanya mengimpor view melalui indeks publik. Sidebar dan
pencarian memakai ikon MENU_ICONS.gradeSubmission yang sama dengan header.
Katalog Hak Akses menambahkan fitur grades, tetapi izin granular masih simulasi;
pembatas mutasi yang berjalan adalah peran guru/wali dan ID pemilik penugasan.
Siswa tidak mendapatkan data penugasan pada view/controller; provider juga menolak penulisan.

## Dependensi dan state

GradeSubmissionsProvider berada setelah SubjectTeachersProvider dan sebelum
AccessProvider dalam layout dashboard. Ia membaca master, penugasan mapel,
guru, siswa root dan sesi dummy. Tidak ada salinan daftar siswa/guru/mapel.
subjectAssignmentKey diekspor oleh modul subject-teachers sebagai kontrak key
yang digunakan ulang. State nilai tidak berada pada src/app atau komponen UI bersama.

Setiap key memegang values (isian), saved (draft tersimpan), sent (snapshot setoran),
version, submittedAt, submittedRoster dan snapshot identitas assignment.
Ref terbaru dan state React diperbarui bersama agar dua operasi memakai versi
lama tidak sama-sama diterima. Isian/draft/sent dipisahkan; mengedit nilai tidak
menimpa snapshot setoran. Perbandingan nilai menganggap angka 80 dan teks 80 sama.

contextFor memeriksa ulang penugasan sekarang, ID guru sesi, status akun/kepegawaian,
status mapel/kelas dan canEnterGrades dari master. commit memeriksa versi draft,
revisi periode, roster (ID/NIS/nama), kolom dan ID siswa. Save memperbolehkan nilai
kosong; send mewajibkan STS seluruh roster, bukan hanya halaman yang ditampilkan.
Nilai invalid tidak dapat disimpan/dikirim atau diekspor sebagai angka kosong.

Mutasi tidak memanggil API. Tahun nilai didaftarkan melalui useYearReferences;
kelas dan guru didaftarkan melalui registry referensi master. Record tetap
menahan hapus tahun/guru/kelas setelah tugas dilepas, sepanjang sesi memori itu.
Nama kelas dan katalog tetap dirujuk ID; perubahan nama tidak membuat salinan nilai.

## Perhitungan dan workbook

scoreValue membedakan kosong, nol dan tidak valid; menerima koma/titik serta
maksimal dua desimal, 0–100. gradeAverage mewajibkan STS dan mengabaikan UH kosong,
kemudian membulatkan rata-rata STS serta UH terisi. PREVIEW_KKM terpusat 70.

ExcelJS dimuat dinamis melalui utils/workbook. NIS ditulis sebagai teks.
Lembar Periode mengikat tahun/semester/guru/kelas/mapel; lembar DKN memiliki
schema tetap. Formula rata-rata/ketercapaian dipakai hanya untuk tampilan Excel;
nilai sumber UH/STS dibaca dan dihitung ulang. Formula sumber ditolak. Impor
memeriksa seluruh baris sebelum menghasilkan perubahan; NIS asing/duplikat,
nama tidak cocok, metadata berbeda atau nilai tidak valid menolak seluruh batch.
Import hanya menerapkan perubahan ke isian, bukan langsung menyimpan/mengirim.
Hasil pembacaan async tidak dipasang ke dialog lain; provider memeriksa kembali
token saat pengguna menekan Terapkan.

## Komponen bersama dan responsivitas

DataToolbar melakukan pengukuran container dan pemadatan filter, ActionToolbar
menentukan urutan Impor → Ekspor → aksi khusus. Tidak ada tombol tambah/hapus
nilai yang dibuat hanya untuk melengkapi urutan toolbar. RowActionMenu hanya
untuk Detail pada pemantauan Admin. Editor sel guru merupakan kontrol form langsung.
PageSizeSelect/Pagination berbagi state/opsi. ClearableInput diterapkan pada sel
nilai, isi cepat dan pencarian. FormDialog/StaticField/InfoHint/useFeedback tetap
menjadi komponen bersama. Warna tabel berasal dari table-theme/design-tokens;
CSS fitur mengatur lebar tabel/field, susunan dan warna status semantik saja.

## Rencana backend dan batas

[Modul ledger](27-modul-ledger.md) kini membaca snapshot sent dan menggunakan
provider ini untuk koreksi/kunci sementara. contextFor serta commit memeriksa
kunci kelas/periode sehingga dialog lama pun tidak dapat menulis saat terkunci.
Belum tersedia: penyimpanan lintas akun/perangkat, konfigurasi KKM,
audit server, impor format bebas dan pemulihan jaringan.
State dashboard hilang pada reload/logout/berganti akun, sehingga guru→logout→Admin
tidak dapat digunakan untuk membuktikan sinkronisasi setoran antar pengguna.

Backend Go/MySQL nanti perlu mengikat nilai pada ID assignment/periode/siswa,
memeriksa pemilik/akun/kepegawaian/periode/kunci Leger, menyimpan STS asli serta UH,
dan menerbitkan rata-rata secara transaksional ke Leger. Gunakan versi draft,
snapshot roster, idempotency key dan audit pelaku/waktu agar retry tidak menggandakan
setoran atau menimpa pekerjaan yang lebih baru. Jangan menyimpulkan semua mutasi
gagal hanya dari timeout; pemulihan harus memeriksa hasil server seperti rancangan RADISTER.

## Verifikasi

Jalankan `node frontend/scripts/verify-grade-submissions.mjs`, lint/build frontend
dan build Docusaurus. Jalankan juga `node frontend/scripts/verify-navigation.mjs`
untuk memeriksa route sidebar, peran/pencarian dan duplikasi tautan. Uji browser: Admin hanya memantau, guru/wali hanya tugasnya,
siswa ditolak, isi angka nol/desimal/tidak valid, simpan vs kirim, isi cepat semua
roster, perubahan setelah kirim, template/impor salah periode/NIS/nama serta
ponsel/tablet. Hasil aktual dicatat pada riwayat perubahan; daftar ini bukan klaim
bahwa semua kasus sudah diuji. Dua pengguna bersamaan dan backend belum dapat diuji.
