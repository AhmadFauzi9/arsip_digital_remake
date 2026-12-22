---
title: 16. Akun demo dan daftar admin
sidebar_position: 16
---

## Struktur dan dependensi

`PreviewSessionProvider` pada root memegang akun staff dari `data/preview-accounts.js`
dan ID masuk; akun siswa diturunkan dari StudentRecordsProvider yang berada
di atasnya, sehingga tidak memiliki salinan registry siswa. `signIn` mencocokkan username/email tanpa membedakan kapital,
sandi persis dan status aktif. `sessionStorage[arsip-preview-account]` hanya
menyimpan ID. Tidak ada token atau endpoint. Fixture publik bukan rahasia.

Layout dashboard memakai PreviewPortal: menunggu pembacaan sesi, mengarahkan
tanpa pengguna ke `/login`, lalu memberi key ID akun pada subtree. Provider
Account membaca identitas sesi; pergantian akun memasang ulang state portal.
Perubahan akun siswa pada Profil Saya menulis ke record siswa yang sama,
sehingga berlaku pada login dan tabel Admin. Profil Admin/Guru masih terpisah.

`utils/previewRoles.js` dipakai shell, pencarian dan fitur admin. Master Data serta
pengaturan tersedia pada menu Admin/Superuser; Daftar Akun Admin hanya untuk
superuser/superadmin. Guru, Wali Kelas dan Siswa memakai identitas/menu yang sesuai,
tetapi dashboard statistik masih fixture bersama. Izin hasil editor Hak Akses
belum menjadi kebijakan penjagaan seluruh route.

| File/kelompok | Tanggung jawab |
| --- | --- |
| `modules/auth/models/previewAccounts.js` | Validasi nama, username unik dan panjang sandi |
| `modules/auth/controllers/PreviewSessionProvider.jsx` | Login/logout, simpan/status/hapus admin dengan pemeriksaan superrole |
| `modules/admin-accounts/controllers/useAdminAccounts.js` | Pencarian, halaman, draft, dialog dan feedback |
| `modules/admin-accounts/views/AdminAccountsView.jsx` | Pemeriksaan peran tampilan, tabel, header tambah, RowActionMenu dan Pagination |
| `modules/admin-accounts/components/AdminAccountDialog.jsx` | Form/konfirmasi dengan FormDialog |
| `app/(dashboard)/settings/admin-accounts/page.jsx` | Route melalui index publik modul |
| `styles/admin-accounts.css` | Layout pencarian dan overflow tabel; palet/radius bersama |

Mutasi memaksa role Admin dan hanya menargetkan record Admin. Pemeriksaan peran
di controller melengkapi menu tersembunyi dan penjagaan view. Semua masih dapat
dimodifikasi di browser; ini belum otorisasi nyata. Backend/database belum dibuat.

Registry bertahan pada navigasi/logout internal, direset saat reload. Sesi akun
bawaan dipulihkan oleh ID; ID akun baru menjadi tidak valid sesudah reload.
AccessProvider mengambil akun admin/super dari registry yang sama dan guru dari
TeachersProvider. Kredensial tabel guru belum dihubungkan dengan registry login.

Hak Akses membedakan hak penuh bawaan dengan izin edit: Superuser selalu penuh
dan terkunci; Admin penuh sebagai bawaan tetapi dapat diatur oleh Superuser.
Admin tidak dapat mengubah dirinya sendiri atau Admin lain. Aturan peran tunggal
di model access diperiksa pada UI dan provider simpan. Override tetap sementara
dan belum menjadi pembatas halaman/tombol atau otorisasi server.

## Verifikasi

Jalankan lint/build frontend dan build Docusaurus. Uji akun lima peran,
login salah/nonaktif, logout, reload, menu/pencarian/route khusus superuser,
CRUD admin, username duplikat, login admin baru tanpa reload, serta lebar
ponsel/tablet/desktop. Hasil pekerjaan dicatat pada riwayat perubahan.
