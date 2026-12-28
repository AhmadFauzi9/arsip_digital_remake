---
title: 04. Shell, sidebar dan navbar
sidebar_position: 4
---

## Alur layout

Ikon menu yang muncul di sidebar dan header halaman memakai `utils/menuIcons.js`
bersama, lalu dirender melalui Icon/resolver yang sama. Model navigation tidak
menyimpan salinan path ikon tersebut. Dashboard, guru, siswa, penugasan, berkas,
raport dan ijazah memakai konstanta ini; mode arsip/trash memilih ikon sesuai
item sidebar, bukan ikon induk. Tidak ada perubahan ukuran, warna atau jarak.
Konsep ikon pengaturan tetap sekolah/kalender/kartu identitas/gear. Dropdown
Pengaturan dan Akun memakai varian OutlineIcon bersama; ikon header/sidebar
tetap memakai sumber ikon menunya. Menu yang masih rencana tidak memperoleh halaman baru.

Halaman Berkas Siswa mendaftarkan pencarian kontekstual melalui
`controllers/usePageSearch.js`. ShellProvider menyimpan konfigurasi field;
useNavbarSearch dan NavbarSearch memakai konfigurasi yang sama pada input desktop
dan modal ponsel. Pencarian ini menyaring record berkas, tidak menampilkan hasil
pencarian halaman. Cleanup saat keluar halaman mengembalikan pencarian navigasi.
Lihat [modul student-files](18-modul-student-files.md).

Navbar sampai 640px menampilkan logo hijau dan ikon pencarian. Ikon pencarian
memakai ukuran bersama 21px, sama dengan notifikasi dan pengaturan. Navbar
menampilkan logo ponsel sedikit lebih besar (lebar 104–140px). Sidebar khusus
layar sampai 640px memakai lebar maksimal 256px, sementara tablet tetap 280px.
NavbarSearch menggunakan state/hasil pencarian yang sama untuk input desktop dan FormDialog
ponsel, sehingga algoritme/rute tidak disalin. Modal berfokus ke input; hasil
dibuka melalui Link atau Enter. Controller menutup modal saat navigasi berhasil.

Pada ponsel sampai 768px, sidebar menjadi drawer di atas navbar (lapisan 80,
backdrop 70, navbar 50), dengan logo dan tombol tutup sendiri. Konten belakang
memakai inert dan scroll halaman dikunci selama drawer terbuka. Fokus keyboard
tetap di drawer, Escape/backdrop/tombol tutup/navigasi dapat menutupnya, lalu
fokus dikembalikan. Drawer ponsel mulai tertutup tanpa kilatan sidebar desktop.

Drawer ponsel bergeser keluar selama 200ms sebelum visibility disembunyikan.
Lebar dan susunan isi tetap utuh selama animasi; class collapsed hanya berlaku
pada sidebar desktop. Backdrop tetap terpasang dan memudar bersama drawer,
lalu tidak menerima interaksi ketika tertutup. Reduced motion meniadakan transisi.

ShellProvider memisahkan preferensi sidebar desktop dari status drawer ponsel.
Perubahan breakpoint menutup drawer dan mempertahankan preferensi desktop,
sehingga resize/orientasi tidak meninggalkan backdrop atau body terkunci.
Rincian halaman responsif ada di [Responsivitas aplikasi](15-responsivitas.md).

Teks menu sidebar aktif dan induk yang terbuka memakai ketebalan 500, sama
dengan menu biasa. Warna latar/ikon tetap menjadi penanda menu aktif.
Menu aktif pada flyout sidebar mengecil juga mengikuti ketebalan teks biasa.

Sidebar memiliki judul kelompok seperti pola RADISTER: **MASTER DATA**
(Data Guru, Penugasan Guru, Data Siswa), **ARSIP AKADEMIK** (Berkas Siswa, Arsip Raport,
Ijazah, SKL, Buku Induk Siswa), dan **ADMINISTRASI** (Surat Menyurat).
Dashboard berada di atas kelompok. Judul berhuruf kapital disertai garis
horizontal, dan menjadi pemisah garis saat sidebar mengecil.

