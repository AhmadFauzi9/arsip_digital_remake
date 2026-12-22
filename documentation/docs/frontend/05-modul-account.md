---
title: 05. Modul account
sidebar_position: 5
---

## Identitas sesi demo

AccountProvider mengawali profil dari akun login pada PreviewSessionProvider.
Nama, username, email dan peran mengikuti akun tersebut; Wali/Guru membawa
teacherId fixture. Pergantian akun memasang ulang provider portal. Editor sandi
Profil Admin/Guru masih simulasi terpisah. Siswa memakai StudentAccountView:
pengaturan akunnya terhubung ke login dan biodata hanya milik siswa masuk.
Identitas/foto navbar siswa mengikuti store yang sama. Lihat
[Akun Siswa](../panduan-menu/16-akun-siswa.md).

## Sumber tampilan

UI disalin dari SI-MATSAMA WSL:
`frontend/src/components/account/{ProfilePage,HistoryPage,SecurityPage,AccountLayout}.jsx`
dan `frontend/src/styles/account.css`. CSS utama diadopsi dari sumber, kemudian
radius kartu/panel diselaraskan ke token desain bersama. Tambahan penanda
pratinjau dan kotak posisi QR ditempatkan terpisah pada `account-preview.css`.

[Manifest sumber](/evidence/account/source-manifest.json) mencatat hash sumber
dan hasil penyesuaian. Source path relatif terhadap frontend SI-MATSAMA,
target path relatif terhadap frontend proyek baru. Batas adopsi: tidak membawa
API akun, token, IndexedDB pending operation, QR/TOTP atau backend sumber.

## Struktur dan tanggung jawab

Ikon Profil Saya, Aktivitas Akun, Keamanan Akun dan Logout memakai SVG outline lokal
di `components/ui/OutlineIcon.jsx`. Komponen yang sama dipakai pada dropdown
akun dan judul halaman akun, sehingga bentuk dan ketebalan garis konsisten.
Ikon memakai `fill="none"`, `stroke="currentColor"` dan garis 1.8 pada viewBox
24px. Perubahan ini tidak mengganti ikon lain atau menambah library.

| File di `modules/account/` | Tanggung jawab |
| --- | --- |
| `index.js` | Ekspor publik provider, hook dan tiga view |
| `models/biodata.js` | Nilai awal, normalisasi dan validasi identitas guru |
| `controllers/useBiodataController.js` | Draft biodata, simpan/batal dan feedback validasi |
| `components/BiodataForm.jsx` | Form identitas dalam Profil Saya; menerima controller biodata |
| `models/account.js` | Profil awal, label/peristiwa contoh, sesi, format waktu, validasi form/foto |
| `controllers/AccountProvider.jsx` | Satu sumber profil/foto, aktivitas dan keamanan sementara |
| `controllers/useProfileController.js` | Draft, validasi, pilih/hapus foto, simpan/batal dan pembersihan password |
| `controllers/useSecurityController.js` | Langkah simulasi Authenticator, kode cadangan, email dan sesi |
| `models/activity.js` | Kategori, pencarian/filter dan urutan aktivitas |
| `controllers/useActivityController.js` | State filter, jumlah catatan, pagination dan ukuran halaman |
| `views/` | Markup Profil, Aktivitas dan Keamanan yang diadopsi dari sumber |
| `components/AccountLayout.jsx` | Heading/breadcrumb serta penanda pratinjau bersama |
| `components/ProfileSummary.jsx` | Kartu Profil Saya dengan NIP/NIY, tanggal lahir, ucapan ulang tahun dan slot avatar pratinjau |
| `components/PasswordField.jsx` | Input password dan tombol mata yang dipakai tiga kali |

Route `/profil`, `/riwayat-akun` dan `/keamanan-akun` tetap tipis dan memakai
ekspor publik modul. `AccountProvider` dipasang pada layout dashboard di atas
shell. Shell membaca `useAccount` publik; modul account tidak mengimpor shell.

```mermaid
flowchart LR
  Layout[Layout dashboard] --> Provider[AccountProvider]
  Provider --> Profile[Profil]
  Provider --> History[Aktivitas]
  Provider --> Security[Keamanan simulasi]
  Provider --> Shell[Sidebar dan navbar]
  Profile --> Controller[Validasi dan state draft]
  Controller --> Provider
  Shell --> Logout[Konfirmasi logout]
  Logout --> Reset[resetAccount dan route login]
```

## State dan siklus hidup

Biodata guru tersimpan terpisah dalam `AccountProvider`, sedangkan nama tetap
bersumber dari `profile.nama`. `saveBiodata` menormalisasi isian, memperbarui nama
bersama dan mencatat `BIODATA_UPDATED` (kategori Profil). Controller mengelola
draft, validasi tanggal maksimal hari ini di Jakarta dan format nomor HP.
Form baru memakai `.account-card`, `.account-form-grid` dan `.account-input`
tanpa menyalin CSS atau menambah token radius. Pencarian biodata menuju Profil Saya.
Menu tersedia pada pratinjau Admin untuk peninjauan desain guru, tanpa mengubah
role awal atau mengklaim pembatasan akses backend. Panduan:
[Biodata Diri](../panduan-menu/06-identitas-biodata.md).

`ProfileSummary` menampilkan NIP / NIY, tanggal lahir dan ucapan ulang tahun
pada halaman gabungan. `getBiodataSummary` memformat tanggal Indonesia dan
membandingkan hari/bulan lahir terhadap hari ini di Jakarta. Controller memperbarui
tanggal tiap menit dan saat tab aktif; render awal tetap konsisten. CSS
`account-biodata.css` memakai token inset. Tidak ada perubahan persistence.

