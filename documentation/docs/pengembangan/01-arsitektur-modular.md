---
title: 01. Modular, MVC dan DRY
sidebar_position: 1
---

## Struktur yang digunakan

```text
frontend/src/
  app/                         Routing dan layout Next.js
  modules/
    auth/
      index.js                 Pintu masuk publik: LoginView
      models/login.js          Nilai awal dan pesan pratinjau
      controllers/             Hook state dan interaksi login
      views/                   JSX login
    dashboard/                 Model statistik contoh, controller refresh, view dan grafik
    shell/                     Model menu, controller UI, sidebar/navbar dan layout
    account/                   State akun, profil, aktivitas dan keamanan simulasi
  components/ui/               Icon, Avatar, Breadcrumb dan Modal bersama
  utils/fontAwesome.mjs        Pemetaan ikon bersama
  hooks/useObjectUrl.js        Pembuatan dan pencabutan URL foto sementara
  styles/                      Style dasar, ikon dan login sumber
documentation/
  docs/                        Satu sumber isi dokumentasi
  static/evidence/             Screenshot dan manifest sumber per fitur
backend/                       Belum diimplementasikan
```

MVC berada di dalam setiap modul fitur. Ini menjaga file yang saling berkaitan
tetap berdekatan dan menghindari satu controller/view besar untuk seluruh aplikasi.

## Arah dependensi

```mermaid
flowchart LR
  Route[Routing Next.js] --> Public[index.js modul auth]
  Public --> View[LoginView]
  View --> Controller[useLoginController]
  Controller --> Model[Model login]
  View --> Shared[Icon dan style bersama]
```

Halaman mengimpor `LoginView` dari `@/modules/auth`. Di dalam modul, gunakan
import relatif untuk file internal. Modul lain tidak mengimpor detail internal
modul auth. Kode di `components` dan `utils` tidak bergantung pada fitur.

Modul `dashboard` membaca identitas pratinjau dari ekspor publik `useShell`
di `@/modules/shell`. Sidebar/navbar ditempatkan sekali di layout grup dashboard,
sehingga halaman berikutnya dapat memakai shell yang sama tanpa menyalin menu.

`AccountProvider` membungkus shell di layout dashboard. Modul shell memakai
`useAccount` publik untuk membaca identitas dan reset logout. Modul account
tidak mengimpor shell: view, controller dan modelnya mandiri, sehingga tidak
terbentuk ketergantungan melingkar. Semua foto memakai hook URL bersama.

ESLint memeriksa import alias routing ke detail modul dan import alias kode
bersama ke fitur/routing. Pemeriksaan ini belum mencakup seluruh kemungkinan
jalur relatif; tinjauan perubahan tetap diperlukan.

## Penerapan DRY

- Pesan pratinjau dan nilai awal hanya didefinisikan pada model login.
- Interaksi form berada pada satu controller, bukan disalin ke route dan view.
- Seluruh ikon memakai komponen `Icon` dan pemetaan font/SVG yang sama.
- Halaman cukup merangkai modul; jangan menyalin isi view untuk rute lain.
- Komponen khusus fitur tetap di dalam fitur. Pindahkan menjadi komponen bersama
  saat ada pemakaian bersama yang nyata, bukan karena dugaan kebutuhan.
- Jangan menyalin isi panduan ke README; tautkan ke dokumentasi utama.

## Menambahkan fitur berikutnya

Gunakan [token desain bersama](03-token-desain.md) untuk radius kartu/container;
aturan yang sama berlaku pada menu saat ini maupun menu selanjutnya.

1. Tetapkan alur frontend yang diminta pengguna.
2. Buat modul bernama sesuai fitur dengan hanya file yang dibutuhkan.
3. Pisahkan data, interaksi, dan JSX; ekspor komponen melalui `index.js`.
4. Gunakan kembali komponen/fungsi/style yang sudah ada.
5. Tambahkan route tipis, panduan menu dan catatan teknis modul.
6. Jalankan pemeriksaan yang sesuai dan catat hasilnya.

Backend Go dan MySQL baru dikerjakan ketika pengguna meminta tahap backend.
