---
title: 02. Audit kelengkapan dokumentasi
sidebar_position: 2
---

## Hasil pemeriksaan 27 Desember 2026

Pemeriksaan statis atas 43 file page.jsx, 16 modul fitur, README,
panduan menu, catatan teknis, token desain dan letak provider. Semua route yang
memiliki halaman dapat dipetakan ke panduan; 9 di antaranya pintu
masuk/alias redirect. Seluruh modul mempunyai catatan teknis. Ini menunjukkan
cakupan dokumentasi tingkat menu/modul, bukan bukti setiap cabang kode sudah
terdokumentasi atau lolos uji browser.

## Kekurangan yang dilengkapi

| Bagian | Perbaikan |
| --- | --- |
| Mulai di sini | Inventaris menu baru, akun demo yang sudah dicocokkan dan batas pratinjau menggantikan ringkasan awal login saja |
| README/arsitektur | Modul siswa, raport, ijazah, SKL, Kleper, admin dan Guru Mapel; susunan provider root/dashboard dan batas reset |
| Riwayat Penugasan | Tiga sumber wali/jabatan/mapel, kolom mapel, 20 baris guru/tahun awal; Salin tetap khusus wali/jabatan |
| Akun guru | Status Nonaktif memakai sel gabungan; berlaku juga pada panduan Guru Nonaktif dan uraian teknis lama |
| Toolbar wali | Label Akhiri menggantikan uraian Hapus; tidak ada tombol penugasan pada toolbar Data Guru |
| Master Kelas/Tahun/Jabatan | Tahun tetap terlindungi oleh riwayat yang berakhir dan biodata siswa; batas perlindungan kelas dijelaskan sesuai kode |
| Arsip Tersimpan | Fixture 12 arsip tetap ada; penyesuaian layout tidak berarti arsip tanpa dummy |
| Hak Akses | Batas katalog ready=false dan izin granular yang belum diterapkan merata dicatat |
| Penyimpanan | Root dapat bertahan logout/login internal; state dashboard direset saat pergantian portal, bukan satu aturan untuk semua fitur |

Panduan dirapikan langsung pada halaman terkait. Laporan ini hanya indeks
pemeriksaan, tidak membuat salinan alur menu. Catatan perubahan lama tetap
menjadi sejarah pekerjaan; panduan aktif menjadi acuan kondisi saat ini.
Sebanyak 62 halaman Markdown tersedia setelah laporan audit ini ditambahkan.

## Pemetaan semua route yang diperiksa

