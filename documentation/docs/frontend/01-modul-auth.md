---
title: 01. Modul auth dan komponen bersama
sidebar_position: 1
---

## Tanggung jawab file

Jalur relatif terhadap `frontend/src/`.

| File | Tanggung jawab |
| --- | --- |
| `app/(auth)/login/page.jsx` | Route tipis LoginView |
| `modules/auth/index.js` | Ekspor publik view dan provider |
| `modules/auth/context.js` | API provider/hook sesi untuk modul lain |
| `modules/auth/models/login.js` | Nilai awal dan pesan pemulihan |
| `modules/auth/models/previewAccounts.js` | Validasi akun admin, username global dan perubahan akun siswa sendiri |
| `modules/auth/controllers/PreviewSessionProvider.jsx` | Akun staff + turunan akun siswa, login, sesi demo dan mutasi akun |
| `modules/auth/controllers/useLoginController.js` | State form, mata, submit dan feedback |
| `modules/auth/views/LoginView.jsx` | Markup login dan petunjuk akun dummy |
| `modules/auth/views/PreviewPortal.jsx` | Redirect tanpa sesi dan remount saat akun berganti |
| `data/preview-accounts.js` | Fixture staff dan petunjuk login lima peran; siswa aktual dari StudentRecordsProvider |
| `utils/previewCredentials.js` | Sandi dummy awal/reset bersama untuk fixture, guru dan siswa |
| `utils/previewRoles.js` | Label dan pemeriksaan peran bersama |

## Alur

Provider sesi dipasang pada root layout. Login controller memanggil signIn dengan
username/email dan sandi. Akun aktif yang cocok membuka `/home`; kegagalan melalui
modal useFeedback. Password form dikosongkan setelah berhasil. PreviewPortal
membungkus provider dashboard agar pergantian akun memasang ulang state portal.
Logout membersihkan ID sesi demo.

ID sesi berada di sessionStorage; registry dan sandi dummy berada di memori
JavaScript/fixture publik. Tidak ada API atau token. Ini belum pelindung data
nyata. Lihat [batas dan verifikasi](16-akun-demo-dan-admin.md) serta
[daftar login](../panduan-menu/01-login.md).