Susunan kelompok berasal dari `sections` pada `models/navigation.js`, memakai
referensi parent/submenu yang sama dengan flyout. Pengelompokan tidak menambah
route, izin atau implementasi fitur; menu nonaktif tetap nonaktif.

Grup Data Siswa berisi Data Siswa (`/master_siswa`) dan Alumni
(`/master_siswa/alumni`) khusus Admin/Superuser. Rute Alumni ikut daftar navigasi
yang sudah tersedia dan pencarian navbar; header/sidebar memakai ikon bersama.

`app/(dashboard)/layout.jsx` memanggil `DashboardShell` melalui API publik modul
`@/modules/shell`. Shell memasang provider, sidebar dan navbar sekali, lalu
menampilkan isi halaman sebagai children. Halaman berikutnya dalam grup ini
dapat memakai navigasi yang sama tanpa menyalin komponen layout.

| File di `modules/shell/` | Tanggung jawab |
| --- | --- |
| `models/navigation.js` | Susunan menu asli SI-MATSAMA, grup dan kondisi aktif |
| `models/preview.js` | Izin khusus tampilan pratinjau; identitas dibaca dari modul account |
| `controllers/ShellProvider.jsx` | State sidebar serta satu dialog bersama untuk pemberitahuan/logout |
| `controllers/useSidebarController.js` | Submenu, tooltip, flyout, klik luar, Escape dan respons ponsel |
| `controllers/useNavbarController.js` | Dropdown navbar, klik luar, Escape dan handler aksi pratinjau |
| `views/Sidebar.jsx` | Markup sidebar sumber dengan logo lengkap/ikon |
| `views/TopNavbar.jsx` | Markup navbar sumber, indikator periode aktif, pencarian, akun dan pengaturan |
| `views/DashboardShell.jsx` | Komposisi shell dan children halaman |

## Ukuran dan aset

Area menu yang digulir (`.sidebar-navigation`) memiliki jarak luar bawah 12px
sebelum kartu akun dan padding bawah 16px. Jarak luar tetap terlihat pada posisi
scroll mana pun; padding memberi ruang setelah menu terakhir saat mencapai bawah.
Aturan yang sama berlaku pada sidebar terbuka, mengecil dan overlay ponsel.
Kartu akun tetap di luar area scroll, sehingga menu tidak terlihat menyatu dengannya.

Ukuran mengikuti sumber terkini: sidebar 224px saat terbuka dan 64px saat
mengecil, melalui token pada `styles/dashboard-compact.css`. Ponsel sampai
768px memakai overlay. CSS grouped sidebar dan navbar disalin dari sumber;
stylesheet sidebar lama yang tidak dipakai tidak ikut dibawa.

Logo memakai `/logos/SI-MATSAMA_logo_putih.svg` dan
`/logos/SI-MATSAMA_icon_putih.svg`. Rubik Latin disalin dari cache build sumber
dan dimuat lokal; lisensi OFL disertakan. `Icon`, `Avatar`, `Breadcrumb` dan
`Modal` berada di `components/ui/` agar tidak dibuat ulang oleh tiap fitur.

`Image` logo sidebar memakai dimensi intrinsik aset: 1171×273 untuk logo penuh
dan 754×779 (pembulatan integer) untuk ikon. Ukuran tampilan diatur sekali pada
CSS: lebar 188px/40px, `max-width: 100%` dan `height: auto`. Aturan tinggi tetap
44px serta aturan ukuran duplikat dihapus agar tidak menimpa rasio otomatis.
Ini mengatasi peringatan Next.js akibat atribut tinggi tampilan pecahan yang
dibulatkan browser. Tinggi header sidebar tetap mengikuti layout yang ada.

## State dan aksi

Avatar default (inisial tanpa foto) pada navbar dan dropdown akun memakai
latar hijau muda #d3eadc, teks hijau tua #075443 dan garis dalam #b3d5c1 agar
berbeda dari navbar putih. Selector khusus navbar mencegah style avatar putih
bersama menimpanya. Foto profil unggahan tidak diberi lapisan warna ini.