| Route | Panduan | Keterangan |
| --- | --- | --- |
| `/` | [01-login](../panduan-menu/01-login.md) | Redirect ke `/login` |
| `/arsip_ijazah` | [21-arsip-ijazah](../panduan-menu/21-arsip-ijazah.md) | Halaman pratinjau |
| `/arsip_skl` | [25-arsip-skl](../panduan-menu/25-arsip-skl.md) | Halaman pratinjau |
| `/berkas_siswa` | [18-arsip-berkas-siswa](../panduan-menu/18-arsip-berkas-siswa.md) | Halaman pratinjau |
| `/berkas_siswa/[tingkat]` | [18-arsip-berkas-siswa](../panduan-menu/18-arsip-berkas-siswa.md) | Halaman pratinjau |
| `/berkas_siswa/arsip` | [18-arsip-berkas-siswa](../panduan-menu/18-arsip-berkas-siswa.md) | Halaman pratinjau |
| `/berkas_siswa/arsip/[tahun]` | [18-arsip-berkas-siswa](../panduan-menu/18-arsip-berkas-siswa.md) | Halaman pratinjau |
| `/berkas_siswa/proses` | [18-arsip-berkas-siswa](../panduan-menu/18-arsip-berkas-siswa.md) | Halaman pratinjau |
| `/berkas_siswa/riwayat` | [18-arsip-berkas-siswa](../panduan-menu/18-arsip-berkas-siswa.md) | Halaman pratinjau |
| `/berkas_siswa/trash_berkas_siswa` | [18-arsip-berkas-siswa](../panduan-menu/18-arsip-berkas-siswa.md) | Halaman pratinjau |
| `/biodata` | [06-identitas-biodata](../panduan-menu/06-identitas-biodata.md) | Redirect ke `/profil` |
| `/dashboard` | [02-dashboard](../panduan-menu/02-dashboard.md) | Redirect ke `/home` |
| `/guru` | [07-data-guru](../panduan-menu/07-data-guru.md) | Redirect ke `/guru/data` |
| `/guru/data` | [07-data-guru](../panduan-menu/07-data-guru.md) | Halaman pratinjau |
| `/guru/koordinator` | [12-koordinator](../panduan-menu/12-koordinator.md) | Redirect ke `/guru/master-jabatan` |
| `/guru/mapel` | [30-guru-mapel](../panduan-menu/30-guru-mapel.md) | Halaman pratinjau |
| `/guru/master-jabatan` | [12-koordinator](../panduan-menu/12-koordinator.md) | Halaman pratinjau |
| `/guru/nonaktif` | [29-guru-nonaktif](../panduan-menu/29-guru-nonaktif.md) | Halaman pratinjau |
| `/guru/riwayat-penugasan` | [13-riwayat-penugasan](../panduan-menu/13-riwayat-penugasan.md) | Halaman pratinjau |
| `/guru/wali-kelas` | [11-wali-kelas](../panduan-menu/11-wali-kelas.md) | Redirect ke `/wali-kelas` |
| `/home` | [02-dashboard](../panduan-menu/02-dashboard.md) | Halaman pratinjau |
| `/keamanan-akun` | [05-keamanan-akun-dan-logout](../panduan-menu/05-keamanan-akun-dan-logout.md) | Halaman pratinjau |
| `/kleper` | [27-kleper](../panduan-menu/27-kleper.md) | Halaman pratinjau |
| `/log_upload_ijazah` | [24-log-upload-ijazah](../panduan-menu/24-log-upload-ijazah.md) | Halaman pratinjau |
| `/log_upload_skl` | [26-log-upload-skl](../panduan-menu/26-log-upload-skl.md) | Halaman pratinjau |
| `/login` | [01-login](../panduan-menu/01-login.md) | Halaman pratinjau |
| `/master_siswa` | [15-data-siswa](../panduan-menu/15-data-siswa.md) | Halaman pratinjau |
| `/master_siswa/alumni` | [28-alumni](../panduan-menu/28-alumni.md) | Halaman pratinjau |
| `/profil` | [03-profil](../panduan-menu/03-profil.md) | Halaman pratinjau |
| `/raport_siswa/mid` | [20-arsip-raport-sts](../panduan-menu/20-arsip-raport-sts.md) | Redirect ke `/raport_siswa/sts` |
| `/raport_siswa/semester` | [19-arsip-raport-semester](../panduan-menu/19-arsip-raport-semester.md) | Halaman pratinjau |
| `/raport_siswa/sts` | [20-arsip-raport-sts](../panduan-menu/20-arsip-raport-sts.md) | Halaman pratinjau |
| `/riwayat_ijazah` | [23-riwayat-ijazah](../panduan-menu/23-riwayat-ijazah.md) | Halaman pratinjau |
| `/riwayat-akun` | [04-aktivitas-akun](../panduan-menu/04-aktivitas-akun.md) | Halaman pratinjau |
| `/settings` | [10-hak-akses-pengguna](../panduan-menu/10-hak-akses-pengguna.md) | Redirect ke `/settings/access` |
| `/settings/access` | [10-hak-akses-pengguna](../panduan-menu/10-hak-akses-pengguna.md) | Halaman pratinjau |
| `/settings/admin-accounts` | [14-daftar-akun-admin](../panduan-menu/14-daftar-akun-admin.md) | Halaman pratinjau |
| `/settings/master` | [08-master-kelas](../panduan-menu/08-master-kelas.md) | Redirect ke `/settings/master/kelas` |
| `/settings/master/kelas` | [08-master-kelas](../panduan-menu/08-master-kelas.md) | Halaman pratinjau |
| `/settings/master/mapel` | [31-master-mata-pelajaran](../panduan-menu/31-master-mata-pelajaran.md) | Halaman pratinjau |
| `/settings/master/siswa` | [17-master-data-siswa](../panduan-menu/17-master-data-siswa.md) | Halaman pratinjau |
| `/settings/master/tahun` | [09-master-tahun-ajaran](../panduan-menu/09-master-tahun-ajaran.md) | Halaman pratinjau |
| `/trash_ijazah` | [22-trash-ijazah](../panduan-menu/22-trash-ijazah.md) | Halaman pratinjau |
| `/wali-kelas` | [11-wali-kelas](../panduan-menu/11-wali-kelas.md) | Halaman pratinjau |

## Modul dan catatan teknis

| Modul | Catatan teknis |
| --- | --- |
| `access` | [10-modul-access](../frontend/10-modul-access.md) |
| `account` | [05-modul-account](../frontend/05-modul-account.md) |
| `admin-accounts` | [16-akun-demo-dan-admin](../frontend/16-akun-demo-dan-admin.md) |
| `auth` | [01-modul-auth](../frontend/01-modul-auth.md) |
| `coordinators` | [12-modul-coordinators](../frontend/12-modul-coordinators.md) |
| `dashboard` | [03-dashboard](../frontend/03-dashboard.md) |
| `diplomas` | [20-modul-diplomas](../frontend/20-modul-diplomas.md) |
| `kleper` | [23-modul-kleper](../frontend/23-modul-kleper.md) |
| `master` | [09-modul-master](../frontend/09-modul-master.md) |
| `shell` | [04-shell-navigasi](../frontend/04-shell-navigasi.md) |
| `skl` | [21-modul-skl](../frontend/21-modul-skl.md) |
| `student-files` | [18-modul-student-files](../frontend/18-modul-student-files.md) |
| `student-reports` | [19-modul-student-reports](../frontend/19-modul-student-reports.md) |
| `subjects` | [25-modul-subjects](../frontend/25-modul-subjects.md) |
| `students` | [17-modul-students](../frontend/17-modul-students.md) |
| `subject-teachers` | [24-modul-subject-teachers](../frontend/24-modul-subject-teachers.md) |
| `teachers` | [06-modul-teachers](../frontend/06-modul-teachers.md) |

