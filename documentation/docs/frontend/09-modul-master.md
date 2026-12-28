---
title: 09. Modul master dan periode akademik
sidebar_position: 9
---

## Sumber dan struktur

Route /settings/master/kelas dan /settings/master/tahun tetap mengimpor MasterView
melalui index publik modul master. Nama halaman tahun sekarang Periode Akademik.
MasterDataProvider tetap berada di layout dashboard sebelum provider konsumen.
State masih memori portal, bukan konfigurasi yang tersimpan di server.

| File | Tanggung jawab |
| --- | --- |
| models/master.js | Kelas/tahun awal, konfigurasi halaman, normalisasi, validasi dan proteksi referensi |
| utils/academicPeriod.js | Daftar semester bersama, pasangan ID tahun/semester, status per pasangan, revisi dan transisi murni |
| controllers/MasterDataProvider.jsx | Satu state periode aktif atomik, kelas/tahun, registry referensi, relasi wali dan mutasi periode dengan pemeriksaan peran |
| controllers/useMasterController.js | Draft CRUD dan draft pengaturan periode terpisah, konfirmasi serta useFeedback |
| controllers/useYearReferences.js | Registrasi nama tahun dengan dependency berdasarkan isi agar array turunan tidak menyebabkan render berulang |
| components/AcademicPeriodDialog.jsx | Pilihan tahun/semester dan konfirmasi buka/tutup nilai |
| components/MasterDialog.jsx | Form tambah kelas/tahun, edit kelas dan konfirmasi hapus |
| components/MasterYearsPanel.jsx | Kartu periode aktif dan daftar/editor tahun |
| components/MasterClassesPanel.jsx | Tiga tabel kelas tingkat VII/VIII/IX |
| components/MasterRowActions.jsx | Tombol ikon langsung khusus master kelas/tahun |
| views/MasterView.jsx | Header, tombol tambah bersama dan pemilihan panel |

Sumber layout awal tetap SI-MATSAMA WSL; [manifest layout](/evidence/master-layout-source.json)
menyimpan bukti sumber. Perluasan periode bukan klaim kesamaan piksel halaman sumber.
Radius, input, tabel dan modal memakai token/komponen bersama. CSS master hanya
mengatur susunan kartu dan kontrol. Tidak ada palet tabel atau fokus input baru.

## Kontrak periode

academicPeriod berisi yearId, semester, open (status per pasangan) dan revision.
activeYearId/activeYear/activeSemester diturunkan dari state yang sama.
Hanya satu pasangan aktif; tidak ada flag aktif terpisah pada setiap tahun.
Tahun dirujuk melalui ID stabil untuk status periode. Label tahun yang dipakai
record prototipe tetap string dan dilindungi registry referensi.

saveAcademicPeriod memeriksa Admin/Superuser, ID tahun, semester dan revisi draft.
setGradeEntryOpen memeriksa syarat yang sama serta tipe boolean. Ref state terkini
diperbarui sinkron bersama state React agar konfirmasi kedua dengan revisi lama
ditolak. Buka/tutup tidak mengubah tahun/semester atau data fitur lain.
Perubahan status untuk pasangan sebelumnya tetap disimpan saat beralih periode.
Pasangan yang belum diatur berstatus Ditutup; aktivasi tidak otomatis membuka nilai.

Provider menyediakan gradeEntryOpen untuk tampilan dan canEnterGrades(yearId,
semester) yang dipakai GradeSubmissionsProvider pada setiap mutasi Setor Nilai.
Helper hanya mengizinkan pasangan aktif yang Dibuka. Penguncian ini berjalan
di frontend, bukan keamanan server. Leger belum dibuat.

## Konsumen dan perlindungan data

Pengguna tahun aktif yang sudah ada (wali, jabatan, penugasan awal guru, detail,
salin penugasan, siswa, alumni, upload berkas/ijazah/SKL dan dashboard) tetap membaca
provider yang sama. Guru Mapel serta Raport Semester/STS kini memulai semester
dari activeSemester, bukan literal Ganjil atau isian kosong. REPORT_TERMS dan
SUBJECT_SEMESTERS memakai ACADEMIC_SEMESTERS bersama.