Status sidebar hanya berada di memori. Pada pemuatan awal ponsel, provider
menutup sidebar. Pilihan membuka/mengecilkan tidak memakai cookie atau
localStorage. Ini berbeda dari sumber yang sudah memiliki akun/backend.

Menu yang belum diimplementasikan mencegah navigasi dan membuka dialog
pratinjau berupa toast. Prefetch ke route tersebut dimatikan agar tidak meminta halaman
yang belum tersedia. Profil Saya, Aktivitas Akun dan Keamanan Akun kini memakai
route nyata di modul account. Data Guru membuka `/guru/data` melalui modul
teachers dan tersedia pada pencarian navbar. Wali Kelas membuka `/wali-kelas`
pada modul teachers; `/guru/wali-kelas` mengarah ke sana. Master Jabatan tersedia di `/guru/master-jabatan`; lihat [modul Master Jabatan](12-modul-coordinators.md).
Riwayat Penugasan berada di `/guru/riwayat-penugasan`, pada submenu Penugasan Guru
dan pencarian navbar. Halaman hanya membaca penugasan lintas tahun, terpisah
dari Detail Guru yang menampilkan tahun aktif.
Master Kelas dan Periode Akademik membuka route nyata
`/settings/master/kelas` dan `/settings/master/tahun`, serta tersedia di pencarian.
Halaman Hak Akses Pengguna tersedia di `/settings/access`, menggantikan
label Pengaturan pada tautan menu. Route `/settings` mengarah ke halaman baru.
Register dan notifikasi tetap berupa keterangan pratinjau. Semua halaman tersebut belum menjalankan operasi server.

Logout meminta konfirmasi melalui `Modal` bersama. OK menjalankan navigasi
ke `/login` setelah `resetAccount()` membersihkan profil/foto, biodata guru, aktivitas dan
keamanan simulasi; Batal menutup dialog tanpa mereset data. Tidak ada sesi server yang dihapus karena
proyek belum memiliki autentikasi server. Logout juga menghapus ID sesi demo
dari sessionStorage. Identitas shell mengikuti akun login dummy, bukan Admin
tetap. Master Data/pengaturan ditampilkan bagi Admin/Superuser. Tautan dan hasil
pencarian Daftar Akun Admin hanya bagi superuser/superadmin; view dan controller
mutasinya memeriksa peran kembali. Lihat [sesi demo](16-akun-demo-dan-admin.md).

Izin pada `preview.js` hanya untuk menampilkan bentuk menu Admin. Izin tersebut
tidak boleh dipakai sebagai otorisasi saat backend nantinya dibuat.

## Menu aktif, hover dan toast

Mengikuti referensi gambar operator, menu utama aktif/induk terbuka memakai
hijau #0b8b57, submenu aktif dan hover sidebar memakai #175c4e, ikon menjadi
putih dan sudut menu 8px. Hover dropdown navbar memakai hijau dengan teks putih.
Warna hover tidak diterapkan ke menu nonaktif.

ToastProvider dan FeedbackProvider dipasang sekali di root. Modul memakai
`useFeedback`: sukses/informasi singkat ditampilkan sebagai toast, sedangkan
validasi/error membuka modal. Toast berada di kanan bawah, maksimal tiga aktif,
dan otomatis keluar setelah 4 detik termasuk saat di-hover. Animasi masuk
240ms serta keluar 180ms juga berlaku pada penutupan manual/penggantian pesan.
Preferensi reduce motion meniadakan animasi. Pesan baru dengan kunci sama
memulai ulang timer. Latar hijau muda #e7f5ed, teks #075443, aksen #0b8b57 dan
radius toast mengikuti pengaturan yang ada. Toast memakai role status; modal
validasi/error memakai alertdialog. Informasi pratinjau akun dipersingkat.
Konfirmasi Logout tetap dialog dengan Batal/OK. Jarak bawah toast 20px pada
desktop dan 16px pada ponsel, ditambah safe area perangkat.
Aturan lengkap: [pesan dan notifikasi](08-pesan-dan-notifikasi.md).

