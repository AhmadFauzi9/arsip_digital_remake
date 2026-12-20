---
title: 01. Riwayat perubahan dan verifikasi
sidebar_position: 1
---

## 20 Desember 2026 — Fondasi login

Login disalin dari SI-MATSAMA di WSL. Markup, logo, ilustrasi, divider, CSS dan
ikon dipakai kembali. Interaksi masuk/pemulihan dibatasi pada pratinjau.
Backend Go, MySQL, sidebar dan dashboard belum dibuat.

Pemeriksaan saat implementasi: build dan lint lulus; Chromium headless memeriksa
desktop 1440x900 dan ponsel 390x844, gambar termuat dan tidak ada scroll
horizontal. Input wajib, ikon mata, pesan masuk/pemulihan, redirect `/`, serta
tidak adanya POST dan localStorage juga diperiksa. Kesamaan piksel dengan
aplikasi asal belum dibandingkan langsung.

## 20 Desember 2026 — pnpm dan versi RADISTER

Package manager diganti ke pnpm 12.23.0. Next.js dipatok 14.2.35 dan React/React
DOM 18.3.1 berdasarkan lockfile/paket terpasang RADISTER. Konfigurasi Next.js
dan ESLint disesuaikan. `pnpm build`, `pnpm lint`, serta instalasi offline
`--frozen-lockfile` lulus. Login mengembalikan HTTP 200.

## 20 Desember 2026 — Teks lupa password

`.sim-forgot` memakai `display: block` agar rata kanan dan margin bekerja.
Pemeriksaan browser: jarak dari tombol 17px pada desktop, 14px pada ponsel;
keduanya rata kanan dan tanpa overflow horizontal.

## Dokumentasi Docusaurus dan struktur modular

Situs Docusaurus 3.9.2 mengikuti pola SI-MATSAMA: sidebar kategori, halaman
modul, panduan dan diagram Mermaid. Isi khusus proyek baru, bukan salinan
klaim backend SI-MATSAMA. Modul auth mengelompokkan MVC, API publik modul
dipakai route, dan ESLint membatasi sebagian arah import. `AGENTS.md`
menetapkan kewajiban dokumentasi dan modular/DRY untuk pekerjaan selanjutnya.

Lint dan build frontend lulus dari cache bersih. Interaksi login diperiksa
ulang dengan Chromium headless; screenshot desktop 1440x900 dan ponsel 390x844
identik byte demi byte dengan screenshot sebelum refactor. Ini membandingkan
proyek baru sebelum/sesudah refactor, bukan perbandingan dengan SI-MATSAMA asal.

Build Docusaurus dan instalasi offline `--frozen-lockfile` lulus setelah
Webpack dikunci 5.105.0. Pengaturan kompatibilitas dan skrip donasi core-js
dicatat di `documentation/pnpm-workspace.yaml`. Dokumentasi memakai port 3003
karena port 3001 dipakai layanan lain saat pemeriksaan.

Pemeriksaan browser dokumentasi lulus: kedelapan halaman sidebar mengembalikan
HTTP 200, diagram Mermaid dirender, menu navigasi ponsel dapat dibuka, dan
tidak ada error JavaScript. [Screenshot dokumentasi](/evidence/documentation-desktop.png)
menunjukkan kategori dan halaman arsitektur yang sudah tersedia.

## Dashboard, sidebar dan alur pratinjau

Dashboard SI-MATSAMA disalin menjadi modul `dashboard`, dengan shell navigasi
pada modul `shell`. Banner kampus, empat kartu, tiga panel grafik, aktivitas,
logo/sidebar dan navbar mengikuti sumber. Data grafik sumber dipusatkan pada
model dan tetap bertanda **Data contoh**. Statistik atas menggunakan fixture
pratinjau; tidak membaca data siswa, guru, kelas atau tahun ajaran asli.

MASUK kini membuka `/home`; `/dashboard` menjadi alias. Sidebar dapat dibuka,
dikecilkan dan menampilkan submenu/flyout. Pilihan halaman yang belum dibuat
memunculkan dialog pratinjau. Logout meminta konfirmasi dan kembali ke login.
Ikon, modal, breadcrumb dan avatar dipakai bersama; Rubik dimuat lokal.

Browser Chromium headless memeriksa alur login–dashboard–logout, 4 kartu dan 3
grafik, refresh, lebar sidebar 224/64px, submenu/flyout, pilihan pratinjau,
register/profil, logout Batal/OK, alias `/dashboard`, serta penutupan sidebar
ponsel dengan Escape. Viewport 1440, 1024, 768 dan 390px tidak mengalami
overflow horizontal. Tidak ditemukan request API/POST, cookie, penyimpanan
akun atau error browser dalam pemeriksaan tersebut.

