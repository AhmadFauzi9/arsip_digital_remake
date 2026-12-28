---
title: 13. Penugasan awal guru
sidebar_position: 13
---

## Satu sumber hubungan

Tambah dan Impor Guru boleh membuat penugasan awal. Edit tunggal/massal Guru
hanya biodata. Hubungan wali tetap di MasterDataProvider (teacherId/year/className),
koordinator tetap di CoordinatorsProvider (teacherId/year/roleId). Detail Guru
menggabungkan hubungan itu untuk tahun aktif dengan nama katalog terkini,
bukan menyalin jabatan ke record guru. Lintas tahun tampil di menu Riwayat
Penugasan, bukan filter pada modal detail. Field jabatans lama hanya kompatibilitas internal wali.

Jabatan/koordinator tidak memberi izin akun. Hak Akses Pengguna tetap terpisah.
Katalog Master Jabatan dapat ditambah nama jabatan lain melalui menu tersebut.

## Tanggung jawab file

| File | Tanggung jawab |
| --- | --- |
| teachers/models/teacherIntake.js | Validasi tahun/tujuan/bentrok/duplikat, mapping form awal dan detail per tahun |
| teachers/models/teacherInitialWorkbook.js | Kode Guru dan penghubung lembar Penugasan Awal |
| teachers/models/teacherWorkbook.js | Biodata, template dua lembar data, referensi dan petunjuk |
| teachers/controllers/useTeacherIntake.js | Rencana lengkap dan commit sinkron lintas provider |
| teachers/controllers/TeachersProvider.jsx | prepareCreation tanpa mutasi ID; commitCreation setelah seluruh rencana valid |
| coordinators/controllers/CoordinatorsProvider.jsx | Rencana append penugasan memakai validator batch yang sama dengan editor/impor Master Jabatan |
| teachers/components/TeacherInitialAssignments.jsx | Bagian opsional hanya pada Tambah Guru |
| teachers/components/TeacherAssignmentsDetail.jsx | Informasi tahun aktif tanpa filter/tautan Kelola |
| components/ui/MultiSelectInput.jsx | Pilihan beberapa item dan tombol lepas; dipakai form awal dan bulk Master Jabatan |
| utils/assignments.js | Normalisasi alias kelas bersama impor wali dan intake guru |

Pintu context.js menghindari ketergantungan balik ke view melalui index.js;
contracts.js menyediakan coordinatorRoleKey murni untuk pencocokan nama.

## Validasi lalu commit

useTeacherIntake.previewIntake memeriksa biodata melalui planTeacherImport,
meminta calon guru/ID dari prepareCreation tanpa menaikkan sequence, lalu
memeriksa seluruh penugasan. Wali memakai validateAssignment yang sama dengan
editor Wali Kelas. Master Jabatan memakai coordinatorRoleKey dan rencana provider
yang meneruskan ke planCoordinatorChanges, termasuk calon guru baru.

Aturan: tahun/kelas/jabatan harus tersedia, satu guru/satu kelas per tahun,
kelas terisi tidak ditimpa, beberapa guru boleh pada jabatan sama, beberapa
jabatan boleh pada guru sama, dan pasangan guru/jabatan/tahun tidak berulang.
Mengganti tahun pada form awal mengosongkan kelas agar memilih ulang.

createWithAssignments memeriksa ulang rencana saat submit. Setelah semua valid,
commitCreation dan commitInitialAssignments dipanggil sinkron tanpa await.
React membatch pembaruan guru/wali/koordinator dalam event yang sama. Tidak ada
mutasi saat preview, tidak ada ID/username yang terpakai saat validasi gagal.
Impor tidak menimpa guru/penugasan lama; validasi gagal tidak menyimpan sebagian.
Ini konsistensi state prototipe, bukan transaksi database atau validasi server.
Backend kelak harus melakukan validasi dan transaksi sendiri.

## Excel

Data Guru memiliki Kode Guru wajib untuk record baru (1–16 digit unik).
Penugasan Awal memakai Kode Guru, Tahun Ajaran, Jenis Penugasan dan Tujuan.
Kode menjadi atribut guru yang tersimpan serta penghubung kedua lembar, bukan
username/NIP atau kode file sementara. Nol awal dipertahankan sebagai teks.
Tidak ada pencocokan berdasarkan nama atau auto-penugasan dari kolom Jabatan lama.

Jenis utama Wali Kelas/Jabatan; Koordinator dan Jabatan / Koordinator juga diterima
sebagai alias koordinator. Tujuan kelas menerima alias VII A/7-A, jabatan menerima
awalan Koord./Koordinator yang setara. Tahun menerima pemisah / atau -.

Batas 2 MB, 100 guru, 500 penugasan dan 16 kolom per lembar data. Header wajib,
header ganda, formula pada kolom yang dibaca, kode ambigu/tidak ditemukan dan
penugasan bermasalah ditolak. File lama tanpa Kode Guru atau berkode huruf harus diperbarui ke template
baru. Lembar penugasan tetap opsional. Referensi template memuat katalog saat unduh; validasi selalu
memakai master terkini, bukan mempercayai lembar Referensi.

## Pemeriksaan

Periksa manual tanpa/dengan penugasan, Batal, konflik kelas, beberapa guru pada
jabatan sama, detail tahun aktif dan Riwayat Penugasan lintas tahun, perubahan dari menu masing-masing, kompatibilitas
impor lama, template baru, kode hilang/berulang, kelas/jabatan/tahun salah, formula,
duplikat penugasan dan tidak adanya partial save. Uji desktop/ponsel serta keyboard.
Jalankan lint/build frontend dan build Docusaurus. Hasil aktual ada di riwayat.

Semua data tetap memori frontend; reload/logout mereset contoh. Akun/sandi hanya
simulasi, belum ada autentikasi, izin nyata atau penyimpanan MySQL.