## Pencarian navbar dan heading ringkas

Form pencarian berada di samping kanan toggle sidebar. `NavbarSearch` memakai
controller `useNavbarSearch` dan model `searchPages` pada modul shell.
Pencarian mencocokkan nama/kata kunci halaman yang sudah tersedia: Dashboard,
Profil, Aktivitas dan Keamanan Akun. Klik hasil atau Enter membuka halaman;
Escape/klik luar menutup hasil. Query dihapus setelah berpindah halaman.
Pencarian siswa, NISN, kelas atau dokumen belum disambungkan ke backend.

Heading halaman memakai judul responsif 16–20px, kotak ikon 34px dan ikon 20px.
Ukuran diterapkan bersama pada dashboard dan halaman akun, tanpa mengubah
ukuran kartu statistik atau judul panel.

## Profil dan biodata satu halaman

Dropdown akun hanya memuat satu tautan Profil Saya ke `/profil`. Pencarian
`biodata`, `NIP` dan `NIY` mengarah ke hasil yang sama. Route lama `/biodata`
mengarahkan ke `/profil` melalui redirect Next.js.

## Jarak header halaman

Semua header bertanda `data-page-heading="ijazah"` memakai token
`--page-heading-gap: 20px` pada `styles/design-tokens.css`. Aturan bersama
berada di `styles/page-heading.css`. Master Kelas/Tahun menghapus gap pada
wrapper grid agar jaraknya tidak ditambahkan lagi ke margin header. Dashboard
mempertahankan gap antarseksi 20px/16px; margin bawah heading melengkapi selisih
terhadap token agar jarak ke container tetap 20px pada ponsel.

Header dan container pertama berjarak 20px pada desktop maupun ponsel untuk
dashboard, profil, aktivitas, keamanan, Data Guru, Master Kelas dan Master Tahun.
Menu berikutnya memakai marker/aturan yang sama; hindari menambah gap parent
atau margin atas container yang menyebabkan jarak ganda.

## Navbar tetap saat scroll

Navbar memakai `position: sticky; top: 0` pada `layout/top-navbar.css`.
`dashboard-shell.css` menetapkan `body:has(.dashboard-compact)` ke
`overflow-x: clip`, sehingga body tidak membentuk scroll container perantara
akibat pasangan overflow-x hidden / overflow-y auto. Scroll vertikal tetap
berlangsung pada halaman, dan navbar menempel ke viewport. Aturan dibatasi
pada shell dashboard; sidebar, modal dan daftar yang bergulir lokal tetap
memakai pengaturan masing-masing.

## Background tetap saat scroll

Background shell dashboard memakai `background-attachment: fixed` pada
`.dashboard-compact .dashboard-content` di `layout/wrapper.css`. Gambar
mengikuti viewport sehingga tidak bergerak saat konten halaman digulir.
Aturan dipakai semua menu dashboard tanpa mengubah background halaman login.

## Guru Mapel

Sidebar Penugasan Guru, pencarian navbar dan daftar rute memuat /guru/mapel untuk Admin/Superuser. Provider juga memeriksa peran sebelum mutasi. Katalog hak akses memiliki read/manage/import/export Guru Mapel sebagai rancangan; pembatas halaman saat ini tetap role Admin/Superuser, belum penegakan izin granular/backend.

## Pemisahan Data Guru dan Penugasan Guru

Dua induk setingkat berada pada bagian Master Data:

| Induk | Submenu |
| --- | --- |
| Data Guru | Daftar Guru, Guru Nonaktif |
| Penugasan Guru | Guru Mapel, Wali Kelas, Master Jabatan, Riwayat Penugasan |