Screenshot [desktop](/evidence/dashboard/desktop-1440.png) dan
[ponsel](/evidence/dashboard/mobile-390.png) menjadi bukti pratinjau ini.
Belum ada perbandingan piksel seluruh dashboard beserta shell terhadap
aplikasi SI-MATSAMA yang berjalan. Backend, autentikasi dan MySQL belum dibuat.

Lint, build frontend dari cache bersih dan build dokumentasi lulus. Handler
navigasi bersama diperiksa ulang setelah perapian DRY. Screenshot login desktop
setelah membuka/keluar dashboard tetap identik dengan bukti login sebelumnya.

## 21 Desember 2026 — Kartu grafik lebih pendek

Ketiga kartu grafik diperpendek melalui CSS bersama: padding vertikal 14px,
tinggi minimum isi 148px, donut maksimal 156px, SVG ijazah maksimal 124px,
serta jarak legenda/baris yang lebih rapat. Tidak ada perubahan data atau handler.

Pemeriksaan browser: pada viewport 1600px tinggi kartu turun dari sekitar
244px menjadi 214px; pada 1440px dari 226px menjadi 214px. Pada ponsel 390px,
isi kartu tetap muat. Ketiga ukuran layar tidak mengalami overflow horizontal
atau isi kartu melampaui tinggi kontainernya.
[Screenshot kartu terbaru](/evidence/dashboard/compact-chart-cards.png).

## 21 Desember 2026 — Profil, aktivitas, keamanan dan logout

Tiga halaman akun diadopsi dari SI-MATSAMA menjadi modul `account`, dengan
CSS sumber, layout, form dan tabel yang dipakai ulang. Route `/profil`,
`/riwayat-akun` dan `/keamanan-akun` kini dapat dibuka dari navbar.
`AccountProvider` menjadi sumber tunggal identitas/foto, aktivitas dan status
simulasi. Shell menggunakan ekspor publik account tanpa ketergantungan balik.

Profil mendukung edit identitas, foto lokal maksimal 1 MB, validasi password,
simpan/batal dan sinkronisasi identitas pada navbar/sidebar. Aktivitas memuat
dua contoh awal dan tindakan simulasi terbaru. Keamanan menyediakan langkah
coba Authenticator, cadangan, email dan sesi, dengan penanda simulasi. QR/kunci
dan kode pemulihan nyata tidak dibuat. Logout OK mereset seluruh state lalu
menuju login; Batal mempertahankan state.

Pemeriksaan dilakukan pada proyek baru di port 3100, karena port 3000 mengarah
ke SI-MATSAMA sumber. Lint dan browser Chromium headless lulus: navigasi akun,
validasi username/email/password, mata password, penolakan tipe/ukuran foto,
pratinjau/simpan foto, sinkronisasi identitas, batal profil, simulasi keamanan,
aktivitas, logout Batal/OK dan reset data. URL blob foto tercabut setelah logout.
Tidak ditemukan request API/POST, cookie, browser storage atau error browser.
Ketiga halaman diuji pada desktop 1440px dan ponsel 390px tanpa overflow horizontal.

Bukti [Profil](/evidence/account/profil-desktop.png),
[Aktivitas](/evidence/account/riwayat-akun-desktop.png),
[Keamanan](/evidence/account/keamanan-akun-desktop.png) dan
[Profil ponsel](/evidence/account/profil-mobile.png) tersedia. Belum ada
perbandingan piksel dengan aplikasi sumber yang berjalan. Semua data sementara;
autentikasi, email, keamanan dan database nyata belum terhubung.

Build frontend dari cache bersih dan build Docusaurus lulus sesudah penambahan
halaman akun. Frontend tetap Next.js 14.2.35, React 18.3.1 dan pnpm; tidak ada
dependensi backend atau library pembuat OTP/QR yang ditambahkan.

## 21 Desember 2026 — Ikon akun outline

Ikon Profil, Aktivitas Akun, Keamanan Akun dan Logout pada dropdown akun
diganti menjadi outline. Judul ketiga halaman memakai komponen SVG bersama
`OutlineIcon` yang sama. Ukuran, warna, label dan handler tetap mengikuti
implementasi sebelumnya; ikon lain tidak diganti.

Lint dan pemeriksaan browser lulus. Dropdown memakai empat SVG dengan
`fill="none"` berukuran 16px; ketiga heading memakai SVG outline yang sama.
Navigasi akun dan konfirmasi Logout tetap bekerja.
[Bukti tampilan menu](/evidence/account/outline-menu.png).

## Menu aktif/hover dan notifikasi toast

