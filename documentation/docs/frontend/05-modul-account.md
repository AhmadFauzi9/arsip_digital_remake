---
title: 05. Modul account
sidebar_position: 5
---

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

Ikon Profil, Aktivitas Akun, Keamanan Akun dan Logout memakai SVG outline lokal
di `components/ui/OutlineIcon.jsx`. Komponen yang sama dipakai pada dropdown
akun dan judul ketiga halaman, sehingga bentuk dan ketebalan garis konsisten.
Ikon memakai `fill="none"`, `stroke="currentColor"` dan garis 1.8 pada viewBox
24px. Perubahan ini tidak mengganti ikon lain atau menambah library.

| File di `modules/account/` | Tanggung jawab |
| --- | --- |
| `index.js` | Ekspor publik provider, hook dan ketiga view |
| `models/account.js` | Profil awal, label/peristiwa contoh, sesi, format waktu, validasi form/foto |
| `controllers/AccountProvider.jsx` | Satu sumber profil/foto, aktivitas dan keamanan sementara |
| `controllers/useProfileController.js` | Draft, validasi, pilih/hapus foto, simpan/batal dan pembersihan password |
| `controllers/useSecurityController.js` | Langkah simulasi Authenticator, kode cadangan, email dan sesi |
| `models/activity.js` | Kategori, pencarian/filter dan urutan aktivitas |
| `controllers/useActivityController.js` | State filter, jumlah catatan, pagination dan ukuran halaman |
| `views/` | Markup Profil, Aktivitas dan Keamanan yang diadopsi dari sumber |
| `components/AccountLayout.jsx` | Heading/breadcrumb serta penanda pratinjau bersama |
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

Pesan profil/keamanan dan penanda pratinjau memakai toast bersama di root
aplikasi. Tidak ada lagi banner pratinjau tetap atau modal informasi saat simpan
profil. Pesan validasi ditampilkan sebagai toast error; dialog Logout tetap ada.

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