Sejak halaman Data Guru dibuat, helper tanggal Jakarta dan validasi identitas
berada di `utils/identity.js` agar form Biodata dan master guru memakai aturan
yang sama. Model biodata mengekspor ulang kedua fungsi melalui nama sebelumnya;
alur ulang tahun dan controller akun tetap memakai modelnya sendiri.

Pesan profil/keamanan memakai `useFeedback` bersama. Simpan berhasil dan
informasi singkat menjadi toast beranimasi di kanan bawah; validasi/error
membuka modal. Validasi native seperti required/email juga memakai modal.
Isian tetap tersedia setelah pesan ditutup dan fokus kembali ke kolom yang
perlu diperbaiki. Dialog konfirmasi Logout tetap digunakan.

Provider hanya menyimpan identitas contoh, File foto, jenis/waktu tindakan dan
status simulasi. Password dan kode masukan tidak masuk provider atau baris
aktivitas. Draft/password berada pada controller profil dan dikosongkan setelah
simpan/batal. Form keamanan di-reset setiap langkah dan dilepas ketika dibatalkan.

`hooks/useObjectUrl.js` dipakai untuk foto yang dipilih dan foto profil sementara.
Hook membuat URL blob di effect dan mencabutnya saat file berubah atau komponen
dilepas. `Avatar` bersama dapat memakai URL lokal ini atau inisial sehingga
navbar/sidebar tidak memiliki implementasi foto terpisah.

Navigasi internal mempertahankan provider. Reload dan logout mereset data;
logout tidak memanggil server dan tidak menghapus storage milik aplikasi lain.
Keamanan sengaja tidak menghasilkan secret, URI otpauth, QR atau kode pemulihan
nyata. Tidak ada request API atau persistence.

## Pemeriksaan dan bukti

Periksa lint/build, route akun dari navbar, validasi profil/foto, sinkronisasi
identitas, aktivitas simulasi, tiap langkah keamanan, serta logout Batal/OK.
Periksa tampilan desktop dan ponsel tanpa overflow horizontal. Screenshot:
[Profil](/evidence/account/profil-desktop.png),
[Aktivitas](/evidence/account/riwayat-akun-desktop.png),
[Keamanan](/evidence/account/keamanan-akun-desktop.png).
Hasil pemeriksaan aktual dicatat pada riwayat perubahan, bukan dianggap bukti
backend berfungsi.

## Tampilan aktivitas

`HistoryView` memakai `useActivityController` untuk jumlah riwayat, query,
kategori, sumber dan pagination. Filter murni berada pada model activity;
hasil diurutkan berdasarkan timestamp. Controller membatasi halaman aktif
ketika jumlah baris berkurang dan mereset halaman saat filter berubah.
CSS khusus `account-activity.css` tidak memengaruhi Profil atau Keamanan Akun.
Tidak ada tambahan fixture, IP, perangkat atau klaim audit server.

Revisi tampilan ringkas memakai satu kartu, toolbar pencarian lembut dan
filter rounded tanpa label visual berulang, tabel tiga kolom dengan baris
sekitar 46px, teks utama reguler 12px dan metadata 10–11px. Kartu statistik,
subjudul penjelasan dan subtitle tiap baris dihapus. Keterangan privasi berada
pada disclosure native `details` agar bisa dibuka tanpa memenuhi tampilan awal.

Input pencarian menonaktifkan outline internal `:focus-visible` khusus pada
`.activity-search`; indikator fokus tetap ada di pembungkus `:focus-within`.
Aturan ini mengatasi outline hijau umum halaman akun yang sebelumnya membuat
dua bingkai bertumpuk saat pencarian difokuskan, tanpa menghapus indikator
fokus kontrol lain.

## Penggabungan Profil Saya

`ProfileView` menyusun satu kartu ringkasan dan dua form: `BiodataForm` dan
Pengaturan Akun. `useBiodataController` memiliki draft biodata/nama;
`useProfileController` hanya memiliki username/email, foto dan input password.
`saveBiodata` merupakan satu-satunya penulis nama. `saveAccountSettings` memperbarui
username/email/foto tanpa menimpa nama atau biodata; validasinya memakai
`validateAccountSettings`. Simpan dan batal tiap form bekerja secara terpisah.
`BiodataView` dihapus; `/biodata` hanya redirect ke `/profil`. Ekspor publik
modul menyisakan ProfileView, HistoryView dan SecurityView. Bukti tampilan lama
di atas mencatat adopsi awal, bukan tampilan Profil Saya setelah penggabungan.

## Tombol kamera pada avatar

`ProfilePhotoAvatar` menggabungkan avatar/pratinjau dan input file tersembunyi
pada slot avatar `ProfileSummary`. Tombol kamera di kanan bawah lingkaran
langsung memanggil `inputRef.current.click()` tanpa menu perantara. `ProfileView`
menempatkan tombol teks Hapus Foto di bawah nama melalui children `ProfileSummary`;
tombol hanya tampil ketika foto tersimpan atau draft foto tersedia. Style
`.account-photo-remove` memakai teks merah lembut 11px tanpa bingkai. Controller,
validasi, pratinjau, simpan/batal tetap memakai `useProfileController`.
Style `.account-photo-control` berada di `account.css`; ikon memakai font lokal.
Foto tetap diterapkan lewat Simpan pada Pengaturan Akun.

## Responsivitas form Profil

`.account-profile-sections` menjadi container inline-size bernama `profile-forms`.
Form scoped Profil berawal satu kolom; biodata/username-email menjadi dua kolom
jika panel minimal 560px, sedangkan password menjadi tiga kolom mulai 760px.
Container query di akhir `account.css` mengatasi aturan media query lama yang
hanya melihat viewport, sehingga panel kanan sempit tidak memaksakan banyak
kolom. Tidak mengubah state, validasi, radius atau form Keamanan Akun.