Warna aktif/hover navigasi mengikuti gambar operator: hijau utama #0b8b57,
submenu/hover sidebar #175c4e, teks/ikon putih dan sudut 8px. Hover dropdown
navbar memakai hijau. Informasi pratinjau, hasil/validasi profil, langkah
keamanan dan lupa password dipindahkan ke ToastProvider bersama. Banner akun
tidak lagi muncul di alur halaman. Toast dapat ditutup, maksimal tiga dan
otomatis hilang setelah 7 detik, ditunda saat hover/fokus. Konfirmasi Logout
tetap dialog. Tidak ada penambahan backend atau dependensi.

Lint dan pemeriksaan browser lulus: warna aktif/hover sesuai token, toast
informasi/error/simpan muncul, banner akun hilang, konfirmasi Logout tetap ada,
toast menutup otomatis dan halaman ponsel tidak meluber. Tidak ada error
JavaScript dalam pemeriksaan. Bukti [desktop](/evidence/account/toast-desktop.png)
dan [ponsel](/evidence/account/toast-mobile.png).

## Toast lebih kontras dan otomatis 4 detik

Toast informasi memakai latar hijau tua #075443, teks putih, aksen hijau muda,
bingkai putih dan bayangan lebih tegas. Toast error memakai merah tua #9f2433.
Durasi menjadi 4 detik tanpa penundaan hover/fokus; tombol tutup tetap tersedia.
Pesan baru dengan kunci yang sama mengulang timer. Perubahan menggantikan
perilaku 7 detik pada catatan sebelumnya.

Lint dan pemeriksaan browser lulus untuk warna informasi/error, tombol tutup,
serta penutupan otomatis sekitar 4 detik meskipun toast sedang di-hover.
[Bukti kontras toast](/evidence/account/toast-contrast.png).

## Revisi palet toast lebih lembut

Atas permintaan operator, latar toast informasi diganti biru muda #eff6ff,
teks biru tua #1e3a5f dan aksen biru #3b82f6. Toast error memakai merah muda
#fff1f2 dengan teks merah tua #881337. Durasi otomatis tetap 4 detik.

## Toast hijau muda dan sudut lebih membulat

Toast informasi diselaraskan dengan tema: latar #e7f5ed, teks #075443,
aksen/ikon #0b8b57 dan border #a7d9bf. Border radius diperbesar dari 12px
menjadi 18px pada toast bersama. Warna error tetap merah muda dan durasi
otomatis tetap 4 detik.

## Outline putih toast dihapus

Lapisan shadow putih luar 2px dihapus sesuai permintaan operator. Border hijau,
latar hijau muda, radius 18px, bayangan dan durasi otomatis 4 detik dipertahankan.

## Pencarian navbar dan header lebih kecil

Form pencarian halaman ditambahkan di samping toggle sidebar dengan model,
controller dan view terpisah di modul shell. Hasil menavigasi halaman yang
sudah tersedia; pencarian data arsip belum memakai API. Judul halaman menjadi
16–20px, kotak ikon 34px dan ikon 20px pada dashboard serta halaman akun.

## Penyempurnaan Aktivitas Akun

Halaman memakai tiga ringkasan (total, tindakan simulasi dan keamanan), tabel
dengan ikon/kategori/badge sumber, pencarian, filter gabungan, reset, keadaan
kosong serta pagination 5/10/25 baris. Riwayat tetap berasal dari provider yang
sama, maksimal 200 catatan sementara; tidak ditambah data palsu untuk mengisi UI.
Model dan controller aktivitas dipisahkan dari view. Tabel dapat digeser pada
ponsel, sedangkan filter dan ringkasan tersusun vertikal.

Pemeriksaan browser lulus untuk pencarian, filter jenis/sumber, reset dan
keadaan kosong, tanpa overflow halaman pada 320/390/768px. Enam tindakan
profil dicoba melalui UI; ringkasan menjadi total 8 dan simulasi 6. Pagination
5 baris membagi hasil menjadi 5+3, filter sumber mengembalikan halaman pertama
dan membagi simulasi menjadi 5+1. Lint lulus. Bukti tampilan:
[desktop](/evidence/account/activity-enhanced-desktop.png) dan
[ponsel](/evidence/account/activity-enhanced-mobile.png).

## Aktivitas Akun disederhanakan dan dipadatkan

Atas koreksi operator, tiga kartu ringkasan dihapus dan jumlah catatan dipindah
ke judul kartu. Tampilan memakai satu kartu dengan toolbar pencarian/filter
rounded, tiga kolom tabel dan pagination singkat. Ikon tanpa kotak, teks baris
reguler 12px dan metadata lebih redup menggantikan tipografi tebal/berulang.
Kolom Jenis, subtitle tiap baris dan deskripsi header dihapus dari tampilan;
filter jenis tetap tersedia. Catatan privasi menjadi disclosure yang bisa dibuka.
Perilaku pencarian/filter/pagination, sumber data dan batas memori tetap sama.