utils/teacherNavigation.js menjadi satu sumber TEACHER_NAVIGATION untuk label,
rute, ikon, kata kunci dan alias. Model navigation menyaring item sesuai peran
dan menghitung active; kedua grup tidak dimasukkan lagi ke Arsip Akademik.
useSidebarController tetap memakai grup yang memuat item aktif untuk membuka
induk otomatis; panjang submenu mengikuti jumlah item, termasuk mode flyout
dan drawer ponsel. Pencarian navbar menurunkan enam entri dari konfigurasi sama.
Kata kunci Data Guru tetap menemukan Daftar Guru; Penugasan Guru menemukan
keempat halaman penugasan, bukan route induk kosong yang baru.

teacherBreadcrumbItems menghasilkan Beranda → nama induk → halaman. Induk
pengelompokan ditampilkan sebagai teks tanpa tautan karena tidak memiliki
halaman tersendiri. Enam view memakai helper tersebut; halaman /guru/data
berjudul Daftar Guru. URL, alias lama, provider, data dan pembatas peran tidak
diubah. Data Guru tetap nama kelompok/konsep pada panduan dan dialog fitur.

## Ikon Data Guru dan Penugasan Guru

| Menu | Ikon Font Awesome lokal |
| --- | --- |
| Data Guru (induk) | users |
| Daftar Guru | address-card |
| Guru Nonaktif | user-lock |
| Penugasan Guru (induk) | clipboard-check |
| Guru Mapel | chalkboard-user |
| Wali Kelas | graduation-cap |
| Master Jabatan | sitemap |
| Riwayat Penugasan | clock-rotate-left |

Kedelapan bentuk berbeda dan memakai Font Awesome Solid lokal, tanpa CDN.
MENU_ICONS menyimpan props name/source bagi ikon baru; path SVG lama tetap
didukung melalui menuIconProps pada renderer sidebar/flyout. TEACHER_NAVIGATION
memilih ikon setiap menu; teacherPageIconProps mengambil objek yang sama untuk
header keenam halaman. Mengganti ikon cukup di konfigurasi, bukan terpisah pada
view. fontAwesome.mjs menambah pemetaan users/clipboard-check/user-lock ke font
6.4.0 lokal yang sudah ada. Ukuran/warna header dan sidebar mengikuti CSS semula.

## Mata Pelajaran

Pengaturan navbar dan pencarian halaman menuju /settings/master/mapel, khusus Admin/Superuser. Ikon book-open berasal dari MENU_ICONS.subjectMaster dan sama dengan header. Tidak menambah induk sidebar atau mengubah kelompok Data Guru/Penugasan Guru.

## Penilaian dan kesiapan route

Setor Nilai (/setor-nilai) muncul untuk Admin/Superuser/Guru/Wali dan memakai
ikon MENU_ICONS.gradeSubmission pada sidebar/header. Pencarian menolak hasil
Setor Nilai untuk siswa. Sidebar kini mengikuti href dan disabled dari model menu;
daftar allowlist kedua di handleNavigation dihapus karena menahan menu baru
yang halamannya sudah tersedia. Item yang belum dibuat tetap disabled tanpa
href. Verifikasi konsistensi dengan node frontend/scripts/verify-navigation.mjs.

## Ukuran dan ikon dropdown navbar

Dropdown Pengaturan mengikuti ukuran item Akun melalui .top-navbar-dropdown-link:
min-height 32px, padding 7px 10px, gap 8px dan teks 12px. Ikon kedua dropdown
16×16px dan tidak menyusut. Aturan tidak disalin ke selector dropdown khusus akun.
Tinggi total popover mengikuti jumlah item; blok identitas pada Akun dipertahankan.
Lebar dan tujuan tautan, badge aktif, hover, pemisah serta warna Logout tetap.

Semua ikon item pada kedua dropdown memakai OutlineIcon: gear, sekolah, kalender,
buku, kartu identitas, tambah pengguna serta ikon akun/logout yang sudah ada.
Register juga memakai outline bila kelak ditampilkan. Varian baru ditambahkan
pada komponen SVG bersama tanpa mengganti ikon header/sidebar atau toolbar aplikasi.
