---
title: 01. Modul auth dan komponen bersama
sidebar_position: 1
---

## Tanggung jawab file

Semua jalur berikut relatif terhadap `frontend/src/`.

| File | Tanggung jawab |
| --- | --- |
| `app/page.jsx` | Mengarahkan `/` ke `/login` |
| `app/(auth)/layout.jsx` | Pembungkus halaman auth |
| `app/(auth)/login/page.jsx` | Menggunakan `LoginView` dari API publik modul |
| `modules/auth/index.js` | Ekspor publik modul |
| `modules/auth/models/login.js` | Nilai awal dan pesan pratinjau |
| `modules/auth/controllers/useLoginController.js` | State username, password, mata, pesan dan handler |
| `modules/auth/views/LoginView.jsx` | JSX asli login dan pemakaian controller |
| `components/ui/Icon.jsx` | Renderer ikon bersama |
| `utils/fontAwesome.mjs` | Memilih font atau SVG lokal |
| `styles/login-reference.css` | Geometri login dan breakpoint responsif |

## Alur

Alur dimulai dari route `/login`: `page.jsx` memanggil ekspor `LoginView` dari
`modules/auth/index.js`. View memakai `useLoginController`, lalu menghubungkan
input dan tombol ke nilai/handler yang dikembalikan hook tersebut.

| Pemicu pengguna | Fungsi/state | Hasil pada layar |
| --- | --- | --- |
| Mengetik username | `setName` mengubah `name` | Input mengikuti ketikan |
| Mengetik password | `setPassword` mengubah `password` | Input disamarkan secara awal |
| Menekan mata | `setShowPassword` membalik `showPassword` | Tipe input berubah antara text dan password |
| Menekan MASUK | `handleSubmit` mencegah submit, mengosongkan password dan `router.push("/home")` | Dashboard pratinjau terbuka |
| Menekan Lupa password? | `handleForgotPassword` mencegah navigasi dan mengganti `message` | Pesan pemulihan belum tersedia |

`initialLoginForm` menyediakan nilai awal kosong. `recoveryPreviewMessage`
hanya didefinisikan sekali di model. Controller dapat
dibaca seperti petugas yang menerima tindakan pengguna, lalu memberi view
nilai baru untuk ditampilkan; view tidak perlu mengetahui proses backend.

Prefetch link lupa password dimatikan karena route pemulihan belum tersedia.

Tidak ada `fetch`, localStorage, token, sesi atau API autentikasi dalam modul ini.
Nilai `loading`, `cooldown` dan `isCooldown` masih konstanta pratinjau untuk
menjaga markup sumber; belum ada proses masuk atau pembatasan percobaan nyata.

## Batas modul dan verifikasi

Refactor memindahkan file model/controller/view ke `modules/auth` tanpa mengubah
markup atau className. Handler MASUK kemudian diperbarui untuk membuka dashboard
pratinjau. Komponen `Icon`, pemetaan ikon dan CSS dipakai
kembali. Model dan controller tidak memiliki salinan kedua di folder lama.

Jalankan lint dan build frontend. Periksa `/login`, input wajib, ikon mata,
navigasi MASUK dan pesan lupa password pada browser. Refactor tidak membuktikan backend
berfungsi; backend belum ada.
