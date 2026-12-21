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
    access/                    Katalog izin fitur, pengguna dan editor akses pratinjau
    master/                    Kelas, tahun aktif, penugasan bersama dan halaman pengaturan
    teachers/                  Model guru contoh, penugasan wali kelas, provider/controller dan tabel/form
    coordinators/              Katalog jabatan dan penugasan beberapa guru per tahun
  components/ui/               Icon, Avatar, Breadcrumb dan Modal bersama
                               TooltipProvider terdelegasi untuk seluruh halaman
                               FeedbackProvider membagi pesan toast dan modal
  utils/fontAwesome.mjs        Pemetaan ikon bersama
  utils/identity.js            Tanggal Jakarta dan aturan identitas bersama akun/master guru
  hooks/useObjectUrl.js        Pembuatan dan pencabutan URL foto sementara
  styles/                      Style dasar, ikon dan login sumber
documentation/
  docs/                        Satu sumber isi dokumentasi
  static/evidence/             Screenshot dan manifest sumber per fitur
backend/                       Belum diimplementasikan
```

MVC berada di dalam setiap modul fitur. Ini menjaga file yang saling berkaitan
tetap berdekatan dan menghindari satu controller/view besar untuk seluruh aplikasi.

Untuk integrasi penugasan awal, teachers/context.js dan coordinators/context.js
adalah pintu publik khusus provider/context agar dependensi lintas fitur tidak
menarik view kembali. coordinators/contracts.js mengekspor kontrak model murni.
Route tetap memakai index.js. Orkestrasi validasi sebelum mutasi dijelaskan di
[Penugasan awal guru](../frontend/13-penugasan-awal-guru.md).

Alias `@/*` di `frontend/jsconfig.json` dipetakan langsung ke `./src/*`, relatif
terhadap file konfigurasi. `baseUrl` tidak diperlukan dan dihapus karena sudah
deprecated di TypeScript 6. Tidak ada penambahan `ignoreDeprecations`; JSX dan
impor `@/…` tetap digunakan. Acuan:
[migrasi baseUrl TypeScript 6](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-6-0.html#deprecated---baseurl).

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

`TeachersProvider` juga berada di layout dashboard agar perubahan Data Guru
bertahan selama navigasi internal. Modul teachers mandiri dari account dan shell;
aturan identitas yang sama dipindahkan ke utilitas bersama. Dialog form, menu
aksi baris dan pagination berada di `components/ui` untuk menu master berikutnya.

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

## Input dengan tombol kosongkan

Gunakan `components/ui/ClearableInput.jsx` untuk input teks, email, telepon,
password, pencarian dan tanggal. Komponen menerima props input native, `value`
dan `onValueChange(value)`; callback yang sama dipakai saat mengetik dan
mengosongkan agar state form serta hasil pencarian selalu sinkron. Input tanpa
value terkontrol menyimpan state lokal dan mengikuti reset form native.
`clearLabel` memberi nama tombol yang spesifik; `clearOffset` menyisakan ruang
untuk tombol lain seperti mata password. Ref diteruskan ke input asli.

Silang hanya muncul saat nilai terisi dan input dapat diedit. Klik atau aktivasi
keyboard mengosongkan lalu memfokuskan input, tanpa submit form. Dropdown select,
checkbox, radio, hidden dan input file tetap native. Tombol clear native pencarian
disembunyikan untuk mencegah ikon ganda. Style ada di `clearable-input.css`.
Komponen dipakai pada login, navbar, akun/biodata/keamanan/aktivitas serta form,
pencarian dan ekspor Data Guru. Setiap input teks baru memakai komponen yang sama.

## Bantuan melalui ikon informasi

Gunakan `components/ui/InfoHint.jsx` untuk penjelasan tambahan yang dibuka
dengan ikon i, mengikuti pola RADISTER. Props `label` menamai pemicu, `title`
menamai kotak dan `children` berisi penjelasan. Style bersama berada di
`styles/components/info-hint.css`. Jangan menyembunyikan nilai/status utama,
validasi atau keputusan konfirmasi ke komponen ini; feedback tetap melalui
useFeedback. Pemakaian awal mencakup seluruh teks bantuan di Hak Akses Pengguna.

## Toolbar aksi

Gunakan ActionToolbar untuk toolbar aksi menu, mengikuti desain Data Guru.
Komponen menerima daftar aksi dari controller/view, tanpa aturan bisnis fitur.
Lihat [acuan toolbar bersama](../frontend/11-toolbar-bersama.md) untuk props,
ikon, warna dan perilaku. Data Guru dan Wali Kelas sudah memakai komponen ini.