## Perbedaan implementasi yang tetap dicatat

- Token CSS aktual kartu/inset 24px/16px berbeda dari AGENTS.md 20px/12px.
  Audit dokumentasi tidak mengubah UI atau instruksi proyek.
- Hak Akses masih menandai Raport/Ijazah/SKL sebagai Rencana meskipun halaman
  pratinjau tersedia. Alumni/Kleper belum punya entri izin tersendiri; izin belum
  menjadi penjagaan menyeluruh. Ini temuan kode yang belum diubah.
- Master Kelas menahan relasi wali operasional dan referensi history mapel,
  tetapi belum melindungi semua referensi siswa/arsip/history wali berakhir.
  Dokumentasi tidak lagi menjanjikan perlindungan menyeluruh.
- Master mapel sudah dapat dikelola dengan data awal contoh. Kode kurikulum
  resmi, penyalinan tugas mapel, nilai/leger, autentikasi server,
  OCR, pengisian biodata mandiri serta worker idempotensi tetap rencana.
- Registry guru dan profil guru/Admin belum tersambung ke registry login staff.
  Akun siswa sudah memakai root store yang sama. Penonaktifan akun guru di tabel
  masih simulasi frontend, bukan pencabutan sesi server.

## Bukti dan batas verifikasi

Pemeriksaan saat ini membandingkan route, navigasi, provider, model/controller
terkait dan isi dokumentasi; memeriksa keberadaan target panduan untuk semua
route/modul serta build Docusaurus dengan tautan rusak sebagai galat.
Tidak menjalankan ulang seluruh workflow browser, OCR atau layanan sumber
SI-MATSAMA/RADISTER. Pernyataan pengujian di riwayat perubahan lama adalah bukti
pekerjaan pada saat itu, bukan hasil pengujian ulang audit ini.

Build Docusaurus berhasil. Pemeriksaan inventaris menemukan 62 halaman Markdown,
43 route (9 redirect), 16 modul dan 235 tautan relatif antardokumen dengan target
yang tersedia. Build juga memeriksa tautan situs dan berkas bukti lokal.

Hanya README dan dokumentasi yang diedit. Hasil build terbaru dicatat pada
[riwayat perubahan](01-riwayat-perubahan.md). Jika kode berubah kemudian,
pemetaan ini perlu diperbarui bersama panduan fitur terkait.

## Pembaruan setelah pemisahan navigasi guru

Pemisahan menjadi Data Guru/Penugasan Guru tidak menambah/menghapus route atau modul pada inventaris di atas. Nama halaman /guru/data kini Daftar Guru; panduan pembuka keenam submenu dan catatan navigasi diselaraskan. Sidebar, pencarian dan breadcrumb berbagi utils/teacherNavigation.js.

## Penambahan Mata Pelajaran

Setelah audit awal, route /settings/master/mapel dan modul subjects ditambahkan. Inventaris kini 44 route, 17 modul, dan 64 halaman Markdown. Panduan [Mata Pelajaran](../panduan-menu/31-master-mata-pelajaran.md) dan [catatan teknis](../frontend/25-modul-subjects.md) menjadi acuan baru. Katalog mapel tidak lagi hardcode di Guru Mapel; pengaturan kurikulum resmi dan integrasi nilai tetap rencana.

## Penyesuaian kolom dan aksi mapel ke RADISTER

Mata Pelajaran kini menampilkan semua data tanpa filter/page-size/pagination. Kolom Induk Mapel/Urutan menggantikan Kelompok; status checkbox dan empat aksi langsung mengikuti sumber. Penghapusan menyembunyikan record sambil menyimpan identitas, bukan menolak hapus berdasarkan history. Panduan 31 dan catatan teknis 25 diganti sesuai kondisi baru; riwayat perubahan awal tetap catatan historis.

## Batas klaim kesamaan dengan RADISTER

Pemeriksaan ulang menemukan versi sebelum koreksi masih memakai 14 mapel datar dan ikon pen-to-square/trash-can. Katalog awal sekarang mengikuti 19 mapel bawaan source RADISTER beserta induk, kode, nama, urutan dan status; ikon empat aksi memakai arrow-up/arrow-down/pen/trash. Kesamaan diperiksa terhadap source lokal, bukan katalog database RADISTER yang mungkin sudah diedit pengguna. Tata visual tetap tema Arsip Digital dan backend/Leger/pemulihan proses belum disalin.

## Tambahan Setor Nilai

Route /setor-nilai dan modul grade-submissions menambahkan panduan menu serta
catatan teknis. Inventaris sumber kini 45 route page.jsx, 18 modul dan 66 halaman
Markdown. [Setor Nilai](../panduan-menu/32-setor-nilai.md) menyediakan frontend
UH/STS, draft, setoran dan pemantauan. Leger/backend tetap rencana.
Pernyataan penguncian periode pada panduan/master diperbarui sesuai pemakai baru.