Pemeriksaan browser: pencarian/filter/reset dan keadaan kosong berjalan,
pagination tetap membagi 8 catatan menjadi 5+3 serta sumber simulasi menjadi
5+1. Halaman muat pada 320/390px; disclosure privasi dapat dibuka. Baris tabel
desktop sekitar 46px. Lint lulus. Bukti versi ringkas:
[desktop](/evidence/account/activity-compact-desktop.png) dan
[ponsel](/evidence/account/activity-compact-mobile.png).

## Perbaikan bingkai fokus pencarian aktivitas

Outline hijau umum `account.css` bertumpuk dengan bingkai pencarian rounded.
Override khusus input pencarian menghapus outline internal; fokus tetap
ditunjukkan oleh bingkai dan glow pembungkus. Kontrol lain tetap memakai
indikator fokus sebelumnya.

## Penyelarasan radius kartu dan container

Radius kartu/container utama disatukan 16px dan panel bersarang 12px melalui
`design-tokens.css`. Dashboard, banner, profil, aktivitas, keamanan dan dialog
mengambil token yang sama; breakpoint ponsel tidak mengganti radius utama.
Dropdown memakai token 12px dan toast tetap 18px. Login sumber serta bentuk
lingkaran/pill dipertahankan. Kelas `ui-card`, `ui-container`, `ui-inset` dan
aturan `AGENTS.md` menjadi acuan wajib menu berikutnya.

Lint dan pemeriksaan browser lulus: sembilan permukaan dashboard, kartu profil,
aktivitas dan keamanan memakai 16px pada viewport 1440/390px; panel bersarang
12px, dropdown 12px dan konfirmasi Logout 16px. Tidak ada overflow halaman
atau error JavaScript. Radius kartu login ponsel tetap 26px sesuai sumber.

## Pengelompokan sidebar mengikuti RADISTER

Judul MASTER DATA, ARSIP AKADEMIK dan ADMINISTRASI ditambahkan dengan garis
pemisah. Data Guru/Siswa masuk Master Data, parent arsip dan Buku Induk masuk
Arsip Akademik, Surat Menyurat masuk Administrasi. Dashboard tetap di atas.
Kelompok memakai model `sections` dengan renderer parent/link yang sama,
sehingga submenu dan flyout tidak diduplikasi. Menu/izin/nonaktif tetap mengikuti
model sebelumnya; Surat Menyurat dipindah ke kelompok Administrasi.

Lint dan pemeriksaan browser lulus: tiga kelompok, penempatan guru/siswa,
submenu terbuka, heading berubah garis saat collapsed, flyout dan link pratinjau
berfungsi. Pada 390px tidak ada overflow horizontal atau error JavaScript.
[Bukti sidebar](/evidence/dashboard/sidebar-sections.png).


## Radius utama diperbesar menjadi 20px

Token --radius-card dinaikkan dari 16px menjadi 20px agar kartu profil lebih
membulat. Seluruh kartu/container utama, termasuk dialog, mengikuti token
yang sama. Panel inset tetap 12px dan toast tetap 18px. Aturan menu berikutnya
dan panduan token desain ikut diperbarui.

## Radius 24px dan toast kanan bawah

Token radius kartu/container utama dinaikkan menjadi 24px. Seluruh menu yang
memakai token mengikuti nilai yang sama; panel inset tetap 12px dan toast
18px. Toast dipindah ke kanan bawah dengan jarak 20px desktop/16px ponsel
ditambah safe area, dan tetap menutup otomatis setelah 4 detik.

Pemeriksaan browser pada lebar 1440/390px lulus: kartu profil 24px, posisi
toast tepat di kanan bawah, tidak ada overflow horizontal dan timer menutup
toast. Dokumentasi serta aturan proyek diperbarui. Source, aset lokal dan
dokumentasi disiapkan untuk repository `AhmadFauzi9/arsip_digital_remake`;
dependensi, cache, hasil build dan file environment tidak masuk version control.

Build frontend (termasuk lint) dan Docusaurus lulus. Pemeriksaan repository
sebelum push memastikan source/aset/dokumentasi terpilih tanpa folder generated
atau environment. Whitespace bawaan dua aset SVG dan lisensi Rubik dipertahankan
untuk menjaga salinan sumber; tidak memengaruhi build.

## Radius akhir pilihan operator: 20px

Operator mengembalikan `--radius-card` dari 24px menjadi 20px setelah mencoba
langsung. Nilai tersebut dipertahankan dan dokumentasi/token acuan menu baru
diselaraskan. Posisi toast kanan bawah dan token radius lain tidak diubah.