Filter lokal tetap terpisah dari pengaturan global. Halaman fitur dibuka ulang
setelah berpindah dari pengaturan, sehingga default memakai periode terbaru.
Filter historis tidak dipaksa kembali ke periode aktif, dan draft yang ditentukan
pengguna tetap mempertahankan periodenya. Riwayat, trash, log, Kleper dan tahun
masuk/keluar yang sudah tersimpan tidak direlabel ketika tahun aktif berubah.
Penugasan wali/jabatan tahunan; mapel berdasarkan tahun/semester.

Registry tahun melindungi biodata siswa, history jabatan/mapel (history wali
langsung di master), antrean raport, record nilai Setor Nilai serta arsip ijazah/SKL. StudentFilesMasterReferences
berada di bawah MasterDataProvider untuk meregistrasikan tahun berkas dari store
root; store tidak dipindah dan tidak bergantung ke master. Registry aktif sepanjang
portal, termasuk saat halaman fitur tidak sedang dibuka. Tahun berkas yang masih
kosong adalah konteks calon upload, bukan record arsip yang dipindahkan.

Proteksi kelas mengikuti aturan yang sudah ada: history mapel menahan penghapusan
kelas, sedangkan validasi kelas wali membaca relasi operasional. Perlindungan kelas
historis penuh lintas semua arsip masih memerlukan pekerjaan lanjutan.

Modul tanpa dimensi akademik (akun, biodata pribadi, akses, log) tidak diberi filter
semester atau dibuat salinannya. Daftar hubungan lengkap tersedia pada
[panduan periode](../panduan-menu/09-master-tahun-ajaran.md#hubungan-dengan-seluruh-modul).
State dan batas reset provider dijelaskan pada
[arsitektur modular](../pengembangan/01-arsitektur-modular.md).

## Rencana backend dan penyatuan aplikasi

Belum dikerjakan dalam batch frontend ini:

1. Simpan tahun dan periode semester dengan ID; unik pasangan tahun_id/semester,
   satu periode aktif sekolah serta status pengisian nilai per pasangan.
2. Endpoint konfigurasi bersama untuk seluruh modul/remake. Source RADISTER atau
   aplikasi SI-MATSAMA lain tidak otomatis membaca state React ini. Integrasinya
   harus memakai layanan/data sekolah yang sama setelah backend disetujui.
3. Perubahan periode/status harus memeriksa kewenangan di server, transaksi dan
   versi/revisi. Catat pelaku/waktu/perubahan untuk audit. Antisipasi dua admin
   mengganti periode bersamaan dan retry perintah yang sama secara idempoten.
4. Record nilai/leger dan tugas mapel menyimpan period_id; wali/jabatan tetap
   tahun_id. Validasi server wajib menolak penulisan nilai di periode yang ditutup,
   termasuk impor/batch/worker, tanpa mengunci upload arsip dan akun.
5. Migrasi label tahun lama ke ID dengan pemeriksaan duplikat/referensi; jangan
   membuat ulang siswa/guru atau memindahkan penugasan lama karena pergantian aktif.
6. Atur sinkronisasi konfigurasi lintas pengguna/perangkat dan kebijakan refresh
   draft yang sedang dibuka. Tetap pertahankan periode asal suatu operasi.

## Verifikasi

Jalankan node frontend/scripts/verify-academic-period.mjs, lint/build frontend dan
build dokumentasi. Uji browser mengganti tahun/semester, status per pasangan,
membuka modul konsumen, memilih periode historis, proteksi tahun yang dirujuk,
serta reload/logout. Periksa desktop, tablet dan ponsel beserta keyboard modal.
Hasil pemeriksaan aktual dan batasnya ada di catatan perubahan; daftar langkah
ini bukan pernyataan bahwa semuanya sudah diuji.
