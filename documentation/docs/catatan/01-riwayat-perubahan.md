---
title: 01. Riwayat perubahan dan verifikasi
sidebar_position: 1
---

## Data RADISTER menjadi nilai awal Pengaturan Raport, tanpa tanda tangan

Sesuai permintaan pengguna, data lembaga pada gambar RADISTER menjadi default:
yayasan/sekolah, NSM/NPSN, alamat/kontak, nama/NIPY kepala, judul, tanggal,
tempat dan tenggat. Logo yang sama disalin ke
`frontend/public/logos/madrasah-report-default.png` (447.853 byte). Hanya field
referensi yang dibutuhkan dibaca dari RADISTER secara read-only; tidak ada
tanda tangan, kredensial atau kode koneksi sumber yang dimasukkan ke aplikasi.
Tanda tangan kepala kosong dan konfigurasi wali awal kosong.

Periode awal bersama menjadi 2027/2028 Ganjil sesuai gambar. Konstanta pada
utils/academicPeriod.js dipakai initialAcademicPeriod, contoh penugasan Guru
Mapel dan contoh leger agar 22 siswa bernilai tetap tersedia pada periode awal.
Riwayat penugasan tidak dimigrasi. Tanggal 30 Desember 2026, tenggat 28 Desember
2026 dan tempat Blokagung ditanam hanya pada periode awal tersebut; periode
lain tetap terpisah. Identitas lembaga dipakai lintas periode.

Model menerima path logo bawaan secara khusus; URL/path gambar lain tetap
ditolak dan logo bawaan tidak dapat dipakai sebagai nilai tanda tangan lewat
validator. Upload gambar pengguna tetap melalui validasi MIME/ukuran/decode
yang sama. Default hanya membentuk sesi awal baru, tidak menimpa state yang
sedang dibuka melalui hot reload. Muat ulang halaman untuk memuat nilai awal.

Pemeriksaan: verify-report-settings, verify-academic-period dan verify-ledger
lulus; termasuk identitas persis sumber, PNG valid di bawah 1 MB, tanda tangan
kosong, tanggal tidak bocor ke periode lain dan contoh nilai pada periode baru.
Lint serta build frontend berhasil (50 halaman). Browser Chrome memeriksa
isian awal, logo, simpan default, tampilan 390/768/1440px dan 22 siswa bernilai.
Pratinjau/PDF memuat kop serta logo yang benar, tanpa gambar tanda tangan;
hasil satu siswa/satu kelas tetap 1/22 halaman A4 tanpa runtime error.
Build dokumentasi juga dijalankan. Backend remake tidak diaktifkan; data tetap
sementara. Perubahan lokal sebelumnya dipertahankan.

## Tahun Pelajaran dan Semester pada form Pengaturan Raport

Form Admin pada Dokumen & Tanda Tangan kini menyediakan pilihan **Tahun
Pelajaran** dari Master Tahun Ajaran dan **Semester** Ganjil/Genap, mengikuti
RADISTER lokal. Pilihan hanya menjadi draft sampai Simpan Pengaturan. Simpan
memvalidasi seluruh konfigurasi dan target periode sebelum mengaktifkan periode
melalui saveAcademicPeriod yang juga digunakan Periode Akademik. Leger, Cetak
Raport dan Setor Nilai tetap memakai satu state periode bersama.

Tanggal/tenggat/aturan memuat konfigurasi periode pilihan. Draft kop dan draft
periode yang ditinggalkan tetap dipertahankan saat berpindah pilihan sebelum
simpan. Form tidak membawa tanggal periode sebelumnya secara otomatis.
Muat Ulang Isian mengembalikan nilai serta pilihan periode aktif terakhir.
Wali tetap melihat periode sebagai teks.

Unit model/provider diperluas untuk memeriksa target tidak tersedia, semester
tidak valid, penolakan master dan validasi konfigurasi tanpa perubahan parsial,
serta keberhasilan aktivasi dan penyimpanan pada periode tujuan. Unit/provider,
lint dan build frontend (50 halaman) berhasil. Chrome headless memeriksa pilihan
tahun dari master, cache draft tahun/semester, reset, kegagalan validasi tanpa
aktivasi, simpan ke periode tujuan dan sinkronisasi ke Periode Akademik/Cetak
Raport. Kontrol diperiksa pada 320/390/768/1024/1440px tanpa overflow halaman atau
runtime error. Panduan menu, catatan teknis dan README diperbarui. Build
dokumentasi juga dijalankan. Perubahan CSS lokal yang sudah ada tetap
dipertahankan; tidak ada perubahan backend atau push otomatis pada pekerjaan ini.

## Pemisahan token border-radius untuk menu akun dan modul aplikasi

Menambahkan token khusus menu akun (`--account-radius-card`,
`--account-radius-inset`, `--account-radius-control`, `--account-radius-input`)
di [design-tokens.css](file:///e:/xampp/htdocs/arsip_digital/frontend/src/styles/design-tokens.css)
yang dipetakan pada cakupan `.account-page`, sehingga radius pada **Profil Saya**,
**Riwayat Akun**, **Keamanan Akun**, dan **Biodata** dapat diatur terpisah dari
seluruh modul aplikasi lainnya (`--radius-card`, `--radius-inset`,
`--radius-control`, `--radius-input`). Dokumentasi token desain diperbarui.

## Penghapusan baris periode di Pengaturan Raport

Menghapus baris `.report-settings-period` (`tahun · semester · STS`, InfoHint,
dan tautan Periode Akademik) dari
[ReportSettingsView.jsx](file:///e:/xampp/htdocs/arsip_digital/frontend/src/modules/report-settings/views/ReportSettingsView.jsx)
dan [report-settings.css](file:///e:/xampp/htdocs/arsip_digital/frontend/src/styles/report-settings.css)
karena periode aktif sudah selalu tampil di Top Navbar.

## Tampilan loading portal pratinjau dan transisi dashboard

Menambahkan komponen bersama
[PortalLoading.jsx](file:///e:/xampp/htdocs/arsip_digital/frontend/src/components/ui/PortalLoading.jsx)
dan [portal-loading.css](file:///e:/xampp/htdocs/arsip_digital/frontend/src/styles/components/portal-loading.css)
untuk menggantikan teks polos `Menyiapkan portal pratinjau…` pada
[PreviewPortal.jsx](file:///e:/xampp/htdocs/arsip_digital/frontend/src/modules/auth/views/PreviewPortal.jsx)
serta menyediakan `loading.jsx` pada grup rute `(dashboard)`. Kartu loading
terpusat menampilkan logo SI-MATSAMA, spinner animasi bertema hijau, judul,
dan keterangan singkat dengan dukungan `prefers-reduced-motion`.

## Indikator Periode Aktif di Top Navbar & perapian sidebar collapsed

Memindahkan indikator **Periode Aktif** (tahun ajaran di atas, `Semester
Ganjil/Genap` di bawahnya tanpa gaya badge, selaras dengan tipografi akun
navbar, membaca `useMasterData`) ke sebelah kiri ikon notifikasi (lonceng) pada
[TopNavbar.jsx](file:///e:/xampp/htdocs/arsip_digital/frontend/src/modules/shell/views/TopNavbar.jsx)
([useNavbarController.js](file:///e:/xampp/htdocs/arsip_digital/frontend/src/modules/shell/controllers/useNavbarController.js),
[top-navbar.css](file:///e:/xampp/htdocs/arsip_digital/frontend/src/styles/layout/top-navbar.css))
agar selalu terlihat di seluruh menu, dengan tautan ke `/settings/master/tahun`
untuk Admin/Superuser. Kartu bawah sidebar dihapus dan mode `collapsed` pada
[sidebar-grouped.css](file:///e:/xampp/htdocs/arsip_digital/frontend/src/styles/layout/sidebar-grouped.css)
dirapikan (tanpa scrollbar penggeser dan ikon menu `44×44px` terpusat).

## Pengaturan Raport didahulukan dan terhubung ke cetak (28 Desember 2026)

Menu **Pengaturan Raport** tersedia di `/settings/raport`, melalui sidebar
Penilaian & Raport dan dropdown pengaturan navbar. Admin/Superuser mengatur kop,
logo, kepala, tanda tangan, dokumen, tanggal, tenggat pengiriman dan kewajiban
pendukung. Wali Kelas mengatur NIPY cetak/tanda tangan miliknya sesuai penugasan.
Tahun/semester tetap satu sumber dari Periode Akademik.

Modul report-settings memakai model, provider/controller dan view tersendiri.
Kop/kepala global, pengaturan dokumen per tahun/semester, identitas cetak wali
berdasarkan ID guru. Token menolak simpan lama, aktor salah atau tugas wali
tidak tersedia. Logo/tanda tangan dibatasi PNG/JPEG/WebP 1 MB dan diperiksa
agar dapat dibuka. UI memakai data-editor, ClearableInput, StaticField, token
radius/fokus dan aturan tombol file bersama ui-file-input.

Renderer Leger/Cetak Raport membaca konfigurasi yang sama lewat snapshot dialog.
Cetak menolak pengaturan/periode/wali yang berubah, nilai mapel kosong dan
pendukung wajib yang belum lengkap. Nilai/absensi 0 sah. Setor Nilai memeriksa
tenggat WIB pada setiap mutasi; status periode dan kunci tetap berlaku. Tidak
ada backend yang diaktifkan dan tidak ada duplikasi markup kertas.

Panduan: [Pengaturan Raport](../panduan-menu/35-pengaturan-raport.md).
Teknis: [Modul Report Settings](../frontend/29-modul-report-settings.md).
Panduan Leger, Cetak Raport dan Setor Nilai serta README ikut diperbarui.

Pemeriksaan yang dijalankan:

- Lint dan build produksi frontend berhasil, termasuk route baru (50 halaman).
- verify-report-settings memeriksa model serta fungsi provider sebenarnya:
  validasi field/gambar, atomisitas, read-after-save, token lama, batas peran,
  penugasan/status guru, pemilik tanda tangan dan konfigurasi lintas periode.
- verify-ledger, verify-grade-submissions dan verify-navigation lulus; mutasi
  nilai juga diperiksa ditolak ketika tenggat lewat. Model menguji batas
  23.59/00.00 WIB, kewajiban pendukung dan nilai/absensi 0.
- Chrome headless: simpan, muat ulang isian, gambar valid/tipe ditolak, border
  input bersama serta halaman pada 320/390/768/1024/1440px tanpa overflow halaman.
- Kop, tanggal, kepala, logo/tanda tangan tersimpan muncul pada pratinjau dan
  PDF satu halaman A4 dengan CSS RADISTER terisolasi. Mengosongkan catatan wali
  yang diwajibkan menampilkan modal validasi saat mencetak lewat Leger.
- Pergantian Ganjil ke Genap dan kembali melalui Periode Akademik diuji di UI:
  kop tetap sama, tanggal/tenggat/aturan terpisah dan pengaturan lama terbaca lagi.
  Navbar pengaturan dan teks tenggat pada Setor Nilai ikut diperiksa.
- Route Guru/Siswa dan Wali tanpa tugas aktif tidak menampilkan form simpan.
  Form wali dengan penugasan aktif diperiksa pada provider, belum skenario UI
  lintas akun. Regresi cetak Leger tetap menghasilkan 1/22 halaman dan
  mempertahankan proporsi kertas pada 768/390px tanpa runtime error.
- Build dokumentasi dijalankan; penulisan operator perbandingan pada MDX
  diperbaiki menjadi kode sebelum build diulang.

Batas: seluruh pengaturan hilang saat reload/logout/ganti akun dummy; belum
persistensi, komunikasi lintas akun, arsip PDF server, presence, audit, pemulihan
idempoten, pengesahan tanda tangan atau printer fisik. Ini konfigurasi STS;
pengaturan raport semester resmi belum dibuat.

## Cetak Raport terhubung ke Leger (28 Desember 2026)

Menu **Penilaian & Raport / Cetak Raport** tersedia di `/cetak-raport`.
Daftar No/NIS/Nama/L-P/Kelas/Jumlah/Ranking/Rerata/Aksi mengikuti acuan RADISTER
lokal dengan komponen tema remake. Filter Kelas/Bagian, pencarian, pagination,
ekspor Excel seluruh hasil filter, pratinjau satu siswa serta cetak hasil filter
menggunakan nilai, koreksi, pendukung dan ranking dari provider Leger yang sama.
Tidak ada duplikasi fixture, data siswa atau editor nilai pada menu ini.

ReportPreviewDialog diekstrak dari LedgerDialog untuk dipakai kedua menu.
Renderer PrintableRaport, iframe/CSS RADISTER dan pipeline cetak A4 tetap sama.
Snapshot diperiksa ulang sebelum output. Scope Admin/Wali, navigasi, ikon header,
pencarian navbar dan katalog hak akses ikut diperbarui. Panduan ada pada
[Cetak Raport](../panduan-menu/34-cetak-raport.md) dan
[catatan teknis](../frontend/28-modul-report-printing.md).

Pemeriksaan:

- Lint frontend, build produksi frontend (49 halaman) dan build dokumentasi
  berhasil; tidak ada backend yang diaktifkan.
- verify-report-printing, verify-navigation dan verify-ledger lulus: filter lintas
  kelas, ranking roster penuh, token berubah, akses dicabut, nilai dan kunci lama.
- Chrome headless: 32 siswa master, filter VII A 22 siswa, tabel 10 baris dan
  Excel tetap berisi 22 siswa beserta 16 mapel; angka L/P ringkas.
- Koreksi nilai 0 di Leger langsung terbaca pada total tabel Cetak Raport dan
  tulisan Nol pada kertas. Hasil kosong membuka modal validasi.
- Pratinjau/cetak satu siswa menghasilkan satu halaman A4. Regresi cetak Leger
  satu siswa dan satu kelas menghasilkan 1/22 halaman; CSS kertas terisolasi,
  navigasi siswa dan ukuran kertas pada 768/390px tetap berjalan.
- Halaman diperiksa pada 1440/1024/768/390/320px tanpa overflow halaman.
  Route langsung Guru Mapel/Siswa serta wali tanpa tugas aktif tidak memuat data.
  Tidak ditemukan runtime error pada skenario browser tersebut.

Batas: simulasi frontend, belum PDF server/arsip otomatis, autentikasi nyata,
pemeriksaan kelengkapan penerbitan resmi, pengaturan kop/tanda tangan atau printer
fisik. Pratinjau dapat memperlihatkan nilai belum lengkap; identitas sekolah yang
belum diatur memakai tempat kosong. Edit/hapus siswa tetap di Data Siswa.


## Penghapusan kartu ringkasan atas Leger Nilai

Kartu ringkasan atas `.ledger-info` pada [LedgerView.jsx](file:///e:/xampp/htdocs/arsip_digital/frontend/src/modules/ledger/views/LedgerView.jsx)
dan aturan CSS terkait pada `ledger.css` dihapus sesuai permintaan pengguna
agar tabel Leger Nilai tampil lebih ringkas langsung di bawah header halaman.
Panduan Leger Nilai diperbarui; logika nilai, toolbar, dan pratinjau raport
tidak berubah.

## Ikon solid toolbar Leger Nilai

Sesuai permintaan pengguna, toolbar **Leger Nilai** (`LedgerView.jsx`)
dikembalikan menggunakan ikon **solid** (Font Awesome solid) alih-alih outline,
mengikuti acuan toolbar Data Guru dan menu lainnya. Dukungan `iconSource` pada
`ActionToolbar`, `RowActionMenu`, dan `Icon` tetap dipertahankan. Selain itu,
`RowActionMenu` pada `LedgerTable.jsx` diberi `iconSource="fontawesome"` agar
ikon **Pratinjau Raport** (`print`) memakai glyph Font Awesome solid dan tidak
hilang akibat fallback SVG lokal. Panduan toolbar dan leger diperbarui; urutan,
handler, ukuran, hover, dan tooltip tidak diubah.

## Header Leger kembali satu baris tanpa pemecahan kata

overflow-wrap anywhere pada pembungkus header terlalu agresif: kata pendek
dapat pecah ketika padding stylesheet lain mengurangi ruang. Seluruh label
header kedua tab kini memakai nowrap/word-break normal, termasuk No, L/P,
Kelas, Jumlah, Rank dan Rata-rata. Padding header khusus Leger ditegaskan 4px
agar urutan stylesheet setelah navigasi tidak mempersempit area teks.
Rata-rata diberi 64px sehingga tetap utuh, tanpa memperlebar kolom mapel.
Header kelompok tetap dua tingkat sesuai fungsi, bukan kata yang terbelah.
Panduan teknis diperbarui; data, rumus dan aksi tidak berubah.

Pemeriksaan Chrome headless pada kedua tab di 1600/1440/1366/1024/768/390px
memastikan setiap label header tepat satu baris, tidak terpotong, tidak melewati
garis dan memakai padding 4px. Header dua tingkat mapel tetap dipertahankan.
Lint serta build frontend/dokumentasi lulus; pengujian memakai viewport browser,
bukan perangkat fisik.

## Batas isi seluruh kolom Leger pada kedua tab

Aturan fit diterapkan ke seluruh header, isi identitas, sel nilai dan editor
kepribadian. Header kelompok/field membungkus di dalam sel; nama/NIS/kelas
panjang memakai ellipsis dan tooltip. Kode mapel vertikal yang panjang dibatasi
dengan tooltip nama lengkap. Ukuran teks Leger dipastikan 11px agar tidak
ditimpa aturan kepadatan dashboard. Field, silang dan select mengikuti batas
kolom; angka/teks tidak dilukis di kolom sebelah.

Lebar minimum dihitung dari konfigurasi kolom yang sama dengan colgroup,
bukan formula terpisah di CSS. Hanya Nama Siswa mengisi ruang sisa container;
No/NIS tidak diregangkan sehingga offset sticky identitas tetap cocok dengan
lebar aktual, termasuk setelah tabel digulir. Toolbar, data/perhitungan dan
layout print tetap. Dokumentasi teknis diperbarui, backend tidak diubah.

Chrome headless memeriksa seluruh header (termasuk kelompok dan kode vertikal),
batas input/select/silang serta offset sticky pada kedua tab di lebar
1600/1440/1366/1024/768/390px. Nama panjang, kegiatan/catatan panjang, nilai 100,
absensi 999 dan Sangat Baik dipakai untuk memeriksa isi padat. Semua pemeriksaan
lulus tanpa halaman melebar atau galat runtime. Nama panjang diuji sebagai
konten tampilan; nilai/pendukung diisi melalui editor. Lint, build frontend dan
build dokumentasi lulus; pengujian memakai viewport, bukan perangkat fisik.

## Teks header statistik Leger tidak melintasi garis

Lebar Jumlah/Rank sebelumnya terlalu sempit untuk teks, padding dan border.
Colgroup disesuaikan menjadi Jumlah 56px, Rata-rata 54px dan Rank 44px; kolom
mapel tetap 44px. Label header statistik dibatasi pembungkus sel, Rata-rata
dapat membungkus dua baris dan overflow header tidak melintasi garis maupun
kolom Aksi sticky. Tabel tetap memakai scroll lokal pada layar sempit.
Pemeriksaan glyph juga menemukan L/P terlalu rapat; kolom ini menjadi 32px
pada kedua tab. Lebar dasar tabel nilai 562px dan pendukung 1242px.
Dokumentasi ukuran diperbarui; perhitungan, data dan aksi tidak diubah.

## Ikon outline toolbar Leger Nilai

Sesuai permintaan pengguna, ikon Impor DKN, Ekspor, Simpan, Kunci/Buka Kunci dan
Cetak pada toolbar Leger Nilai menjadi outline lokal. ActionToolbar mendukung
iconSource per aksi dan meneruskannya ke menu kebab melalui RowActionMenu.
Icon mengarahkan source outline ke OutlineIcon, yang ditambah path impor,
simpan, kunci/buka kunci dan cetak. Default toolbar menu lain tetap solid.
Urutan, handler, ukuran, hover, tooltip serta header/aksi baris tidak diubah.
Panduan toolbar dan leger diperbarui. Backend tidak diubah.

Pemeriksaan Chrome headless lulus: lima ikon SVG outline 16px pada desktop,
ikon Kunci berubah menjadi Buka Kunci setelah konfirmasi, dan lima item outline
pada kebab ponsel memakai callback sama. Toolbar Data Guru tetap solid dan tidak
ada galat runtime. Lint, build frontend serta Docusaurus lulus. Pemeriksaan
viewport ponsel bukan perangkat fisik.

## Salin stylesheet print RADISTER dan isolasi kertas

Permintaan copy layout ditindaklanjuti dengan menyalin bukan hanya body JSX
PrintableRaport, tetapi blok laporan/print globals.css dan konfigurasi Tailwind
RADISTER lokal. Source CSS berada pada modules/ledger/styles/radister-paper.css,
konfigurasi tailwind.report.config.cjs dan hasil public/reports/radister.css.
Script build:report disertakan pada build frontend. Versi aplikasi tidak diubah.

Preview memakai iframe yang hanya memuat stylesheet laporan tersebut, sehingga
font/line-height/padding dari modal dan tabel remake tidak bercampur. Override
Georgia, lebar 620px dan CSS kertas buatan sebelumnya dibuang. Cetak memakai
dokumen kosong berisi CSS khusus dan clone renderer preview, bukan stylesheet
global aplikasi atau PRINT_STYLES SI-MATSAMA. Pemisah halaman dan aturan A4
berasal dari source RADISTER. Helper pengukuran hanya disesuaikan ownerDocument
untuk bekerja di iframe. Data identitas sekolah tetap mengikuti batas yang ada;
tidak menyalin konfigurasi privat, backend atau data runtime RADISTER.

**Bukti pemeriksaan:** body renderer dan blok CSS laporan dibandingkan dengan
source RADISTER lokal dan sama (import renderer serta content path config
disesuaikan). Chrome headless memeriksa bahwa iframe hanya memuat radister.css,
judul 24px, font serif sumber, struktur nilai/terbilang/Mulok/pendukung, navigasi
siswa dan warna remedial. Dokumen print tidak memuat CSS `_next`/Rubik remake.
PDF aktual satu siswa menghasilkan 1 halaman A4 dan kelas 22 siswa menghasilkan
22 halaman. Viewport 768/390px mempertahankan proporsi kertas tanpa membuat
halaman induk melebar; tidak ada galat runtime. Lint, build frontend (termasuk
build:report), model leger dan build dokumentasi lulus. Pemeriksaan bukan
printer fisik atau penyimpanan/publikasi PDF server.

## Ringkasan Leger disederhanakan dan renderer cetak RADISTER diadopsi

Baris kelas/tahun/semester, rasio lengkap dan badge Terbuka yang mengulang
informasi dihapus. Header Tabel Leger Interaktif menjadi satu ringkasan jumlah
siswa, dengan status jelas Nilai dapat diedit atau Nilai dikunci · Hanya baca
dan ikon informasi kunci. Filter/validasi kelengkapan tetap berjalan.

Preview sederhana diganti PrintableRaport dari source lokal RADISTER. Body
markup renderer dipertahankan, import/helper disesuaikan ke modul remake.
Struktur kop, identitas dua kolom, tabel Angka/Huruf dan terbilang, Mulok,
jumlah/rata-rata/rank, kegiatan, kepribadian/absensi berdampingan, catatan dan
tiga kolom tanda tangan kini memakai renderer yang sama pada preview/cetak.
Helper pengukuran/skala A4 dari RADISTER juga diadopsi. Navigasi siswa tersedia
dalam dialog. Cetak per baris mengikuti siswa aktif; cetak toolbar mengikuti
seluruh snapshot hasil filter, memakai clone DOM/stylesheet preview.

Data sekolah yang belum tersedia (NSM/NPSN, yayasan/alamat, kepala/tanggal/logo/
tanda tangan) tidak dikarang. Tempat kosong dipertahankan sampai pengaturan
sekolah tersedia. Tetap pratinjau frontend; belum publikasi arsip PDF backend.
Panduan dan catatan teknis menyebut perubahan, sumber dan batas ini.

**Pemeriksaan:** body renderer dibandingkan langsung dengan RADISTER lokal dan
sama setelah bagian import. Uji model memeriksa pemetaan ID/nilai nol, terbilang
0/75/100 dan format kepribadian A/C. Chrome headless memeriksa penghapusan
ringkasan, isi renderer, navigasi siswa, nilai remedial merah dan modal pada
768/390px. PDF aktual dari HTML cetak menghasilkan 1 halaman A4 untuk siswa
terpilih dan 22 halaman untuk kelas dummy, tanpa galat runtime. Pengecualian
tipografi laporan dari modal-theme memperbaiki ukuran huruf/kolom yang sempat
ditimpa aturan modal generik. Pemeriksaan bukan printer fisik atau publikasi
PDF server; metadata sekolah yang belum diatur tetap kosong.

## Tambahan 20 siswa dummy dan variasi nilai Leger

Master Data Siswa mendapat 20 identitas fiktif tambahan di VII A, sehingga kelas
ini memiliki 22 siswa dan total aktif contoh menjadi 32. Identitas lama tetap;
ID/NIS/NISN serta nomor absen tambahan unik. Akun siswa tetap dibentuk provider
yang sama. Leger membaca siswa master berdasarkan ID, bukan membuat salinan.

ledgerExamples.js mengisi koreksi nilai awal seluruh mapel aktif kelas VII A,
2026/2027 Ganjil, dengan profil tinggi/sedang/remidi, data ekskul/akhlak/absensi
serta catatan bervariasi. Caption memberi penanda Data dummy. Nilai dibuat sekali
saat provider dimuat, tidak acak ulang saat render, navigasi atau edit. Tidak
menganggap data ini sebagai setoran guru; penugasan/backend tidak diubah.
Reload mengembalikan contoh. Panduan siswa/leger serta catatan teknis diperbarui.

## Tabel Akhlak/Kepribadian mengikuti pola sel RADISTER

Pemadatan sebelumnya hanya diterapkan pada tab nilai. Source RADISTER
app/leger/page.jsx diperiksa ulang untuk tabel berisi data: input kegiatan,
predikat, tiga select akhlak, tiga absensi dan catatan berupa editor sel
transparan. Tab pendukung kini memakai colgroup, dengan metadata lebar tunggal
LEDGER_SUPPORT (130/44/116×3/44×3/180px), bukan min-width 150px seragam dan
catatan 270px. Lebar dasar 1236px, identitas sama dengan tab nilai, baris 36px,
editor 28px. Kedua tab berbagi typography, padding, ukuran silang dan gaya sel.
Header pendukung tetap dua tingkat; warna tabel tetap token tema bersama.

Kegiatan/catatan rata kiri dengan tooltip isi panjang; predikat dan absensi
rata tengah. Pilihan Sangat Baik/Baik/Cukup/Kurang, nol versus kosong,
validasi blur/Enter dan kunci provider dipertahankan. Aksi baris tetap dropdown
sesuai aturan remake. Backend tidak diubah. Pemeriksaan browser menggunakan
kedua tab yang diisi data, pergantian tab, pilihan akhlak, nilai 100, absensi 0,
teks panjang, silang, validasi dan kunci, serta ukuran desktop/tablet/ponsel.

## Pemadatan kolom dan header Leger Nilai

Kolom mapel sebelumnya memakan 80–90px karena lebar input 76px dan header
100px; identitas juga terlalu longgar. Tabel nilai kini memakai colgroup tetap:
mapel 44px, identitas/hasil sesuai isi, Nama 190px, serta header dua tingkat
sekitar 72px. Input/silang disesuaikan agar angka tiga digit tetap terbaca.
Warna tema, urutan kolom, editor, statistik dan tab pendukung dipertahankan.
Pemeriksaan visual mencakup tabel kosong/terisi dan angka tiga digit pada
desktop serta viewport tablet/ponsel; scroll tetap di container tabel.

## Penyelarasan ulang Leger dengan RADISTER

Versi awal hanya memuat rekap dasar dan belum mengikuti layout/alur halaman
RADISTER. Acuan dibaca ulang langsung pada app/leger/page.jsx, lib/masterData.js,
ImportDknModal.jsx dan PrintableRaport.jsx. Revisi mengganti editor modal per
siswa dengan editor sel (blur/Enter), header tabel dua tingkat dengan kode mapel
tegak, kolom Kelas/Jumlah/Rata-rata/Rank, serta tab Ekskul, Akhlak & Absensi.
Ranking dihitung pada seluruh roster sebelum pencarian/pagination; rumus rata-rata
mengikuti RADISTER (jumlah dibagi semua mapel aktif, termasuk yang masih kosong).
Nol tetap sah dan mapel tanpa nilai tidak dianggap lengkap.

Informasi atas menampilkan kelas/wali, tahun, ujian STS/semester dan tanggal
pembagian yang belum diatur. Periode mengikuti master; filter pribadi periode
versi awal dihapus. Toolbar menyediakan Impor DKN khusus Admin, Ekspor, Simpan,
Kunci/Buka Kunci dan Cetak Raport. Aksi baris mengikuti dropdown remake untuk
Pratinjau Raport. Nilai pendukung dan koreksi berada pada record leger menurut
ID siswa/kelas/periode, bukan mengubah biodata atau UH/STS sumber. Simpan memberi
checkpoint versi memori; kunci melindungi nilai, data pendukung serta Setor Nilai.

DKN mendukung sumber UH/STS remake dan header nilai akhir RADISTER, validasi
seluruh batch sebelum mutasi. Excel menyertakan statistik dan data pendukung.
Pratinjau/cetak memakai model konten raport bersama, dengan DRAFT bila belum
lengkap/terkunci dan halaman browser per siswa. Belum renderer PDF final RADISTER,
format RDM workbook penuh, terbilang/kop/tanda tangan, pengaturan tanggal,
presence wali online, penerbitan arsip maupun recovery/audit backend. Batas ini
ditulis pada panduan, bukan mengklaim seluruh aplikasi RADISTER sudah dipindahkan.

**Bukti pemeriksaan revisi:**

- verify-ledger.mjs memeriksa statistik parsial/rank, nol, validasi data pendukung,
  checkpoint Simpan, kunci nilai/pendukung dan provider Setor Nilai yang sama.
  Workbook UH/STS remake serta header nilai akhir RADISTER dibaca; konteks,
  identitas dan nilai salah ditolak sebelum batch dimutasi. Model raport memakai
  nilai rekap yang sama. Regresi Setor Nilai dan navigasi juga lulus.
- Chrome headless menguji input inline/Enter, statistik, dua tab, predikat,
  akhlak, absensi nol/invalid, Simpan, unduh-isi-impor template aktual, kunci semua
  sel, buka kunci, workbook aktual dan pratinjau/cetak dua siswa. Masalah Enter
  yang sempat menutup modal validasi diperbaiki dengan preventDefault.
- Lebar 1440/768/390px diperiksa tanpa halaman melebar dan tanpa galat runtime.
  Cetak diperiksa sebagai HTML per siswa, bukan hasil printer atau PDF final.
  Browser merupakan viewport Chrome desktop, bukan perangkat fisik/Safari.

## Leger Nilai terhubung Setor Nilai — pratinjau frontend

Menu `/leger` tersedia di Penilaian & Raport, dengan ikon sidebar/header sama
dan pencarian halaman. Placeholder Leger pada Buku Induk dihapus agar tidak ada
dua pintu dengan arti berbeda. Katalog Hak Akses menambahkan Leger Nilai.
Admin/Superuser dapat memeriksa semua kelas; Wali hanya kelas sesuai penugasan
ID guru/tahun. Akun guru nonaktif/kepegawaian bukan Aktif ditolak saat mutasi.
Fixture wali tahun aktif belum ditugaskan; kondisi itu dijelaskan, tidak diberi
akses kelas sembarang atau ditambah penugasan otomatis.

Modul ledger memakai models/controllers/views dan komponen bersama. Siswa,
katalog mapel, tugas dan periode membaca provider existing. Filter Kelas/Bagian
bersama, status kelengkapan/KKM, tahun/semester, pencarian, pagination sinkron,
aksi Detail/Edit, Ekspor Excel, Cetak Tabel dan Kunci/Buka Kunci tersedia.
Rekap hanya membaca snapshot setoran yang cocok dengan tugas/roster; draft
tidak menggantikan setoran. Nol sah, mapel aktif mengikuti urutan master,
KKM 70 masih contoh. Koreksi nilai akhir terpisah dari UH/STS dan mempunyai
prioritas sampai dihapus. Sumber angka dan kolom Excel/cetak memakai model sama.

Provider grade-submissions menyimpan koreksi/kunci menurut ID kelas serta
tahun/semester. Kelengkapan kunci diperiksa untuk seluruh roster dan mapel,
bukan hasil filter/halaman. Kunci memblokir edit/simpan/kirim Setor Nilai kelas
tersebut. Token melindungi dialog lama, versi dan konteks; perubahan katalog/
roster/tugas setelah dikunci memberi status perlu diperiksa tanpa membuka kunci
otomatis. Kelas/tahun yang dipakai ikut registry referensi master.

**Bukti pemeriksaan:**

- `verify-ledger.mjs` lulus untuk sent-only, nol/KKM, kelengkapan, periode/roster,
  koreksi, scope wali, keluaran dan navigasi. Harness hook deterministik menjalankan
  fungsi provider aktual: kirim ke rekap, koreksi batch atomik, token kedaluwarsa,
  blokir edit/save/send saat kunci, katalog stale, unlock, penolakan peran/akun
  nonaktif dan hapus override kembali ke setoran. Harness hanya ada di script uji.
- Regresi Setor Nilai (termasuk workbook), navigasi dan filter kelas bersama lulus.
- Chrome headless: wali tanpa penugasan aktif tidak melihat kelas lain; Admin
  gagal mengunci nilai kosong, mengoreksi dua siswa hingga lengkap, mengunci,
  membaca alasan blokir melalui konteks provider Setor Nilai, lalu membuka kunci.
  Workbook aktual memuat nilai koreksi dan periode; HTML cetak memuat tabel sama.
- Viewport 1440/768/390px diperiksa; panel filter di dalam layar, tabel bergulir
  dalam kartu dan tidak ada galat runtime. Bukan perangkat fisik/Safari atau
  pengujian printer fisik. Izin granular belum ditegakkan merata oleh shell.

Panduan menu 33 dan teknis 27 menuliskan langkah, contoh dan batas. README,
daftar fitur, Periode Akademik dan dokumentasi Setor Nilai disinkronkan.
Backend tidak diubah. Nilai/kunci hilang pada reload/logout/pergantian akun;
roster periode lama belum snapshot historis, belum audit/idempotensi server,
kehadiran/sikap/ekstrakurikuler atau penerbitan/pembaruan PDF raport RADISTER.

## Penyelarasan filter Kelas dan Bagian

Semua menu yang sudah memiliki filter kelas/rombel memakai pasangan **Kelas**
dan **Bagian** melalui `ClassSectionFilters` dan helper `utils/classFilters.js`.
Berlaku pada Data Siswa, Guru Mapel, Wali Kelas, Setor Nilai, Berkas Siswa
(aktif/arsip/sampah), Raport Semester/STS, Arsip/Trash Ijazah, Arsip SKL dan Kleper.
Menu yang sebelumnya tidak memiliki filter kelas tidak diberi filter tambahan.
Pilihan kelas pada form tambah/edit tetap berupa relasi kelas, bukan filter.

Bagian mengikuti kelas yang dipilih, tidak dapat dipilih sebelum Kelas terisi,
dan dikosongkan saat Kelas berubah. Opsi membaca master, lingkup akses penugasan,
atau kelas historis sesuai sumber modul. Nama kelas angka maupun Romawi dibaca
dengan aturan bersama. Kleper memiliki pasangan masuk/keluar yang independen.
Data Siswa tetap berurutan No. Absen dan menerjemahkan pasangan ke ID kelas untuk
prapilihan kelulusan. Ekspor Guru Mapel hanya menyertakan tugas yang sesuai
kelas/bagian serta mapel, bukan seluruh tugas guru yang kebetulan cocok.

DataToolbar menghitung komponen pasangan sebagai dua kontrol. Urutan kontrol
diatur agar Kelas dan Bagian berdampingan pada panel ponsel, tanpa scroll filter
horizontal. Aturan penggunaan komponen untuk modul berikutnya dicatat di
AGENTS.md dan [panduan responsivitas](../frontend/15-responsivitas.md); panduan
menu dan catatan teknis terkait juga diperbarui. Backend tidak diubah.

**Bukti pemeriksaan dan batas verifikasi:**

- `verify-class-filters.mjs` lulus untuk normalisasi, pilihan bagian, reset,
  pencocokan ID/nama, histori Kleper dan lingkup ekspor Guru Mapel. Regresi
  teacher-code, student-attendance, grade-submissions dan navigation juga lulus.
- Lint frontend dan build produksi Next.js `.next-verify` berhasil.
- Chrome headless memeriksa 13 rute pada viewport 1440, 768 dan 390px: pasangan
  filter, reset/disabled Bagian, hasil data, panel di dalam layar dan tidak ada
  galat runtime. Pada ponsel pasangan tetap sejajar. Ekspor Excel Guru Mapel
  aktual memuat hanya tugas kelas/bagian yang dipilih; prapilihan kelas pada
  modal kelulusan Data Siswa dan pasangan historis Kleper juga diperiksa.
- Pemeriksaan memakai viewport Chrome desktop, bukan perangkat fisik/Safari.
  Rute dinamis per kelas/tahun memakai view bersama dan masuk build, tetapi
  tidak semuanya dibuka satu per satu. Penyimpanan dan hak akses tetap simulasi
  frontend; belum memverifikasi backend atau database.






## No. Absen pada Data Siswa dan Alumni

Kedua tabel menambahkan No. Absen setelah No. Nomor absen membaca field no_absen
pada record siswa yang sama, bukan index hasil/filter. Definisi field, parsing,
tampilan dan pengurutan bersama berada di models/studentAttendance.js. Form
Penerimaan, detail, normalisasi, validasi, fieldRules dan workbook memakai metadata
STUDENT_SECTIONS yang sama. Opsional bawaan, bilangan bulat positif 1–9999;
Master Data Siswa dapat mewajibkannya. Fixture aktif diberi nomor 1/2 per kelas,
alumni 1–3 agar tampilan tersedia. Tidak melakukan auto-renumber data pengguna.

Data Siswa memakai No. Absen ↑ pada mount/Reset; opsi ↓, nama dan NIS tetap
tersedia. Alumni menggunakan comparator yang sama. Urutan numerik (2 sebelum 10),
kosong di akhir, tie-break nama/NIS/ID. Pencarian, filter, pagination, edit dan
kelulusan tidak mengganti nomor menjadi nomor baris. Kelas/alumni tetap merujuk
ID siswa yang sama. Ekspor Data Siswa menyertakan field baru, template perlu
diunduh ulang. Ekspor/Print Alumni memakai ALUMNI_COLUMNS/alumniReportValues
bersama dan urutan hasil filter; rentang workbook/format NIS/NISN/nama print
menyesuaikan jumlah kolom. Lebar Nama Alumni tetap 23% dan tabel lokal bergulir.

Panduan Data Siswa/Alumni dan catatan teknis students diperbarui. Backend tidak
berubah. Nomor belum histori roster per kelas/tahun; state tetap siswa root yang
bertahan navigasi/logout internal tetapi direset saat reload.

**Bukti pemeriksaan:**

- verify-student-attendance.mjs lulus: 1/2/10 dan kosong terakhir, descending,
  array sumber tidak dimutasi, nomor tetap setelah filter, fieldRules opsional/
  wajib, rentang/integer, ID dan nomor dipertahankan saat kelulusan, impor/ekspor
  siswa serta kolom/urutan/format workbook Alumni.
- Regresi model grade-submissions dan teacher-code lulus. Lint frontend, build
  Next.js .next-verify dan build Docusaurus berhasil. Build awal menemukan urutan
  import sebelum directive use client pada AlumniView; diperbaiki lalu build ulang
  berhasil. Peringatan update checker Docusaurus tidak menggagalkan build.
- Chrome headless: No. Absen 2 ditempatkan sebelum 10 dalam satu kelas; hasil
  pencarian No=1 tetap memiliki No. Absen=10. Reset kembali ke absen ascending.
  Nilai 0 menampilkan modal validasi; kosong boleh disimpan dan ditempatkan terakhir.
- Edit record alumni di Data Siswa langsung muncul di Alumni dengan urutan 2/3/10.
  Ekspor Excel aktual dan dokumen HTML cetak memuat kolom/urutan sama, termasuk
  nama yang tetap memakai kelas print-name. Filter tahun tidak menomori ulang.
  Ekspor Data Siswa memuat nilai No. Absen tersimpan. Tidak ada galat runtime.
- Ukuran 1440/768/390px tidak membuat halaman melebar; tabel tetap bergulir dalam
  container. Pemeriksaan menggunakan viewport Chrome desktop, bukan perangkat
  fisik/Safari. Cetak diperiksa pada dokumen yang dibuat, bukan printer fisik.

## Kode Guru mengikuti workflow RADISTER

Kode Guru ditambahkan sebagai atribut kode_guru pada record guru, terpisah dari
ID internal, username, NIP/NIY dan nomor urut tabel. Acuan dibaca dari RADISTER
lokal: form Tambah/Edit guru-mapel/page.jsx, curriculumCodePattern di
services/guru_mapel.go dan pemeriksaan edit pada services/guru_bulk_edit.go.
Kode kurikulum diisi manual 1–16 digit; bukan kode akun internal RADISTER.
Remake/source backend lain tidak diubah. Guru contoh yang sama diberi kode 1–12.

Tambah/impor guru baru wajib kode unik; Edit dan Edit Terpilih dapat mengubah
atau mengosongkan kode record lama seperti editor sumber. Duplikasi diperiksa
pada seluruh guru, termasuk akun nonaktif. Kode string mempertahankan nol awal;
kode 35 dan 0035 tetap berbeda. Kode baru tidak membuat username baru atau
memindahkan relasi guru. Bulk memvalidasi kandidat akhir sehingga pertukaran
kode dua guru diperbolehkan bila unik, sedangkan konflik menolak seluruh batch.

Model, form tambah/edit/bulk/detail, pencarian dan kolom Data Guru/Guru Nonaktif/
Guru Mapel/Wali Kelas/Riwayat serta pemantauan Setor Nilai diselaraskan.
Pilihan guru menampilkan kode + nama melalui helper bersama. Key relasi tugas,
setoran dan akun tetap menggunakan ID yang sama. Tugas mapel baru memerlukan
kode valid; hubungan lama tanpa kode boleh dipertahankan/diakhiri.

Template Data Guru kini mempunyai satu Kode Guru tersimpan, sekaligus penghubung
Penugasan Awal. Referensi file sementara G001 dihapus dari petunjuk/contoh aktif;
file biodata tanpa kode atau kode huruf harus memakai template baru. Template
penugasan Wali/Jabatan/Mapel memakai kode guru. Parser tetap menerima file tugas
lama berbasis Username; bila keduanya ada harus menunjuk ID sama, tanpa fallback
kode asing ke username. Format baru Guru Mapel juga memeriksa Nama Guru sesuai
kode. Impor tugas hanya menautkan guru terdaftar, tidak menciptakan akun baru.
Sel kode numeric tak aman (raw angka Excel berisiko dibulatkan) ditolak; kode
panjang/nol awal perlu sel teks. Workbook guru dan penugasan diuji round-trip.

Validasi kode, pemilihan label dan resolver identitas dipusatkan di
utils/teacherCode.js. TeachersProvider memeriksa peran/validasi pada mutasi
biodata/create/bulk; view tidak menyalin aturan kode. Panduan Data Guru, penugasan,
riwayat, Guru Nonaktif, Setor Nilai, teknis modul dan README diperbarui bersama.

**Pemeriksaan yang dijalankan:**

- verify-teacher-code.mjs lulus: pola 1–16 digit, wajib/opsional edit, keunikan
  pemilik akun nonaktif, nol awal, record lama tanpa kode, pertukaran kode bulk,
  ID/username tetap, resolver kode/nama/username konflik, workbook guru dengan
  satu kolom kode, Penugasan Awal serta template baru/legacy Wali/Jabatan/Mapel.
  Guard tugas mapel baru tanpa kode menolak, tetapi tugas lama tetap dapat dipertahankan.
- verify-grade-submissions.mjs, verify-navigation.mjs dan
  verify-academic-period.mjs lulus pada pemeriksaan regresi.
- Lint frontend, build Next.js melalui .next-verify dan build Docusaurus berhasil.
  Update checker Docusaurus memberi peringatan konfigurasi lokal yang tidak
  menggagalkan build. Tidak ada perubahan dependensi atau backend.
- Chrome headless: tambah 0035 dengan wali VII A menghasilkan akun guru13;
  tambah kode duplikat ditolak. Edit ke 0036 tampak pada detail/Wali/Mapel/Riwayat
  dengan ID 13 dan username guru13 tetap. Kode guru Ahmad diubah ke 099;
  Matematika dan dua baris pemantauan Setor Nilai tetap merujuk guru yang sama.
- Edit Terpilih menukar kode Ahmad/Siti tanpa mengganti guru01/guru02. Template
  Excel aktual diunduh, dibaca dengan ExcelJS dan diisi untuk impor kode 0037;
  kode tersimpan dengan nol awal. Kode 11 milik Agus nonaktif tidak dapat dipakai guru lain.
- Pada 1440/768/390px form dan halaman tidak melampaui viewport; input kode
  menggunakan inputmode numeric. Tabel tetap bergulir di container. Tidak ada
  galat runtime pada skenario browser tersebut.

**Batas:** browser memakai viewport Chrome desktop, bukan perangkat fisik/Safari.
Belum menguji semua kombinasi file/keadaan UI, dua admin bersamaan, persistensi,
relink akun database, migrasi data lama atau pemulihan/idempotensi server.
Model/Excel/guard diuji terpisah dari browser. State kode mengikuti batas reset
guru dashboard: navigasi internal bertahan, reload/logout/pergantian akun reset.

## Edit Mata Pelajaran berwarna biru

Atas permintaan pengguna, warna Edit di kolom Aksi Mata Pelajaran diganti dari
amber menjadi biru #2563eb, termasuk hover dengan latar biru muda #e8f1ff.
Panah, Hapus, ukuran dan perilaku tombol tetap. Catatan teknis diperbarui.
Pemeriksaan statis memastikan kedua selector Edit memakai warna biru; lint dan
build dokumentasi dijalankan. Browser tidak diulang untuk pergantian palet ini.

## Warna aksi Mata Pelajaran

Tombol panah urutan aktif kini hijau, Edit amber dan Hapus merah sejak keadaan
normal. Hover diberi latar lembut sesuai aksi; panah batas yang disabled tetap
abu-abu tanpa hover. Perubahan hanya CSS subjects-row-actions, tanpa mengganti
ukuran, urutan, ikon, tooltip atau callback. Catatan teknis modul diperbarui.

Lint frontend dan build Docusaurus berhasil. Chrome headless memeriksa warna
normal, hover Edit/Hapus, panah disabled serta pembukaan/pembatalan modal edit
dan hapus. Pada 1440/390px tombol tetap berwarna sesuai aksi dan halaman tidak
overflow; tidak ditemukan galat runtime. Tabel tetap bergulir di dalam kartu.
Pemeriksaan memakai viewport Chrome, bukan perangkat fisik/Safari. Build produksi
frontend tidak diulang untuk perubahan CSS ini; halaman dikompilasi melalui
Next.js dev dengan direktori .next-verify.

## Selaraskan dropdown Pengaturan dan Akun

Tinggi item dropdown Pengaturan sebelumnya terukur 35,5px, sedangkan Akun 32px.
Keduanya kini memakai aturan .top-navbar-dropdown-link bersama: min-height 32px,
padding 7px 10px, gap 8px, teks 12px dan ikon 16×16px. Override ukuran khusus
Akun dihapus agar perubahan berikutnya mengikuti sumber yang sama. Tinggi total
popover tetap mengikuti isi, termasuk blok identitas pada Akun.

Seluruh item Pengaturan memakai OutlineIcon, termasuk Register jika tersedia.
Ikon gear, sekolah, kalender, buku dan tambah pengguna ditambahkan pada komponen
SVG bersama; kartu identitas dan ikon Akun/Logout memakai varian outline yang
sudah tersedia. Header/sidebar/toolbar tidak diubah. Tujuan tautan, warna aktif,
hover dan pemisah identitas dipertahankan. Catatan teknis shell diperbarui.

Lint frontend dan build Docusaurus berhasil. Chrome headless membandingkan CSS
sebelumnya dengan aturan baru: semua 4 item Akun dan 5 item Pengaturan kini 32px,
ikon outline 16×16px, font/padding/gap seragam. Navigasi Mata Pelajaran serta
penanda aktif masih berfungsi. Pada lebar 320/390/768/1440px kedua popover tetap
berada di viewport dan Escape menutup menu. Tidak ditemukan galat runtime.
Pemeriksaan memakai viewport Chrome desktop, bukan perangkat fisik/Safari.
Build produksi frontend tidak diulang untuk perubahan UI ini; halaman dikompilasi
dan diuji melalui server Next.js dev dengan direktori .next-verify.

## Setor Nilai — frontend dan pemantauan Admin

Menu /setor-nilai ditambahkan pada Penilaian & Raport dengan acuan alur RADISTER
setor-nilai/page.jsx, SubmissionTable.jsx dan dknScores.js. Guru/wali mengisi
UH 1–5/STS hanya untuk penugasan miliknya pada periode aktif yang Dibuka.
Admin/Superuser memantau status, membuka Detail sebagai teks dan ekspor sesuai
filter. Siswa tidak mendapatkan menu atau tabel nilai pada URL langsung.
Ikon sidebar/header/pencarian selaras dan fitur grades tercantum di Hak Akses.

Modul grade-submissions memisahkan model, controller/provider, komponen dan view.
State isian, draft tersimpan dan snapshot setoran dipisahkan. Rata-rata memakai
STS wajib + UH terisi lalu dibulatkan; nol dihitung. KKM 70 hanya contoh sumber.
Isi Cepat berlaku seluruh roster kelas, bukan hanya halaman. Simpan Draft dan
Kirim Nilai memeriksa angka serta versi; pengiriman mewajibkan STS semua siswa.
Perubahan nilai/roster sesudah kirim menandai Perlu dikirim ulang. Impor DKN
memeriksa seluruh baris, NIS/nama, metadata periode/penugasan sebelum penerapan.
Template dan status Admin memakai ExcelJS bersama. Tahun/guru/kelas pada nilai
mendaftar referensi master, termasuk setelah tugas dilepas sepanjang sesi.

Pengujian menemukan handleNavigation masih menahan route baru melalui allowlist
terpisah. Daftar tersebut dihapus; kesiapan mengikuti href/disabled pada model
menu. Pemeriksaan seluruh tautan sidebar memastikan route yang siap mempunyai
page.jsx dan tidak muncul dua kali pada bagian navigasi. Menu belum tersedia
tetap disabled. Tidak mengaktifkan backend atau item pratinjau lain.

Panduan menu 32 dan catatan teknis 26 ditambahkan. Panduan Periode Akademik,
Guru Mapel, teknis master/penugasan/shell, arsitektur, README, indeks dan inventaris
dokumentasi diperbarui. Pernyataan bahwa belum ada pemakai guard pengisian nilai
diganti: Setor Nilai sekarang memakai guard pada mutasi frontend; Leger belum ada.

**Pemeriksaan yang dijalankan:**

- verify-grade-submissions.mjs lulus: kepemilikan/peran, akun/mapel/kelas/periode
  tertutup, token konteks lama, angka kosong/nol/desimal/tidak valid, roster aktif,
  rata-rata, draft vs snapshot, perubahan roster, identitas dan duplikasi impor,
  Excel round-trip, formula sumber ditolak dan metadata semester berbeda ditolak.
- verify-academic-period.mjs dan verify-navigation.mjs lulus. Navigasi diuji pada
  Admin/Superuser/Superadmin/Guru/Wali/Siswa, termasuk pencarian dan status aktif.
- Lint dan build Next.js melalui .next-verify berhasil. Build Docusaurus berhasil;
  update checker Docusaurus memberi peringatan konfigurasi lokal yang tidak
  menggagalkan build. Tidak ada perubahan dependensi.
- Chrome headless: Guru melihat IPA VIII A, nilai 80 + UH 70 menghasilkan 75,
  draft bertahan pada navigasi internal, pengiriman tidak lengkap menyebut siswa,
  isi cepat mempertahankan UH, setoran berhasil dan perubahan ditandai kirim ulang.
  Angka 101 memakai modal validasi; tombol silang mengosongkan nilai.
- Unduhan Excel dibaca kembali oleh ExcelJS. Impor salah semester tidak mengubah
  isian; Excel valid diterapkan ke dua siswa. Admin hanya memantau/detail teks,
  ekspor mengikuti dua hasil filter dan page size atas/bawah sinkron. Wali mendapat
  tugas Bahasa Indonesia VII A; akun siswa ditolak pada URL langsung.
- Ukuran Chrome 320/390/768/1024/1440px: halaman tidak overflow horizontal;
  panel filter tetap di viewport dan kebab menampilkan aksi guru. Tidak ada
  galat runtime browser pada skenario yang diperiksa.

**Batas verifikasi:** viewport Chrome desktop, bukan perangkat fisik/Safari.
Belum menguji seluruh kombinasi data atau dua pengguna bersamaan. Pemeriksaan
periode tertutup/token lama dilakukan pada model yang dipakai provider, bukan
simulasi dua sesi yang berbagi backend. Belum ada API, MySQL, kunci Leger,
idempotensi jaringan atau penerbitan nilai ke Leger nyata. Semua state nilai
reset pada reload/logout/pergantian akun; setoran guru tidak bertahan untuk
kemudian dibaca setelah login Admin. Source RADISTER hanya dibaca sebagai acuan.

## Periode Akademik bersama — 27 Desember 2026

Master Tahun Ajaran dikembangkan dan berganti nama menjadi **Periode Akademik**;
URL /settings/master/tahun dan ID izin year tetap dipertahankan. Satu pasangan
ID tahun/semester aktif, status pengisian nilai per pasangan, revisi konfirmasi,
serta pemeriksaan peran Admin/Superuser berada pada MasterDataProvider.
Tahun baru belum aktif dan pengisian nilainya Ditutup. Pergantian periode tidak
menyalin, memindahkan atau menghapus penugasan/biodata/arsip.

Guru Mapel dan Raport Semester/STS kini memilih tahun dan semester dari sumber
bersama. Modul yang sudah membaca tahun aktif tetap menggunakannya, termasuk
wali, jabatan, tambah/detail guru, salin penugasan, siswa/alumni dan upload arsip.
Dashboard menampilkan semester dan status. Filter historis tetap lokal.
Daftar semester dipusatkan pada utils/academicPeriod.js. Tahun yang dipakai
antrean raport, berkas siswa, ijazah dan SKL diregistrasikan sepanjang portal
untuk perlindungan edit/hapus, tanpa memindahkan store root berkas.

Panduan Periode Akademik memuat hubungan seluruh modul, langkah, contoh dan
batas reset. Catatan teknis master menjelaskan file, state, referensi dan rencana
backend bersama untuk integrasi RADISTER. Label navigasi, pencarian, Hak Akses,
pesan validasi, README dan panduan terkait diselaraskan. Tidak ada backend,
source aplikasi lain atau modul nilai/leger yang dibuat/diubah. Buka/tutup nilai
masih status pratinjau dan helper untuk integrasi; pengelolaan arsip tetap tersedia.

**Bukti pemeriksaan:**

- node frontend/scripts/verify-academic-period.mjs lulus: pasangan valid/tidak valid,
  revisi lama, aktivasi tanpa otomatis membuka nilai, status independen dan guard
  pengisian untuk pasangan aktif yang Dibuka.
- Lint frontend, build Next.js melalui .next-verify dan build Docusaurus lulus.
  Build dokumentasi memeriksa tautan; peringatan update checker Docusaurus tidak
  menghalangi build.
- Chrome headless memeriksa Batal, ganti semester/tahun, status yang dipertahankan
  per pasangan, default Guru Mapel/Wali Kelas/Master Jabatan/Raport Semester/STS,
  penugasan Ganjil mapel dan wali 2025/2026 yang tetap tersedia, antrean PDF lama
  yang tidak berubah periode serta pemisahan antrean STS/Semester.
- Upload antrean tetap tersedia saat nilai Ditutup; tahun rujukan antrean tidak
  bisa dihapus. Penambahan tahun baru diikuti default tahun lulus Ijazah/SKL dan
  ringkasan dashboard. Tidak ditemukan galat runtime browser pada skenario ini.
- Ukuran 320/390/768/1024/1440px: halaman dan modal tidak melampaui viewport;
  Escape menutup modal. Pilihan tahun/semester modal diberi nama aksesibel eksplisit.
- Akun Admin dapat mengganti periode; Guru Mapel/Wali/Siswa ditolak saat membuka
  pengubahan periode melalui URL langsung. Reload mengembalikan periode contoh.

**Batas:** pemeriksaan memakai viewport Chrome desktop, bukan perangkat fisik
atau Safari. Belum memeriksa semua kombinasi mutasi seluruh modul. Tidak ada
nilai nyata, OCR, persistensi database, sinkronisasi antar pengguna/perangkat atau
integrasi lintas aplikasi yang diuji. Master/periode tetap memori dashboard dan
reset saat reload/logout/berganti akun. Panduan membedakannya dari store root siswa/berkas.

## Rapikan modal Tambah Mata Pelajaran

Checkbox Aktifkan di Leger dibuat sejajar teks di kiri melalui selector flex
yang mengatasi aturan grid label form. Form diberi jarak 14px antarbagian agar
isian nama tidak menempel pada baris kode/induk. Ukuran checkbox 13px, gap teks
7px dan margin 0. Tidak mengubah field, aksi, tabel atau aturan mapel.
Dokumentasi teknis diperbarui. Lint berhasil. Chrome headless pada 1440/390px
memeriksa checkbox 13px di kiri, gap teks 7px, pusat vertikal sejajar, jarak
antarisian 14px serta klik label yang tetap mengubah checkbox. Tidak ditemukan
galat runtime. Pemeriksaan menggunakan viewport Chrome dan data frontend.

## Nama menu Mata Pelajaran

Nama Master Mata Pelajaran disingkat menjadi Mata Pelajaran pada menu
Pengaturan, pencarian, judul, breadcrumb, informasi, katalog Hak Akses dan
pesan validasi/peran. Panduan, catatan teknis dan README diselaraskan. URL
/settings/master/mapel, nama file panduan dan ID permission subject tetap agar
tautan/data tidak terputus. Tidak mengubah kolom, aksi atau alur penyimpanan.

## Koreksi hasil pemeriksaan kesamaan katalog mapel RADISTER

Pemeriksaan ulang menemukan data awal sebelumnya masih 14 mapel datar,
meskipun header dan jumlah aksi sudah sama. Katalog bawaan kini disamakan
berdasarkan source: 19 mapel, 16 aktif, induk PAI/MULOK, kode/nama/urutan/status
yang sama. ID relasi 14 mapel lama dipertahankan. Ikon edit/hapus juga menjadi
pen/trash sesuai source, menggantikan pen-to-square/trash-can. Panduan mengakui
batas perbandingan source bawaan versus katalog database runtime yang tidak
dibaca. Tema aplikasi dan batas frontend tetap. Lint/build frontend berhasil.
Uji model membandingkan 19 record penuh terhadap referensi yang diturunkan
dari source RADISTER. Chrome headless memeriksa isi ketujuh kolom, keempat
ikon, hitungan 16 aktif, perubahan status PAI/submapel serta hubungan Matematika
pada Guru Mapel yang masih tersambung. Tidak ditemukan galat runtime.

## Samakan Master Mata Pelajaran dengan kolom dan aksi RADISTER

Menghapus pagination/view/filter/pencarian tabel dan menampilkan semua mapel.
Kolom: No, Kode, Induk Mapel, Mata Pelajaran, Urutan, Status, Aksi. Status
checkbox dan aksi langsung atas/bawah/edit/hapus mengikuti source RADISTER.
Form memakai kode/induk/nama, status hanya saat tambah. Urutan dan hierarki
memakai model bersama. Hapus menjadi sembunyikan record/reparent anak sambil
mempertahankan ID tugas lama. Tidak menyalin backend atau menambah kontrol
pemulihan server palsu. Panduan/teknis/ringkasan diperbarui.
Lint dan build frontend berhasil. Uji model membandingkan tujuh header serta
empat label aksi langsung dengan source lokal RADISTER, memeriksa urutan/batas,
validasi induk dan kode, eksklusi status induk/anak, soft delete/reparent serta
referensi tugas lama. Chrome headless memastikan semua 14 baris awal ada di DOM,
tanpa view/filter/pagination; reorder, form, checkbox, parent terkunci, hapus
induk dan mapel berpenugasan, simpan ulang tugas lama, serta lebar 320/390/768/
1440px tanpa overflow halaman/galat runtime. Batas: fixture frontend, bukan
Leger/backend, transaksi server atau pemulihan lintas perangkat.

## Master Mata Pelajaran dan sumber Guru Mapel

Menambah /settings/master/mapel: kode/nama/kelompok/status, CRUD, filter,
pagination dan dropdown aksi dengan komponen bersama. Katalog 14 mapel awal
dipindahkan ke SubjectsProvider dengan ID tetap. Pilihan, filter, validasi,
detail dan Excel Guru Mapel membaca satu sumber. Nonaktif menahan tugas baru
tanpa menghapus tugas lama; history melindungi penghapusan. Label periode lama
tetap snapshot. Pengaturan/pencarian/katalog izin serta dokumentasi diperbarui.
DataToolbar tanpa aksi massal tidak menampilkan toolbar/kebab kosong.
Backend, kurikulum resmi dan nilai belum diimplementasikan.
Lint dan build frontend berhasil. Uji model mencakup normalisasi/duplikat,
filter, ID tetap, tugas lama mapel nonaktif versus penugasan baru, konflik
periode, template/impor/ekspor dengan nama master terbaru. Chrome headless
memeriksa tambah/edit/status/hapus, validasi yang mempertahankan draft, proteksi
mapel berhistory meski tugas berakhir, sinkron Guru Mapel, snapshot label/periode
riwayat, Excel dan pagination. Tidak ada overflow pada 320/390/768/1440px atau
galat runtime. Superuser/Admin dapat membuka; Guru/Wali/Siswa diblokir.
Data dan pemeriksaan memakai fixture frontend, bukan backend/kurikulum resmi.
Build Docusaurus berhasil. Inventaris dokumentasi kini 64 halaman, 44 route,
17 modul dan 247 tautan relatif antardokumen dengan target tersedia.

## Ikon header halaman lebih kecil pada ponsel

Aturan page-heading.css bersama pada lebar sampai 640px hanya mengecilkan
simbol ikon 20px ke 18px; ikon gambar header menjadi 20px. Kotak/background
hijau tetap 34px dengan bentuk dan bayangan semula, sesuai koreksi pengguna.
Mencakup semua menu yang memakai header bersama, tanpa mengubah ukuran desktop,
judul/badge, navbar, sidebar atau tombol aksi. Dokumentasi responsivitas
diperbarui. Lint berhasil. Chrome headless memeriksa lebar 390/640px dengan
kotak tetap 34px dan simbol 18px, serta 641/768/1440px tetap 34px/20px.
Header Daftar Guru/Guru Mapel/Dashboard/Profil diperiksa tanpa overflow atau
galat runtime. Ukuran latar tidak berubah; tidak menjalankan build frontend
produksi ulang karena perubahan hanya CSS bersama.

## Bedakan ikon menu guru dan selaraskan header

Data Guru memakai kumpulan pengguna; Penugasan Guru memakai clipboard tugas.
Enam submenu memakai identitas, akun terkunci, guru mengajar, toga, struktur
jabatan dan riwayat. Header membaca objek ikon submenu yang sama. Renderer
sidebar mendukung props ikon bernama dan path SVG lama, termasuk flyout.
Tidak mengganti font/dependensi, ukuran atau aturan menu. Dokumentasi teknis
diperbarui. Lint/build frontend berhasil. Uji konfigurasi memastikan delapan
jenis ikon unik tersedia, header memakai objek submenu yang sama dan path SVG
lama tetap didukung. Chrome headless memeriksa ikon kedua induk, kecocokan
enam header/sidebar, pemuatan font lokal dan drawer 390px tanpa overflow atau
galat runtime. Pemeriksaan terbatas pada pratinjau desktop/viewport ponsel.

## Pisahkan menu Data Guru dan Penugasan Guru

Data Guru berisi Daftar Guru/Guru Nonaktif; Penugasan Guru berisi Guru Mapel,
Wali Kelas, Master Jabatan dan Riwayat Penugasan. Konfigurasi label/rute/ikon/
pencarian/breadcrumb dipusatkan di utils/teacherNavigation.js. Sidebar membuka
induk sesuai item aktif, judul daftar menjadi Daftar Guru. URL, ID, data serta
peran tidak diubah; tidak ada halaman atau backend baru. Panduan, ringkasan,
README, catatan teknis dan laporan audit dokumentasi diperbarui.
Lint dan build frontend berhasil. Uji model memeriksa pembagian 2/4 submenu,
alias, active group, breadcrumb, pencarian dan batas peran. Chrome headless
memeriksa klik keenam halaman, induk otomatis aktif, judul Daftar Guru, hasil
pencarian, flyout saat sidebar diperkecil, serta drawer 390px yang menutup
setelah navigasi. Tidak ditemukan overflow halaman atau galat runtime pada
skenario tersebut. Pemeriksaan terbatas pada fixture frontend.

## Label dan kontras Akun Nonaktif

Teks badge sel gabungan Username/Password menjadi Akun Nonaktif. Warna khusus
latar merah muda, teks merah tua dan border lembut membuatnya terlihat pada
baris putih/abu-abu. Selector dan komponen dipakai Data Guru, Wali Kelas dan
Guru Mapel; badge kepegawaian, state akun dan split saat aktif tetap sama.
Panduan terkait serta catatan teknis diperbarui.

## Perjelas gabungan kredensial nonaktif dan pemisahan saat aktif

Struktur colspan=2 tetap dipakai. Latar badge Nonaktif diperlebar memenuhi sel
gabungan Username/Password agar penggabungan terlihat jelas. Aktivasi kembali
merender dua sel kredensial dan ikon semula melalui teacher.active yang sama.
Tidak mengubah akun, penugasan atau header tabel. Panduan dan catatan teknis
diperbarui. Lint/build frontend berhasil. Chrome headless memeriksa batas sel
gabungan tepat dari awal Username sampai akhir Password, latar status selebar
sel, lalu aktivasi dari Data Guru yang langsung mengembalikan dua sel dan tiga
ikon di Guru Mapel tanpa reload. Nonaktifkan kembali menghasilkan satu sel
colspan=2 lagi. Lebar 390/768/1440 tidak meluber dan tanpa galat runtime.
Pemeriksaan memakai akun dummy frontend, bukan autentikasi server.

## 27 Desember 2026 - Audit kelengkapan dokumentasi

Memetakan 43 route page.jsx dan 16 modul ke panduan/catatan teknis.
Melengkapi ringkasan menu, arsitektur/provider, kredensial akun nonaktif,
riwayat mapel, batas proteksi master dan fixture arsip. Penjelasan lama yang
bertentangan dikoreksi pada panduan aktif. Tidak mengubah kode frontend/backend.
Temuan yang memerlukan perubahan kode dicatat terpisah tanpa dianggap selesai.
Laporan: [Audit dokumentasi](02-audit-dokumentasi.md).
Build Docusaurus berhasil dengan onBrokenLinks/onBrokenMarkdownLinks=throw.
Pemeriksaan inventaris memverifikasi 62 halaman Markdown, 43 route (9 redirect),
16 modul dan 235 tautan relatif antardokumen. Pemeriksaan diff tidak menemukan
whitespace bermasalah. Tidak menjalankan ulang frontend/browser karena perubahan
pekerjaan ini hanya dokumentasi; bukan audit runtime atau backend.

## Sel akun nonaktif gabungan

Username dan Password akun guru nonaktif kini digabung menjadi satu sel dengan
badge Nonaktif di tengah melalui TeacherAccountCells bersama. Berlaku pada Data
Guru, Wali Kelas dan Guru Mapel. Akun aktif dan kelas tanpa guru tetap seperti
sebelumnya; kepegawaian/penugasan tidak berubah. Panduan terkait diperbarui.
Lint dan build frontend berhasil. Chrome headless memeriksa colspan dua kolom,
badge di tengah, keselarasan Kepegawaian/Aksi, akun aktif tetap lengkap, kelas
tanpa wali tetap dua tanda —, serta penonaktifan dari Wali Kelas tersinkron ke
Guru Mapel. Lebar 390/768/1440 tidak meluber dan tidak ada galat runtime.
Pemeriksaan terbatas pada data frontend dan viewport Chrome.

## Penjelasan akun nonaktif pada Guru Mapel

Panduan Guru Mapel diperjelas: username/password kosong ketika akun nonaktif;
badge Kepegawaian Aktif tidak berarti akun aktif. Contoh Agus Setiawan serta
jalur aktivasi melalui Data Guru/Guru Nonaktif dicatat. Tidak mengubah kode,
data atau tampilan aplikasi.
## 27 Desember 2026 - Guru Mapel frontend

Menambah menu Guru Mapel: pasangan kelas–mapel per tahun/semester, banyak tugas
per guru, edit terpilih, impor/template/ekspor, pengakhiran sebagian/seluruh tugas
dan data dummy. Identitas/akun memakai Data Guru; akun dan kepegawaian terpisah
dari tugas. Detail Guru dan Riwayat Penugasan membaca hubungan yang sama.
Katalog mapel masih contoh terpusat, belum Master Mapel/kurikulum atau nilai RADISTER.
Penyalinan riwayat mapel dan backend tetap rencana. Dokumentasi panduan dan teknis
menjelaskan perbedaan dengan alur server RADISTER.

Pemeriksaan: pnpm frontend lint dan build berhasil; Docusaurus build berhasil.
Uji model mencakup konflik pasangan, pemindahan atomik, isolasi semester,
guru tidak tersedia, filter pasangan yang sama, periode riwayat dan Excel.
Chrome headless memeriksa tambah, konflik, edit beberapa guru, akhiri sebagian,
Detail Guru, Riwayat, template/impor/ekspor dan sinkronisasi nonaktif akun.
Lebar 320/390/768/1024/1440 tidak meluber dan tidak ditemukan galat runtime.
Superuser dapat membuka halaman; Guru/Wali/Siswa diblokir pada pratinjau.
Pemeriksaan hanya pada fixture dan satu tab, bukan autentikasi, transaksi atau
konkurensi server. State dashboard hilang saat reload/logout/ganti akun portal.

## 27 Desember 2026 - Nonaktifkan akun dari Wali Kelas

Kolom Password Wali Kelas menambah ikon gembok setelah reset sandi, melalui
callback onDeactivate pada TeacherAccountCells bersama Data Guru. Modal akun,
validasi tanggal/alasan dan mutasi TeachersProvider dipakai ulang. Status akun
pada ID guru yang sama langsung terbaca Data Guru/Guru Nonaktif, tanpa mengubah
kepegawaian atau penugasan. Ikon tidak tampil untuk kelas tanpa guru atau akun
yang sudah nonaktif. Panduan/teknis diperbarui; backend tidak diubah.
Lint, build frontend dan Docusaurus berhasil. Chrome headless memeriksa urutan
mata/reset/gembok, kelas kosong tanpa tombol akun, Batal/validasi, penonaktifan
dari Wali Kelas yang langsung terbaca Data Guru/Guru Nonaktif, kepegawaian dan
hubungan wali tetap, serta aktivasi yang mengembalikan username/ikon yang sama.
Lebar 320/390/768/1440 tanpa overflow halaman atau galat runtime. Pengujian
terbatas pada akun/data pratinjau, bukan pencabutan akses server.

## 27 Desember 2026 - Label status Riwayat Penugasan

Label Tercatat diganti Aktif pada tabel/filter, detail dan Excel; pasangan
status kini Aktif/Sebagian Berakhir/Berakhir. Label detail dan Excel memakai
helper model yang sama. Keterangan menegaskan status berlaku pada tahun ajaran
baris tersebut, terpisah dari akun, kepegawaian dan tahun aktif aplikasi.
Tidak mengubah aturan, key status, data periode atau backend.

## 26 Desember 2026 - Kepegawaian di Guru Nonaktif

Menambah kolom Kepegawaian setelah Username pada Guru Nonaktif. Badge Aktif/
Berhenti/Pensiun membaca record guru yang sama dengan Data Guru melalui
TeacherEmploymentBadge bersama, tanpa menggandakan state/style. Lebar delapan
kolom dibagi ulang dan colspan kosong disesuaikan. Panduan/teknis diperbarui;
tidak ada perubahan backend atau mutasi status baru.
Lint, build frontend dan dokumentasi berhasil. Chrome headless memeriksa
delapan kolom, akun nonaktif dengan kepegawaian Aktif, perubahan ke Berhenti
melalui Data Guru yang langsung terbaca pada Guru Nonaktif, dan lebar 320–1440
tanpa overflow halaman atau galat runtime. Data tetap pratinjau dalam memori.

## 26 Desember 2026 - Status Kepegawaian guru

Data Guru menambah kolom/filter dan aksi Kepegawaian: Aktif/Berhenti/Pensiun.
Modal tanggal/catatan dan konfirmasi memperlihatkan bahwa akun/relasi tugas
tetap. Perubahan menyimpan riwayat pada ID guru yang sama; default fixture/
tambah/impor Aktif, termasuk guru contoh dengan akun nonaktif. Edit biodata
tetap terpisah. Ekspor menyertakan status/tanggal/catatan terakhir.
Aturan bersama menolak tugas baru/salin untuk kepegawaian Berhenti/Pensiun;
tugas lama dapat dipertahankan atau diakhiri. Provider memeriksa peran/status
asal; tanggal/catatan divalidasi. Guru berhistory kepegawaian dijaga dari hapus.
Dokumentasi diperbarui. Seluruhnya frontend, tidak ada perubahan backend.

Lint dan build frontend berhasil. Build Docusaurus berhasil setelah penulisan
pembanding tanggal diperbaiki menjadi teks yang valid untuk MDX. Uji model
memeriksa status/tanggal/catatan, stale state, riwayat, akun tetap, edit biodata,
filter, tugas baru/salin ditolak dan tugas lama tetap. Chrome headless menguji
form/validasi/batal/konfirmasi, filter Pensiun, ekspor Excel berikut status akun
yang terpisah, edit biodata, pilihan Wali/Jabatan, sumber salin dan riwayat tugas
tidak berubah, akun diblokir tanpa mengubah Pensiun, serta kepegawaian kembali
Aktif tanpa mengaktifkan akun. Dua kejadian kepegawaian tetap terlihat.
Admin/Superuser diizinkan; Wali/Guru/Siswa ditolak. Lebar 320/390/768/1024/1440
tanpa page overflow atau galat runtime. Verifikasi terbatas pada pratinjau lokal.

## 26 Desember 2026 - Penjelasan status akun dan tugas guru

Memperjelas dokumentasi perbedaan Nonaktifkan Akun dengan berakhirnya tugas:
akun dapat diblokir tanpa mengakhiri tugas, dan mengakhiri seluruh tugas tidak
menonaktifkan akun. Panduan memberi tabel kondisi serta dua tindakan terpisah
ketika guru berhenti. Tidak ada status/tombol Nonaktifkan Guru tambahan; menu
Guru Nonaktif saat ini membaca akun nonaktif. Menautkan penjelasan dari Data
Guru dan memperbarui petunjuk ikon gembok. Hanya dokumentasi yang diubah.

## 26 Desember 2026 - Tombol nonaktifkan akun Data Guru

Kolom Password Data Guru menambah ikon gembok setelah reset sandi. Tombol
membuka modal status akun bersama dengan tanggal/alasan; tidak mengakhiri
penugasan. Slot tambahan AccountPasswordCell dipakai TeacherAccountCells
tanpa menyalin komponen atau handler. Akun nonaktif tetap tidak menampilkan
username/password. Panduan dan teknis diperbarui; backend tidak diubah.

## 26 Desember 2026 - Dropdown Guru Nonaktif

Lebar RowActionMenu Guru Nonaktif disesuaikan menjadi 168 px agar label
Aktifkan Kembali tetap satu baris. Komponen/desain bersama dan aksi tidak berubah.
Panduan menu diperbarui.

## 26 Desember 2026 - Riwayat periode penugasan frontend

Wali Kelas/Master Jabatan menyimpan daftar relasi beserta catatan periode.
Pergantian/pelepasan/nama jabatan menutup catatan lama, penugasan baru membuka
periode baru; no-op tidak menggandakan. Riwayat guru/tahun tetap tampil ketika
seluruh tugas berakhir, dengan filter/status Tercatat/Sebagian berakhir/Berakhir.
Detail dan Excel memuat periode, waktu WIB, keterangan dan pelaku. Tanggal
mulai fixture lama tidak dikarang. Salin tidak menghidupkan tugas berakhir.
Aksi pelepasan diberi label Akhiri. Identitas guru/tahun yang dirujuk history
dijaga dari hapus. Status akun tetap terpisah. Panduan/teknis/README diperbarui.
Seluruhnya frontend di memori; tidak mengubah atau menambahkan backend.

Lint, build frontend dan Docusaurus berhasil. Uji model memeriksa ganti/akhiri/
tugaskan kembali, no-op, catatan berakhir tidak termutasi, snapshot nama jabatan,
tanggal fixture kosong, pengelompokan/status dan salin. Chrome headless menguji
pergantian wali, batal/akhiri, penugasan ulang, simpan tanpa perubahan, pelepasan
jabatan dan rename, hasil akhir guru tetap tampil, larangan salin tugas berakhir,
salin tugas tersimpan ke tahun aktif serta proteksi guru yang hanya punya
riwayat jabatan. Excel hasil filter dibaca ulang: satu guru/tahun dengan empat
periode menghasilkan empat baris data dan status berakhir. Admin/Superuser
diizinkan; Wali/Guru/Siswa ditolak. Lebar 320–1440 tanpa page overflow atau galat
runtime. Bukti ini hanya pratinjau lokal, bukan persistensi/audit server.

## 26 Desember 2026 - Guru Nonaktif, tahap pertama

Menu `/guru/nonaktif` terpisah dari Riwayat Penugasan; khusus Admin/Superuser.
Daftar memakai store guru yang sama, pencarian/urutan/pagination dan dropdown
Detail/Aktifkan Kembali. Modal akun Data Guru/Wali Kelas meminta tanggal/alasan
penonaktifan, mencatat kejadian status dan memeriksa status asal. Aktivasi
mempertahankan ID/username, alasan terakhir dan mereset sandi contoh.
Guru nonaktif/bercatatan status/berpenugasan wali ditahan dari Hapus Data Guru.
Tidak menghapus atau mengakhiri tugas, tidak mencabut sesi/login nyata; alur
pengakhiran/riwayat tugas permanen menjadi tahap menu berikutnya. Dokumentasi
menu, teknis dan README diperbarui. Backend RADISTER tidak diubah.

Lint, build frontend dan build Docusaurus berhasil. Uji model memeriksa alasan/
tanggal, stale status, identitas tetap, reset sandi contoh dan dua kejadian status.
Chrome headless memeriksa catatan lama kosong, validasi, batal, nonaktifkan,
detail alasan beberapa baris, aktivasi, sandi reset dan riwayat Ahmad Fauzi
tetap sama sebelum/sesudah. Admin/Superuser dapat membuka; Wali/Guru/Siswa
ditolak. Lebar 320/390/768/1024/1440 tanpa overflow halaman atau galat runtime.
Tidak menguji penghentian sesi server karena integrasi tersebut belum tersedia.

## 26 Desember 2026 - Ekspor dan Print Alumni

Toolbar Alumni menambah Ekspor Excel dan Print sebelum Muat Ulang. Keduanya
mengambil seluruh hasil filter/pencarian lintas halaman, tanpa Aksi/kredensial.
Kolom/nilai laporan dipakai bersama Excel dan print. NIS/NISN Excel berupa teks;
Print memakai kop dan CSS SI-MATSAMA bersama dalam iframe, A4 portrait.
Controller memeriksa peran, hasil kosong dan klik bersamaan dengan useFeedback.
Panduan/teknis diperbarui; cetak biodata belum dibuat dan backend tidak berubah.
Lint, build frontend dan build dokumentasi berhasil. Workbook dibaca ulang untuk memeriksa
delapan kolom, L/P serta NIS/NISN dengan nol awal tetap string. Generator Print
di Chrome memeriksa delapan kolom, portrait, teks aman dan cleanup iframe;
kedua output tidak menyertakan kredensial. Dialog OS/printer fisik belum diuji.

## 26 Desember 2026 - Data dummy Alumni

Menambah tiga identitas alumni fiktif dengan NIS/NISN unik, variasi L/P,
kelas IX A/IX B dan tahun kelulusan 2024/2025 serta 2025/2026. Fixture masuk
store siswa root yang sama sehingga detail/Data Siswa/Kleper tetap sinkron;
12 siswa aktif lama tetap tersedia. Akun fixture alumni nonaktif secara bawaan.
Catatan biodata bertanda DATA DUMMY. Data kembali ke fixture saat reload.
Panduan Alumni, Data Siswa dan dokumentasi teknis diperbarui.

## 26 Desember 2026 - Kolom NISN dan L/P Alumni

Menambahkan NISN setelah NIS dan L/P setelah Nama Siswa pada daftar Alumni.
Nilai mengikuti biodata yang sama, bukan salinan baru. Jenis kelamin kosong
ditampilkan —. Tabel menjadi sembilan kolom, termasuk colspan saat kosong;
lebar dibagi ulang agar Nama tetap proporsional. Dokumentasi diperbarui.

## 26 Desember 2026 - Lebar kolom Alumni

Mengganti aturan kolom selain Nama yang sebelumnya dipadatkan menjadi 1%.
Tabel kini memakai layout tetap dengan proporsi tiap kolom; Nama memperoleh
26% dan tidak lagi menyerap seluruh sisa ruang ketika daftar kosong.
Nama panjang dapat membungkus. Panduan Alumni dan teknis diperbarui.
Uji CSS di Chrome untuk tabel kosong/terisi pada lebar 320/768/1440 memastikan
kolom Nama sekitar 26% dan tidak ada overflow halaman. Pemeriksaan ini memakai
fixture tabel terisolasi; tidak mengulang seluruh alur kelulusan.

## 26 Desember 2026 - Alumni dari Data Siswa

Menambah submenu `/master_siswa/alumni` dan toolbar Tetapkan Alumni kelas 9,
mengikuti alur pilihan/konfirmasi RADISTER. Siswa aktif dicentang otomatis,
yang tidak dipilih tetap aktif. Hasil memakai ID/biodata/file/akun yang sama,
dengan snapshot kelas/tahun dan waktu/pelaku penetapan. Tahun aktif tidak diubah.
Daftar lintas tahun menyediakan pencarian, filter, pagination, muat ulang
state dan Detail dengan renderer biodata bersama. Tidak ada editor/hapus pada
daftar Alumni. Status/kelas/tahun alumni terkunci pada Edit Siswa; hapus alumni
ditolak. Manual/impor Lulus harus memberi konteks kelulusan yang sah. Pemeriksaan
peran dilakukan juga pada mutasi provider; akses khusus Admin/Superuser.
Dokumentasi menu/teknis/README diperbarui. Data masih di memori root; API,
keanggotaan lintas tahun, transaksi/idempotensi, cetak biodata dan kenaikan kelas
7/8 belum diimplementasikan pada pekerjaan ini.

Lint, build frontend dan build dokumentasi berhasil. Uji model memeriksa pemilihan sebagian,
ID tetap, tanggal WIB, filter/pencarian, penolakan kelas/tahun/NIS yang tidak
sah dan pemrosesan ulang, tanpa memutasi input. Chrome headless memeriksa
daftar kosong, pilihan otomatis, konfirmasi/batal, satu hasil alumni, detail
baca, edit biodata tetap menjaga alumni dan status/kelas terkunci. Akses Admin/
Superuser berhasil; Wali/Guru/Siswa ditolak. Lebar 320/390/768/1024/1440 tidak
menimbulkan page overflow atau galat runtime. Ini pengujian frontend lokal;
transaksi server, login nyata dan penyimpanan permanen belum tersedia.

## 26 Desember 2026 - Penyelarasan layout cetak SI-MATSAMA

Inventaris fitur cetak menemukan Berkas Siswa/Arsip Tersimpan dan Kleper.
Checklist mengikuti `utils/berkasSiswaActionHandler.js` dan `styles/print.css`
SI-MATSAMA di WSL: kop bergaris, informasi kelas/wali/tanggal, tabel berkelompok,
badge status serta dua area tanda tangan. Tidak menambah Print pada menu lain.
Kleper memakai gaya laporan bersama, tetap A4 portrait, delapan kolom dan
halaman per huruf dari Excel acuan; sumber SI-MATSAMA tidak memiliki Kleper.
Utilitas `utils/printDocument.js` mengisolasi CSS di iframe, menunggu font,
membersihkan dokumen setelah cetak, serta menulis data dengan textContent.
CSS cetak global Berkas Siswa dihapus agar tidak mengganggu menu lain.
Font Rubik lokal mengikuti font laporan yang diwarisi dari aplikasi sumber.
Cakupan data tidak berubah: checklist halaman terlihat, Kleper seluruh filter.
Panduan dan teknis diperbarui; tidak ada perubahan backend.

Lint, build frontend dan build Docusaurus berhasil. Dokumen generator diperiksa di Chrome:
nomor awal pagination, header bertingkat, tiga warna badge, dua tanda tangan,
delapan kolom Kleper serta data menyerupai HTML tetap sebagai teks. PDF uji
checklist satu halaman dan dua kelompok Kleper menjadi dua halaman portrait.
Cleanup setelah afterprint dan penanganan kegagalan print diperiksa. Dialog
interaktif OS dan printer fisik belum diuji; pemeriksaan generator tidak
menggantikan pengujian klik seluruh alur menu.

## 26 Desember 2026 - Penyederhanaan filter Kleper

Pilihan urutan Nama A–Z/Z–A dihapus dari UI dan state. Model selalu mengurutkan
A–Z; filter Huruf A–Z tetap tersedia. Ekspor/Print tetap seluruh hasil filter.

## 26 Desember 2026 - Orientasi Print Kleper

Print Kleper diubah menjadi A4 portrait pada CSS dokumen cetak iframe.
Pengaturan halaman workbook Excel tidak diubah. Panduan/teknis diperbarui.

## 26 Desember 2026 - Kleper dari Master Data Siswa

Menu `/kleper` mengikuti layout kelompok huruf A–Z file Excel acuan, tanpa
menyalin identitas file. Data diturunkan langsung dari student.id dan master;
kelas/tahun masuk serta keluar menjadi kolom terpisah. Master Data Siswa
menambah pilihan kelas keluar/tahun keluar dan kelas masuk dari master,
termasuk template/impor/validasi/referensi tahun. Kleper hanya membaca data.
Toolbar hanya Ekspor Excel dan Print, keduanya seluruh hasil filter/lintas
halaman; tanpa filter seluruh siswa. Dropdown baris Detail mengikuti komponen
bersama. Ekspor lembar per huruf, cetak terisolasi per huruf tanpa Aksi.
Panduan/teknis ditambahkan; backend belum dibuat.
Lint, build frontend dan build Docusaurus berhasil. Browser memeriksa 12 siswa master, toolbar hanya 2 aksi,
ekspor seluruh hasil lintas halaman dan filter huruf, susunan Excel 8 kolom,
judul/lembar per huruf, update master pada ID sama serta kelas/tahun keluar.
NIS dengan nol awal tetap teks. Dokumen Print diperiksa sesuai filter tanpa
Aksi dan tanpa menafsirkan nama sebagai HTML; dialog/printer fisik tidak diuji.
Impor Data Siswa memakai header baru berhasil dan tampil di Kleper. Filter
kelas/tahun, validasi hasil kosong dan lebar 320/390/768/1440 diperiksa tanpa
page overflow/error runtime.

## 26 Desember 2026 - Log Upload SKL dan log arsip bersama

Route/sidebar Log Upload SKL aktif: tabel ringkasan, detail file, checkbox,
filter kalender/alasan, pencarian nested, ekspor pilihan dan hapus batch/file
dengan konfirmasi. Ada 12 fixture. Upload SKL satuan/batch menambah log hasil;
duplikat batch diberi status Dilewati dan bukan sukses/gagal. Batch gagal tetap
tidak menyimpan sebagian. Hapus log tidak mengubah arsip/PDF.
Page/hook/model/CSS log Ijazah diekstrak ke komponen bersama; provider data
SKL/Ijazah tetap terpisah. Formatter kalender/waktu WIB juga dipakai bersama.
Tidak ada backend/worker yang diaktifkan. Panduan dan catatan teknis diperbarui.
Lint, build frontend dan build Docusaurus berhasil. Browser memeriksa kedua halaman
log: fixture/filter bulan/pencarian nested, detail, batal/hapus catatan file,
ekspor Excel 12 kolom, upload SKL satuan/batch nyata, sebagian duplikat/semua
dilewati, batch gagal, isolasi state saat navigasi dan hapus log tanpa menghapus
arsip. Tabel saat filter kosong serta lebar 320/390/768/1440 diperiksa tanpa
page overflow/error runtime. Backend belum dibuat/diuji.

## 26 Desember 2026 - Aturan input file Edit Terpilih

AGENTS.md menetapkan kelas ui-archive-edit-file sebagai kewajiban untuk input
file native pada modal Edit Terpilih sekarang dan selanjutnya: padding 2px
simetris, tinggi mengikuti isi, tanpa override per fitur. Panduan frontend
mencatat pemakaian dan pengecualian input transparan pemilih kustom.
Tidak ada perubahan perilaku atau CSS pada pekerjaan ini.

## 26 Desember 2026 - Padding PDF Pengganti

Isian file pada Edit Terpilih Ijazah dan SKL memakai kelas bersama
ui-archive-edit-file dengan padding 2px simetris. Tinggi mengikuti isi;
jarak tombol Choose File ke border menjadi lebih rapat. Upload satuan/batch
tidak diubah.

Lint dan build dokumentasi berhasil. Computed style browser pada kedua editor
memastikan padding 2px simetris, tinggi field 34px dan tombol 28px tanpa terpotong.

## 26 Desember 2026 - Arsip SKL

Modul SKL dengan MVC/provider terpisah tersedia di `/arsip_skl`, mengikuti kolom
dan aksi source SI-MATSAMA: upload satuan/batch Excel+ZIP, edit per baris/pilihan,
Lihat/Download, ekspor Excel/ZIP, hapus baris ke trash serta hapus pilihan
permanen. Ada 12 fixture dan PDF DUMMY, bukan surat resmi. Toolbar/filter,
pagination dan dropdown memakai komponen bersama; ikon header/sidebar sama.
Batch membatasi 50 PDF/ZIP dan 1 MB/PDF serta melewati NISN terdaftar.
Identitas/validasi PDF, form field dan badge diekstrak agar SKL/ijazah DRY.
Masih frontend Admin/Superuser; backend, log upload dan halaman Trash SKL belum
dibuat. Panduan/batas penyimpanan serta rencana backend ditambahkan.
Lint, build frontend dan build Docusaurus berhasil. Browser memeriksa fixture/ikon, validasi
pilihan kosong, edit pilihan tanpa label/nama PDF berulang, Excel 7 kolom dan
ZIP 10 PDF, upload satuan/unduh, penolakan 1 MB lebih satu byte, penolakan
51 PDF/ZIP, batch valid dengan skip NISN duplikat, serta batch gagal tanpa
penambahan sebagian. Hapus baris, batal/hapus permanen, tabel kosong dan lebar
320/390/768/1440 diperiksa tanpa page overflow. Regresi edit Arsip Ijazah
dengan field/validasi bersama berhasil tanpa error runtime. Backend belum diuji.

## 26 Desember 2026 - Penyelarasan ikon navigasi dan header

Ikon sidebar/header menu tersedia dipusatkan pada utils/menuIcons.js: dashboard,
guru, siswa, penugasan, berkas beserta submenunya, Raport STS/Semester dan
Arsip/Trash/Riwayat/Log Upload Ijazah. Mode trash kini memakai ikon trash;
STS memakai ikon STS, bukan ikon Semester. Daftar Akun Admin memakai ikon
sidebar kartu identitas. Header pengaturan mengikuti ikon dropdown navbar.
Ukuran/tata letak/warna dan ikon outline akun dipertahankan.
Lint, build frontend dan build Docusaurus berhasil. Browser membandingkan
ikon header dengan sidebar secara persis pada 18 halaman tersedia, lalu
memeriksa nama ikon 4 header pengaturan terhadap dropdown navbar. Semua cocok
tanpa error runtime. Menu rencana yang belum memiliki halaman tidak diuji.

## 26 Desember 2026 - Ikon Log Upload Ijazah

Ikon header disamakan dengan sidebar memakai double-document-white.svg
melalui komponen Icon bersama. Tidak mengubah ukuran atau susunan header.

## 26 Desember 2026 - Lebar kolom Log Upload Ijazah

Tanggal Upload, Uploader dan Aksi dibuat pas mengikuti isi, tetap satu baris.
Minimum tabel 1500px dilepas agar tidak memaksa ruang kosong. Ukuran dan bobot
teks tidak berubah.
Pemeriksaan browser dengan CSS sumber terbaru pada 390/1440px memastikan
ketiga kolom satu baris, lebar sekitar 164/104/46px, tanpa page overflow.

## 26 Desember 2026 - Log Upload Ijazah

Route/menu Log Upload Ijazah mengikuti source SI-MATSAMA: ringkasan batch,
rincian file dalam modal, checkbox, filter kalender/alasan, pencarian nested,
ekspor Excel pilihan, hapus log batch/file dengan konfirmasi. Seluruh aksi
baris memakai dropdown bersama. Tabel/toolbar tetap tampil saat kosong.
Ada 12 fixture dengan 4 status semantik; upload baru/batch pratinjau menambah
log. Kegagalan batch tidak mengarang jumlah PDF dan tidak menyimpan sebagian.
Hapus catatan tidak menghapus arsip/PDF. Dokumentasi menjelaskan perbedaan
fixture Parsial dengan perilaku batch frontend serta rencana backend/retensi.
RowActionMenu bersama kini menempatkan portal di atas overlay modal asal agar
aksi file di Detail dapat diklik. Lint, build frontend dan build dokumentasi berhasil. Browser
menguji fixture, filter bulan/pencarian file nested, batal/hapus catatan file,
ekspor Excel 12 kolom dengan rincian, log sukses upload satuan/batch nyata,
log batch gagal, hapus log tanpa menghapus arsip serta keadaan filter kosong.
Lebar 320/390/768/1440 tidak menimbulkan page overflow/error runtime.
Integrasi backend, worker dan penyimpanan server belum diuji/belum dibuat.

## 26 Desember 2026 - Lebar kolom Riwayat Ijazah

NISN, Tahun Lulus, Waktu Perubahan dan Aksi dibuat pas dengan isi memakai
penanda field pada header/sel dan nowrap. Minimum tabel 2600px dilepas agar
tidak memaksa ruang kosong. Typography dan fungsi tabel tetap.
Lint berhasil. Browser pada 390/1440px memastikan NISN sekitar 82px,
tahun 72px, waktu 147px dan aksi 48px; seluruhnya satu baris tanpa page overflow.

## 26 Desember 2026 - Pemulihan style header bersama

Override typography th dan kelas scope halaman Riwayat Ijazah dihapus agar
header halaman/tabel memakai aturan bersama sepenuhnya. Hanya teks data
`tbody td` yang memiliki ukuran khusus 10,5px/bobot 400.
Browser membandingkan judul dan th dengan Arsip Ijazah: ukuran, ketebalan
dan warnanya sama. Teks data Riwayat tetap 10,5px/400.

## 26 Desember 2026 - Koreksi lingkup typography Riwayat Ijazah

Pengecilan dibatasi hanya pada teks data di tbody: 10,5px/bobot 400. Judul,
filter, pencarian, pagination, keterangan dan modal dikembalikan ke typography
bersama semula. Header tetap 12px/bobot 600. Penyesuaian ukuran opsi portal
FilterSelect yang ditambahkan pada pekerjaan typography juga dibatalkan.
Computed style browser memastikan isi 10,5px/400, header 12px/600, judul
desktop 20px/700, serta filter/pencarian/keterangan/pagination kembali 12px.

## 26 Desember 2026 - Ketebalan header Riwayat Ijazah

Ketebalan th Riwayat Ijazah dikembalikan ke 600 seperti header tabel bersama.
Ukuran header tetap 12px; isi tabel tetap 10,5px dan bobot normal 400.

## 26 Desember 2026 - Ukuran header Riwayat Ijazah

Ukuran header tabel Riwayat Ijazah dikembalikan ke 12px seperti tampilan
sebelum pengecilan. Bobot tetap normal 400; ukuran isi/filter tidak diubah.
Nama Sebelum pada fixture juga hanya berisi nama, tanpa akhiran penjelasan
"(ejaan lama)"; contoh perbedaan nama ditunjukkan melalui ejaan nama itu sendiri.

## 26 Desember 2026 - Typography Riwayat Ijazah

Teks Riwayat Ijazah diperkecil sedikit: isi tabel 10,5px, filter 11px dan
judul responsif 15–18px; header tabel tetap 10px. Bobot header, isi, nilai perubahan,
judul halaman/modal dan heading panel filter menjadi normal 400. Warna
nilai lama/baru tetap. Style dibatasi pada Riwayat Ijazah. FilterSelect
menyamakan ukuran opsi portal dengan ukuran teks pemicu.
Lint frontend dan build dokumentasi berhasil. Pemeriksaan computed style di
browser memastikan header/sel/nilai perubahan/judul berbobot 400, isi 10,5px,
header 10px, judul desktop 18px, serta opsi filter ponsel 11px.

## 26 Desember 2026 - Riwayat Ijazah

Route/menu Riwayat Ijazah mengikuti source SI-MATSAMA: tabel 8 kelompok
Sebelum/Sesudah, pengubah/waktu WIB, checkbox, ekspor pilihan dan hapus log.
Filter kalender serta urutan waktu/NISN memakai kontrol bersama. Tabel dan
toolbar selalu tampil saat kosong. Ada 12 fixture dummy; edit metadata Arsip
Ijazah menambah snapshot dalam satu pembaruan state provider dengan arsip.
PDF-only/edit tanpa perubahan tidak menggandakan riwayat. Hapus log tidak
menghapus atau memulihkan arsip. Panduan dan rencana transaksi audit backend
ditambahkan; semua data masih memori frontend.

Lint, build frontend dan build Docusaurus berhasil. Browser menguji 12 fixture,
filter bulan, validasi tanpa pilihan, ekspor Excel nyata 10 log/21 kolom,
edit arsip menghasilkan Sebelum/Sesudah, hapus log tunggal/pilihan tanpa
mengubah arsip, serta tabel kosong. Lebar 320/390/768/1440 tidak menimbulkan
page overflow/error runtime. Pemeriksaan belum mencakup integrasi backend.

## 26 Desember 2026 - Badge dan dropdown ijazah

Badge Keterangan di Arsip Ijazah dan Trash Ijazah mengikuti helper model bersama:
hijau untuk lengkap, merah untuk tanggungan, jingga untuk belum/kurang/menunggu,
abu-abu untuk kosong/keterangan lain. Dropdown baris Trash Ijazah diperlebar
menjadi 164px agar Hapus Permanen tidak turun menjadi dua baris.
Lint frontend dan build Docusaurus berhasil. Browser memeriksa tiga warna
berbeda pada kedua menu dan label Hapus Permanen satu baris di lebar
320/390/768/1400px, tanpa error runtime.

## 26 Desember 2026 - Isian PDF pengganti ijazah

Nama PDF lama di bawah input PDF Pengganti pada Edit Ijazah Terpilih dihapus.
Input tetap menampilkan nama file baru melalui kontrol native ketika dipilih.
PDF lama tetap tersimpan bila tidak ada pengganti; handler file tidak diubah.

## 26 Desember 2026 - Label editor ijazah

Label visual berulang pada setiap sel Edit Ijazah Terpilih dihapus dari JSX,
bukan disembunyikan memakai font-size. Nama kolom cukup di header tabel;
aria-label kontrol tetap menyebut nama field dan nomor baris. Label pada form
Upload Ijazah tetap ditampilkan.
Lint frontend berhasil. Browser memeriksa 10 baris edit tanpa label berulang,
kontrol tetap bernama untuk aksesibilitas, dan 10 label upload satuan tetap ada.

## 26 Desember 2026 - Trash Ijazah dan fixture arsip

Menu Sampah Ijazah menjadi Trash Ijazah pada sidebar, header, pencarian dan
panduan. Route `/trash_ijazah` memakai view/controller/provider diplomas yang
sama: tabel/filter/footer tetap tampil saat kosong, dropdown Lihat/Pulihkan/
Hapus Permanen, toolbar pulihkan/hapus permanen dan konfirmasi. Konflik nomor
diperiksa sebelum memulihkan seluruh pilihan. Tersedia 12 arsip dan 6 trash
dummy dengan PDF lokal bertanda DUMMY, bukan dokumen resmi. Hapus dari arsip
menambah tanggal dihapus; pulihkan mengembalikan metadata dan PDF yang sama.
Masih state frontend; belum ada backend, worker, log atau penyimpanan cloud.

Lint frontend, build frontend dan build Docusaurus berhasil. Browser menguji
validasi pilihan kosong, pulihkan satu data, unduh PDF dummy setelah pulih,
hapus lunak kembali ke trash, batal lalu hapus permanen seluruh pilihan dan
tabel/toolbar saat kosong. Navigasi sidebar mempertahankan data antarmenu.
Lebar 320/390/768/1400 diperiksa tanpa page overflow/error runtime. Ini belum
pengujian backend atau penghapusan file fisik.

## 26 Desember 2026 - Perataan tombol pemilih file

Skin input file modal bersama memakai padding vertikal seimbang dan line-height
eksplisit. Editor tidak lagi memaksa tinggi input file mengikuti input teks;
tombol Choose File tetap berada di dalam border tanpa terpotong di bawah.
Perubahan berlaku pada modal upload Ijazah dan pemakai skin bersama lainnya.
Pemeriksaan browser pada modal Upload Ijazah memastikan tinggi 38px, padding
4px pada setiap sisi dan tombol file tidak terpotong. Pemilihan/upload file
tidak diubah; pemeriksaan ini berfokus pada tampilan.

## 26 Desember 2026 - Penataan filter otomatis bersama

Aturan panel filter dipusatkan pada DataToolbar/master-data.css. Semua kontrol
dipasangkan dua kolom; jumlah ganjil membuat kontrol terakhir selebar panel.
Tombol reset tidak ikut hitungan. Tahun tidak lagi memaksa baris penuh sehingga
Arsip Ijazah menempatkan tahun/keterangan sejajar. Modifier pasangan per halaman
Raport dihapus karena sudah otomatis. Tinggi isian teks disamakan dengan select
pada panel ponsel. Dokumentasi responsivitas diperbarui.

Lint frontend dan build Docusaurus berhasil. Pemeriksaan browser pada Arsip
Ijazah, Raport STS, Berkas Siswa, Wali Kelas dan Master Jabatan di lebar 320,
390 serta 540 piksel memastikan panel/halaman tidak melebar; tahun/keterangan
Ijazah sejajar. Pemeriksaan ini mencakup tata letak frontend, bukan integrasi
backend.

## 26 Desember 2026 - Arsip Ijazah

Modul diplomas menyediakan route Arsip Ijazah, tabel/filter/pagination kosong,
pencarian navbar, checkbox, upload satuan/batch Excel + ZIP, template, edit per
baris/pilihan, Lihat/Download, ekspor Excel/ZIP serta soft-trash dengan konfirmasi.
Kolom/tindakan mengacu source SI-MATSAMA WSL, tema memakai komponen bersama.
Seluruh batch divalidasi sebelum mutasi. State portal hanya memori; backend,
cloud/job, OCR dan halaman Trash Ijazah belum dibuat. Panduan dan teknis ditambah.
Lint, build frontend dan build Docusaurus berhasil. Browser menguji validasi
pilihan kosong, upload PDF satuan, edit terpilih, unduh ZIP, hapus lunak serta
lebar ponsel tanpa pelebaran/page error. Batch Excel + ZIP diuji dengan file
contoh lokal. Ini belum verifikasi integrasi backend atau data asli.

## 26 Desember 2026 - Label Hapus Log

Label toolbar Log Upload Berkas disingkat menjadi Hapus Log pada tooltip dan
kebab. Perilaku validasi penghapusan tetap. Panduan diperbarui.

## 26 Desember 2026 - Label Hapus Permanen

Label toolbar Sampah Berkas disingkat dari Hapus Permanen Terpilih menjadi
Hapus Permanen, termasuk tooltip dan kebab. Aksi tetap memproses baris yang
dicentang dan meminta konfirmasi. Panduan diperbarui.

## 26 Desember 2026 - Label toolbar Berkas Siswa disingkat

Label di toolbar, tooltip dan kebab menjadi Download ZIP, Cetak Tabel dan
Hapus Semua Data. Cakupan aksi dan konfirmasi tetap; panduan diperbarui.

## 26 Desember 2026 - Panel filter raport dipadatkan

Filter STS/Semester pada layar sempit ditata tiga pasangan: jumlah/urutan,
tingkat/bagian dan semester/tahun. Modifier data-filter-paired pada CSS bersama
menempatkan tahun di sebelah semester; label Semester mencegah teks semua
semester terpotong. Nilai/handler filter tetap sama. Dokumentasi diperbarui.
Uji browser STS/Semester berhasil pada lebar 320/390/540px: semester dan tahun
sejajar serta panel/halaman tidak melebar. Lint frontend dan build Docusaurus
berhasil.

## 26 Desember 2026 - Raport MID menjadi Raport STS

Menu STS aktif di /raport_siswa/sts; alamat MID lama dialihkan. Tampilan dan
workflow memakai view/controller/model Semester bersama dengan reportType,
termasuk filter, tab edit, upload maksimal 50 PDF/1 MB, ekspor dan antrean.
Batch/edit menyimpan jenis; antrean serta record key STS/Semester dipisahkan.
Rencana satu PDF per siswa dari RADISTER dan pemeriksaan identitas/jenis STS
dicatat tanpa mengaktifkan OCR atau backend. Panduan STS, teknis dan README
diperbarui.
Pemeriksaan perubahan STS: lint frontend, build frontend dan build Docusaurus
berhasil. Browser menguji redirect MID, judul/modal STS, batch dan edit Genap,
pemisahan antrean saat navigasi ke Semester lalu kembali, lebar ponsel dan
page error. Semua skenario tersebut berhasil; isi PDF/OCR belum diperiksa.

## 25 Desember 2026 - Halaman catatan Pemantauan Berkas

Menu Pemantauan Berkas sekarang membuka ringkasan rancangan yang ditata dalam
kartu prinsip idempotensi, alur otomatis, tabel kendala, peran admin, kondisi
implementasi dan rujukan dokumentasi. Layout dua kolom menjadi satu di ponsel.
Halaman khusus Admin/Superuser dengan pemeriksaan route tampilan; tidak ada
worker, polling atau proses recovery yang diaktifkan. Dokumentasi diperbarui.
Lint frontend, build frontend dan build Docusaurus berhasil. Tautan dokumentasi
mengikuti routeBasePath situs yang berada di root. Uji browser belum dilakukan.

## 25 Desember 2026 - Rencana pemantauan ditangani sistem

Catatan pengguna tentang Pemantauan Berkas SI-MATSAMA ditambahkan pada panduan
utama Berkas Siswa. Arah perbaikan: idempotensi, rekonsiliasi dan recovery otomatis
untuk upload/cleanup/pemindahan/restore; admin menangani konflik yang membutuhkan
keputusan. Rancangan teknis mencakup key/payload, outbox, lease, retry, snapshot
hasil storage, keamanan cleanup dan kesehatan worker. Upload sukses dibedakan
dari cleanup tertunda; dijadwalkan tidak dianggap selesai. Sumber catatan dan
batas verifikasi dinyatakan. Dokumentasi saja, belum mengubah kode/backend.

## 25 Desember 2026 - Log Upload Berkas

Menu riwayat membuka tabel log, filter kalender/status/urutan/pencarian,
checkbox, pagination dan toolbar Ekspor/Periksa/Hapus. Disediakan 12 log dummy;
simpan upload lokal menambah catatan simulasi. Detail menampilkan metadata lokal.
Ekspor mengunduh semua hasil filter. Hapus memberi validasi karena kontrak hapus
log sumber belum tersedia. Tidak ada polling/retry/backend yang diaktifkan.
Data tetap memori. Panduan dan teknis diperbarui.
Lint, build frontend dan build Docusaurus berhasil. Model diuji untuk filter
status/tanggal dan pergantian hari Asia/Jakarta. Uji browser belum dilakukan.

## 25 Desember 2026 - Nama menu Sampah Berkas

Nama submenu, header dan breadcrumb diselaraskan menjadi Sampah Berkas agar
singkat dan jelas. README serta panduan terkait diperbarui. Route tetap
`/berkas_siswa/trash_berkas_siswa`; fungsi pemulihan/penghapusan tetap sama.

## 25 Desember 2026 - Lebar dropdown Sampah

Dropdown aksi per baris Sampah Berkas Siswa diperkecil dari 196px menjadi 152px
agar pas untuk Pulihkan dan Hapus Permanen. Memakai properti menuWidth pada
RowActionMenu bersama; ukuran font, ikon dan perilaku tetap.

## 25 Desember 2026 - Ikon Pulihkan pada dropdown

Fallback rotate-left menunjuk undo-green.svg yang tidak tersedia. Mapping
fallback dihapus agar resolver memakai glyph font lokal yang sudah tersedia.
Ikon Pulihkan kini memakai sumber yang sama dengan toolbar. Dokumentasi diperbarui.

## 25 Desember 2026 - Sampah Berkas Siswa

Menu Sampah kini membuka tabel/filter/toolbar/pagination yang tetap tampil
meskipun kosong. Tersedia enam snapshot dummy dengan Induk TRASH dan PDF contoh
sesuai keterangan. Aksi pulihkan/hapus permanen per baris atau pilihan meminta
konfirmasi; tanpa pilihan memberi validasi. Akses dan mutasi dibatasi Admin/
Superuser dalam pratinjau. Biodata/akun siswa tidak ikut dihapus. Restore kembali
ke daftar aktif; hapus permanen menghapus entry berkas dari store. View, model,
filter, checkbox dan generator PDF dipakai ulang. Dokumentasi diperbarui.
Lint, build frontend dan build Docusaurus berhasil. Pemeriksaan model memastikan
enam fixture sampah terpisah, restore muncul aktif dan hapus permanen mengurangi
record sampah tanpa mengubah populasi arsip. Uji browser belum dilakukan.

## 25 Desember 2026 - Menyelaraskan file contoh dengan keterangan

Fixture arsip kini membuat PDF lokal bertanda DUMMY sesuai bagian yang tersedia.
Kurang KK memiliki depan/transkrip, Kurang Depan memiliki transkrip/KK dan Kurang
Belakang memiliki depan/KK. Centang dan tindakan lihat/download membaca File
nyata. Data Belum Lengkap tetap kosong. File disiapkan saat provider terpasang,
tanpa menimpa file yang sudah ada. Panduan dan catatan teknis diperbarui.
Pemeriksaan memastikan pasangan file sesuai keterangan dan semua PDF dummy
dapat dibaca sebagai PDF satu halaman. Lint dan build Docusaurus berhasil.

## 25 Desember 2026 - Data dummy Arsip Tersimpan

Ditambahkan 12 snapshot identitas fiktif untuk tahun 2025/2026 dan 2024/2025,
kelas IX A/IX B, dengan variasi keterangan dan Induk berawalan DUMMY. Fixture
terpisah dari data/akun siswa aktif. File tidak disertakan; kolom file tidak
mengaku tersedia. Halaman menampilkan penanda dummy. Panduan diperbarui.
Lint, build frontend dan build Docusaurus berhasil. Tampilan browser belum
diuji ulang pada penambahan fixture ini.

## 25 Desember 2026 - Tabel arsip selalu tampil

Arsip Tersimpan langsung membuka tabel beserta filter dan toolbar meskipun
belum ada data. Indeks kartu tahun diganti pemakaian view daftar bersama dalam
archiveMode; filter tahun tersedia pada indeks dan route khusus tahun tetap
didukung. ZIP/cetak tetap aktif dengan validasi bila kelas/data belum sesuai.
Dokumentasi diperbarui.
Lint frontend, build frontend dan build Docusaurus berhasil. Tampilan browser
belum diuji ulang untuk perubahan indeks arsip ini.

## 25 Desember 2026 - Arsip Tersimpan Berkas Siswa

Ditambahkan indeks kartu tahun dan tabel per tahun mengikuti source SI-MATSAMA
WSL. Record berasal dari tindakan arsip kelas 9 pada store yang sama, tanpa
fixture arsip palsu. Snapshot identitas/kelas disimpan saat arsip, dengan file
tetap terhubung. Komponen daftar aktif dipakai ulang dalam mode baca: lihat,
download, ZIP dan cetak; mutasi dibatasi pada controller dan UI. Sidebar,
pencarian dan dokumentasi diperbarui. Data masih memori, belum arsip permanen.
Lint frontend dan pemeriksaan model snapshot berhasil. Model memastikan arsip
tidak tampil di daftar aktif dan identitas/kelas historis tidak mengikuti
perubahan siswa aktif. Uji browser alur arsip belum dijalankan pada pekerjaan ini.
Build frontend dan build Docusaurus berhasil.

## 24 Desember 2026 - Batas ukuran PDF menjadi 1 MB

PDF Raport Semester dibatasi maksimal 1 MB per file, untuk upload batch maupun
PDF pengganti Edit Terpilih. Konstanta model dipakai bersama oleh validasi,
pesan dan informasi dialog. Jumlah file tetap maksimal 50 per batch.
Panduan dan persyaratan backend diperbarui.

## 24 Desember 2026 - Batas 50 PDF per batch

Upload PDF Batch Raport Semester menerima maksimal 50 file per batch.
Pemeriksaan jumlah dipusatkan pada model dan dipakai saat memilih serta
menyimpan antrean. Lebih dari 50 menampilkan modal validasi berisi jumlah pilihan;
file tidak dipotong atau dimasukkan sebagian. Batas ditampilkan pada dialog dan
dicatat sebagai persyaratan backend. Batas ukuran tetap 10 MB per PDF.

## 24 Desember 2026 - Border isian PDF edit raport

Pembungkus isian PDF diberi border penuh dan latar putih dengan radius input
bersama, mencakup tombol pilih, nama file dan hapus. Border tombol di dalam
dihilangkan agar tidak terlihat bertumpuk. Perubahan hanya tampilan.

## 24 Desember 2026 - Merapikan modal dan tab semester

Dropdown semester Edit Terpilih diganti tab Ganjil/Genap dan kolom Semester.
Lebar kolom disusun tetap, header sticky, pemilih PDF diringkas dengan nama file
ellipsis dan tombol hapus file. Pilihan file disimpan per siswa/semester, tetap
ada saat tab berganti dan diajukan dari kedua tab pada Simpan. Filter semester
halaman tidak berubah saat tab modal diganti. Panduan dan teknis diperbarui.
Uji browser berhasil untuk pergantian tab, file berbeda pada Ganjil/Genap,
pilihan tetap tersimpan saat kembali ke tab, pengajuan kedua semester, serta
lebar modal ponsel tanpa page error. Lint dan build Docusaurus berhasil.

## 24 Desember 2026 - Modal Edit Raport Terpilih

Edit Terpilih memakai pola Data Guru: modal lebar, jumlah pilihan, tabel satu
siswa per baris, PDF pengganti opsional dan footer Batal/Simpan. Identitas
ditampilkan sebagai teks tetap. Controller menyimpan file per ID dan mengajukan
file terisi ke antrean OCR sebagai kandidat siswa; belum menandai identitas
terverifikasi atau mengganti arsip final. Panduan dan catatan teknis diperbarui.

## 23 Desember 2026 - Label urutan nama A–Z dan Z–A

Label pengurutan nama dikembalikan menjadi Nama A–Z dan Nama Z–A.
NIS, Kelas dan Tahun tetap memakai panah ↑/↓. Logika pengurutan tetap sama.
Panduan diperbarui; perubahan hanya teks label.

## 23 Desember 2026 - Label urutan memakai panah

Label filter urutan Raport Semester disingkat menjadi Nama ↑/↓, NIS ↑/↓,
Kelas ↑/↓ dan Tahun ↑/↓ sesuai permintaan pengguna. Nilai opsi dan logika
pengurutan tetap. Panduan diperbarui. Perubahan hanya teks label.

## 23 Desember 2026 - Pengurutan dua arah Raport Semester

Urutan kini mencakup Nama A–Z/Z–A, NIS kecil–besar/besar–kecil, Kelas naik/turun
dan Tahun terlama/terbaru. Opsi dipusatkan pada model. Kelas memakai nama master
dan tingkat numerik, bukan ID kelas; NIS memakai pembanding numerik dengan teks
asli tetap utuh. Nilai kosong di akhir dan hasil seri memakai pembanding stabil.
Perubahan sort mengembalikan pagination ke awal. Panduan dan catatan teknis diperbarui.
Pemeriksaan model berhasil untuk delapan pilihan arah, NIS numerik dengan nol
awal tetap utuh, kelas Romawi berdasarkan nama master (bukan ID), dan urutan
tahun. Lint frontend dan build Docusaurus berhasil; UI sort belum diuji ulang
di browser pada perubahan ini.

## 23 Desember 2026 - Filter tingkat dan bagian Raport Semester

Filter kelas tunggal diganti Tingkat dan Bagian mengikuti menu Berkas Siswa.
Bagian mengikuti Master Kelas dan aktif setelah tingkat dipilih. Perubahan
tingkat mengosongkan bagian; tanpa bagian tabel mencakup seluruh tingkat.
Pagination kembali ke halaman pertama saat filter berubah. Parsing kelas
digunakan bersama melalui utils/assignments. Dokumentasi diperbarui.
Uji browser berhasil untuk tingkat, bagian, reset bagian saat berganti tingkat,
kondisi nonaktif awal, serta panel filter ponsel tanpa pelebaran halaman.
Lint frontend dan build Docusaurus berhasil.

## 23 Desember 2026 - Perbaikan breadcrumb Raport Semester

Label kelompok Arsip Raport tidak memiliki href, tetapi sebelumnya dirender
sebagai Next Link karena bukan item terakhir. Breadcrumb bersama kini menampilkan
setiap item tanpa href sebagai teks; tautan yang punya tujuan tetap memakai Link.
aria-current hanya diberikan kepada item terakhir. Perbaikan berlaku juga untuk
halaman lain yang memakai label kelompok tanpa tujuan navigasi.
Browser memastikan Raport Semester dan tabelnya terbuka tanpa page error,
Arsip Raport menjadi teks, Beranda tetap berupa tautan, dan aria-current hanya
pada halaman terakhir. Lint frontend serta build Docusaurus berhasil.

## 23 Desember 2026 - Pratinjau Arsip Raport Semester dan batch PDF

Ditambahkan rute Raport Semester dengan satu baris per siswa/tahun dan kolom
Ganjil/Genap, checkbox, menu aksi, filter kelas,
tahun ajaran, semester, pencarian, pagination, toolbar Edit/Excel/Batch/ZIP/Hapus, dan
antrean pratinjau. Upload menerima banyak PDF dan memeriksa tipe/ukuran di
browser dengan batas 10 MB per file. File tetap berstatus Menunggu OCR backend;
tabel tidak menganggapnya sudah cocok dengan siswa. State file hanya ada di
provider frontend dan hilang saat reload.
Susunan tabel/tindakan dibaca dari halaman induk raport SI-MATSAMA WSL.
Ekspor Excel metadata berjalan lokal. Lihat/Download/ZIP/Hapus memvalidasi
ketersediaan arsip; edit/upload masih pengajuan PDF ke antrean. Versi arsip,
Trash, restore, dan penyimpanan final sumber belum diaktifkan. Antrean dapat
membuka PDF asli dan menghapus file. Tidak ada hasil OCR simulasi yang dianggap
sebagai identitas terverifikasi.

OCR, pencocokan NIS/NISN/nama, konfirmasi manual kasus ambigu, API, penyimpanan
server, dan database belum dibuat. Tahapan backend dijelaskan di
[catatan teknis student-reports](../frontend/19-modul-student-reports.md), dan
alur pratinjau di [panduan menu](../panduan-menu/19-arsip-raport-semester.md).
Lint frontend, build frontend pada `.next-verify`, dan build Docusaurus berhasil;
uji browser belum dilakukan.

## 23 Desember 2026 - Menghapus impor Excel Berkas Siswa

Atas permintaan pengguna, toolbar desktop dan kebab ponsel Berkas Siswa tidak
lagi menyediakan Impor Excel. Modal, handler, state, model workbook dan parser
xlsx khusus fitur tersebut dihapus. Sumber identitas tetap Master Data Siswa;
Tambah Siswa memakai pemilihan master. Impor menu Data Siswa/guru/penugasan
tetap memakai ExcelJS. Record sementara yang sudah ada tidak dihapus; pembacaan
snapshot lama tetap kompatibel sampai reload. Panduan, README dan catatan teknis
diperbarui untuk mencerminkan alur saat ini.
Pemeriksaan browser memastikan impor hilang pada desktop/kebab ponsel, tombol
lain tetap ada, pemilihan siswa master dan checkbox berjalan, serta impor Data
Siswa tetap tersedia. Tidak ditemukan pelebaran halaman ponsel atau page error.
Lint, build frontend dan build Docusaurus berhasil.

## 23 Desember 2026 - Checkbox Berkas Siswa

Atas permintaan pengguna, tabel Berkas Siswa mendapat checkbox per baris dan
pilih semua pada halaman terlihat, termasuk indikator sebagian dan warna baris
terpilih dari tema bersama. Pilihan bertahan antarfilter/halaman, dibersihkan
ketika record tidak lagi aktif, dan hilang saat halaman dimuat ulang. Hook
useRowSelection digunakan bersama Data Siswa agar handler tidak disalin.
Toolbar kelas dan cetak tetap memakai cakupan sebelumnya; belum ada aksi baru
yang bekerja berdasarkan pilihan checkbox. Panduan dan catatan teknis diperbarui.
Browser memeriksa pilihan satu/semua/sebagian, pagination, pencarian, pembersihan
record yang dihapus, lebar ponsel dan regresi pilihan Data Siswa. Lint, build
frontend dan build Docusaurus berhasil.

## 23 Desember 2026 - Pembaruan tombol tambah dan impor Berkas Siswa

Sumber WSL diperiksa ulang setelah pembaruan pengguna. Pengalihan lama ke
Data Siswa diganti sesuai callback terbaru: Tambah Siswa membuka modal dengan
pemilihan siswa master, kelas/tahun, identitas otomatis, keterangan dan file;
tombol toolbar menjadi Impor Excel yang memerlukan filter tingkat. Tidak ada
tombol Pilih dari Master Data Siswa yang sekadar pindah halaman lagi.

Pemilihan master memakai studentId dan tidak membuat biodata/akun duplikat.
Fixture awal tetap ada; siswa master baru baru menjadi record berkas setelah
ditambahkan. Roster pratinjau hanya tersedia untuk tahun aktif. Impor xlsx/xls
memakai lima kolom dan alias sumber, memeriksa seluruh katalog sebelum mutasi,
melaporkan duplikasi/kegagalan per baris, dan menyimpan record berkas lama yang
tidak otomatis ditautkan ke master atau dibuatkan akun. Kenaikan kelas menangani
record bertaut master dan record Excel. xlsx 0.18.5 ditambahkan sesuai versi
sumber, dimuat saat impor. Panduan dan hash acuan diperbarui.

Browser menguji validasi tingkat, modal tambah, pemilihan identitas, pembaruan
tanpa duplikasi, xlsx dan xls nyata, kegagalan tingkat yang tidak memasukkan
baris valid lebih awal, serta hasil impor sebagian saat duplikat. Modal tambah
dan halaman diperiksa pada 320/390/768/1024px tanpa pelebaran atau page error.
Model memeriksa alias judul, NIS bertipe teks, baris kosong/ganda, kelas/tahun,
hubungan master eksplisit dan rencana kenaikan record impor. Browser memastikan
record impor dapat diunggahi file lalu naik kelas dengan file tetap tersedia.
Lint frontend, build frontend dan build Docusaurus berhasil.
Bukti [modal tambah](/evidence/student-files-add.png).
Penyimpanan tetap memori frontend; kontrak preview/confirm/readback server,
roster historis dan backend belum diaktifkan.

## 23 Desember 2026 - Arsip Berkas Siswa mengikuti halaman aktif SI-MATSAMA

Halaman `/berkas_siswa` dan rute tingkat memakai modul student-files dengan
model/controller/view. Acuan adalah sumber WSL aktif: tabel dua header, filter,
pencarian di navbar, konteks kelas/wali/tahun, empat mode ijazah, KK dan sebelas
keterangan. Tambah/pilih membuka Data Siswa, mengikuti pengalihan sumber.
Tidak menambahkan checkbox, Edit Terpilih atau impor/ekspor Excel.
Pemetaan sumber beserta hash dicatat pada
[catatan teknis](../frontend/18-modul-student-files.md).

File yang dipilih disimpan sebagai objek File di root; lihat membuka tab Blob,
unduhan menggabungkan PDF/gambar ijazah dan mempertahankan KK, ZIP berisi folder
per siswa. Cetak memakai halaman tabel yang terlihat. Admin/Superuser dapat
arsip kelas 9, naik seluruh tingkat 8/7 dengan pemeriksaan urutan dan master
tujuan, serta hapus lunak per record/kelas. Hapus kelas mengikuti sumber dan
tidak dibatasi filter tahun. Identitas Data Siswa tidak ikut dihapus.
Identitas form unggah ditampilkan sebagai StaticField karena kanonis pada Data
Siswa. Warna/radius, toolbar header, pagination footer dan feedback tetap
mengikuti komponen bersama remake. pdf-lib 1.17.1 dan jszip 3.10.1 ditambahkan;
Next.js 14.2.35 dan React 18.3.1 tetap.

Pemeriksaan browser membuktikan pencarian kontekstual, 4 mode/11 opsi, validasi
pasangan, unggah/status, lihat Blob, overwrite Batal/Timpa, byte PDF/KK dan ZIP,
isi cetak, blokir kenaikan sebelum arsip, arsip kedua bagian kelas 9 dan kenaikan
seluruh tingkat 8/7. Lima peran dicoba: Hapus hanya Admin/Superuser. File bertahan
pada navigasi/logout/login internal dan hilang setelah reload. Hapus Batal dan
Konfirmasi tidak menghapus identitas pada Data Siswa. Tutorial file kebesaran
diuji sampai slide, zoom dan urutan Escape pada dialog berlapis. Model menguji
tahun terdaftar dan rencana kenaikan; helper unduh bersama mempertahankan nama
Excel. Ikon Download yang fallback-nya tidak tersedia memakai font lokal.

Lebar 320/390/768/1024/1440px diperiksa tanpa pelebaran halaman/filter; modal
unggah pada 320/390/768px juga diperiksa. Guru, Wali Kelas, Master Jabatan dan
Riwayat Penugasan diperiksa ulang pada ponsel/tablet/desktop setelah perubahan
DataToolbar. Tidak ada page error pada skenario unggah dan responsif yang diuji.
Lint frontend, build frontend dan build Docusaurus berhasil.
Bukti: [desktop](/evidence/student-files-desktop.png),
[ponsel](/evidence/student-files-mobile.png),
[modal unggah](/evidence/student-files-upload-390.png).

Seluruh perubahan data/file masih memori frontend, bukan arsip sebenarnya.
Belum ada Go/MySQL/cloud, antrean/poll/retry, pemulihan atau halaman arsip,
sampah, riwayat dan monitor. Izin fitur masih simulasi; belum ada pembatasan
record berdasarkan siswa masuk. UI sumber dibandingkan melalui kode/CSS,
bukan uji piksel browser sumber; cetak fisik dan seluruh variasi dokumen belum
diuji. [Panduan menu](../panduan-menu/18-arsip-berkas-siswa.md).

## 22 Desember 2026 - Master Data Siswa mengatur kewajiban isian

Pengaturan memuat Master Data Siswa untuk 68 isian biodata dan Foto Siswa.
Sakelar Wajib/Opsional dikelompokkan sesuai bagian form, dengan pencarian,
filter bagian, Batal, bawaan dan Simpan. Root menyimpan satu kebijakan yang
dipakai label/aria-required, validasi tambah/edit/impor dan template Excel.
Kondisi kelas aktif serta tanggal/alasan keluar ditulis eksplisit. Format
tetap diperiksa untuk nilai opsional yang terisi. Nama/NIS opsional memakai
pengenal tampilan/akun yang sesuai tanpa memalsukan biodata kosong.
Perubahan aturan tidak menghapus data lama. Semua tetap memori frontend,
direset saat reload. Portal siswa belum dapat mengedit biodata.

Model menguji 69 aturan, wajib/opsional, format isian opsional, semua opsional,
kondisi status, foto wajib dan snapshot template. Browser menguji pengaturan
Golongan Darah terhadap edit dan impor, template lama tidak menimpa aturan
terkini, Batal/bawaan/Simpan, identitas opsional dengan akun tetap valid, serta
persistensi antarlogout dan reset saat reload. Guru/Wali/Siswa tidak mendapat
menu dan ditolak pada route langsung. Lebar 320/390/768/1024/1440px diperiksa
tanpa pelebaran halaman/page error. Lint frontend, build frontend dan build
Docusaurus berhasil. [Bukti ponsel](/evidence/master-data-siswa-mobile.png).

## 22 Desember 2026 - Akun siswa dan penghapusan Edit Terpilih

Edit Terpilih Data Siswa dihapus beserta editor/handler massalnya. Checkbox
tetap untuk ekspor dan hapus. Tambah/impor membuat akun siswa otomatis;
tabel menampilkan username, password dummy dengan mata/reset dan status akun.
Reset/status meminta konfirmasi; nonaktif menolak login dan mengosongkan
kredensial di tabel. Hapus siswa juga menghapus akun terkait.

StudentRecordsProvider menjadi satu sumber biodata/foto/akun pada root,
bertahan saat logout/login internal. Auth menurunkan akun siswa dari sumber ini,
bukan fixture terpisah. Profil Saya siswa dapat mengubah username/password
dengan pemeriksaan sandi saat ini dan keunikan username. Biodata yang terlihat
hanya siswa masuk dan masih berupa teks. Komponen mata/reset tabel serta field
password digunakan bersama dengan guru/profil lama. Rencana diperbarui untuk
membedakan akun yang berjalan dari pengisian mandiri/koordinasi yang belum dibuat.
Semua masih pratinjau frontend, direset saat reload; backend belum dibuat.

Browser menguji akun otomatis manual/impor, pergantian Admin–Siswa tanpa reload,
penggantian username/sandi sendiri lalu login ulang, username global duplikat,
sandi saat ini salah, reset/login, status/nonaktif, penghapusan dan pembatasan
biodata ke siswa masuk. Username impor mempertahankan nol awal pada NIS.
Toolbar tanpa Edit Terpilih dan Profil Saya siswa diperiksa pada
320/390/768/1024/1440px tanpa pelebaran/page error. Komponen sandi Data Guru
serta mata form Profil Admin diuji kembali. Model menguji akhiran username
untuk tabrakan dan validasi akun. Lint, build frontend dan build Docusaurus
berhasil. Bukti [Profil Saya siswa pada ponsel](/evidence/akun-siswa-mobile.png).

## 22 Desember 2026 - Rencana biodata mandiri dan koordinasi Buku Induk

Rencana pengguna dicatat pada satu halaman pengembangan: sebagian besar biodata
diisi siswa/orang tua melalui akun tiap siswa, kelengkapan dikoordinasikan Wali
Kelas, dan Wali Kelas dikoordinasikan Admin. Admin/operator berfokus mengisi
Buku Induk. Admin, Guru dan Siswa tetap mengelola akun masing-masing, termasuk
username, password dan data diri. Halaman membedakan rencana, kondisi pratinjau
sekarang serta rincian alur yang belum ditentukan. README, panduan Data Siswa
dan catatan modul ditautkan ke acuan yang sama. Perubahan hanya dokumentasi;
tidak mengimplementasikan akun atau alur baru.

## 22 Desember 2026 - Koreksi isian dan foto biodata siswa

Nama Panggilan dihapus dari skema, form, detail dan kolom Excel. Foto dibatasi
menjadi satu Foto Siswa; foto ayah/ibu/wali dihapus. Posisi foto berulang pada
DOCX adalah alternatif penempatan foto siswa untuk meratakan ketebalan jilid,
bukan kebutuhan beberapa foto. Kartu foto tunggal dipusatkan pada modal.
Normalisasi hanya menyimpan key skema aktif untuk membuang field lama.
Pengaturan posisi foto pada hasil cetak belum dibuat.

## 22 Desember 2026 - Data Siswa untuk biodata Buku Induk

Menu Data Siswa `/master_siswa` kini membuka modul students. Form/detail memakai
skema bersama berdasarkan bagian biodata DOCX acuan dengan tambahan administrasi.
Tabel ringkas, pencarian/filter/pagination, tambah/edit, edit beberapa siswa,
hapus dengan konfirmasi, foto lokal dan impor/ekspor XLSX tersedia pada pratinjau.
Fixture berisi 12 identitas fiktif; data pribadi dari DOCX tidak disalin.
Simpan manual/bulk/impor memeriksa seluruh batch sebelum mutasi. ClearableInput
mendukung textarea tanpa menyalin komponen silang. Backend/cetak Buku Induk dan
integrasi jumlah siswa Wali Kelas belum dibuat.

Pemeriksaan model mencakup 69 kolom, 12 fixture, keunikan/format identitas,
tanggal/status, roundtrip Excel dengan nol awal dan penolakan rumus. Browser
menguji tambah/validasi, detail ke edit, silang textarea, hapus, validasi tanpa
pilihan, bulk gagal tanpa mutasi parsial lalu bulk berhasil, impor gagal seluruh
batch lalu berhasil, ekspor dan foto lokal. Seluruh bagian form diperiksa pada
320/390/768/1024/1440px tanpa pelebaran halaman/page error. Filter kelas/status,
keadaan kosong, pagination dan penolakan akses guru/wali/siswa juga diperiksa.
Screenshot: [desktop](/evidence/data-siswa-desktop.png) dan
[form ponsel](/evidence/data-siswa-mobile-form.png). Ini tidak membuktikan backend
atau kesamaan cetak DOCX; keduanya belum diimplementasikan.
Lint frontend, build produksi frontend dan build Docusaurus berhasil. Jumlah
baris atas/bawah juga diuji sinkron dua arah dan foto selain format yang didukung
ditolak melalui modal validasi.

## 22 Desember 2026 - Superuser mengatur hak akses Admin

Gembok Admin kini bergantung pada peran pengguna yang masuk. Superuser/Superadmin
dapat mengatur izin Admin, sementara hak akses Superuser sendiri selalu penuh
dan terkunci. Admin tidak boleh mengubah izin sendiri atau Admin lain; pengaturan
guru tetap tersedia. Alasan gembok ditampilkan lewat bantuan kontekstual.
Model access memisahkan peran, izin bawaan dan kemampuan edit, lalu memakai
aturan yang sama pada UI serta pemeriksaan simpan provider. Override masih
pratinjau memori dan belum menjadi otorisasi server.

Verifikasi: 28 kombinasi peran aktor/target dan pemisahan izin bawaan dari gembok
lulus. Browser menguji simpan izin Admin oleh Superuser, konfirmasi, perpindahan
pengguna tanpa perubahan silang, Superuser penuh/terkunci, Admin sendiri/Admin
lain terkunci bagi Admin, serta guru tetap dapat diedit. Pemilih ponsel 390px
tidak melebar dan tidak ada page error. Lint berhasil. Seluruh izin tetap
direset saat reload/logout; pengujian ini tidak mencakup backend.

## 22 Desember 2026 - Akun demo lintas peran dan daftar akun admin

Login memeriksa fixture aktif untuk Superuser, Admin, Wali Kelas, Guru Mapel dan
Siswa. Username utama: superuser/admin/wali/guru/siswa, sandi contoh semuanya
contoh123. Identitas profil/navbar/sidebar mengikuti sesi. Ikon i di login
menampilkan petunjuk akun. Sesi ID saja berada di sessionStorage; registry akun
di memori, tanpa autentikasi server atau database.

Menu Administrasi memuat Daftar Akun Admin hanya untuk superuser/superadmin.
Pencarian navbar, akses route langsung dan controller mutasi memeriksa peran.
Halaman menyediakan pencarian, pagination, tambah/edit, status aktif/nonaktif
dan hapus dengan konfirmasi. Role akun baru selalu Admin. Reload mengembalikan
fixture, sedangkan logout/login internal mempertahankan registry percobaan.
Kredensial Data Guru/editor Profil belum terhubung ke registry login demo.

Browser: login lima peran, menu/route khusus Superuser, reload sesi, sandi salah,
username duplikat, tambah/edit/login admin baru, penonaktifan, hapus, logout dan
redirect tanpa sesi berhasil diuji tanpa page error. Form/tabel diperiksa pada
320, 390, 768, 1024 dan 1440px tanpa pelebaran halaman. Lint, build frontend
dan build dokumentasi berhasil. Backend, otorisasi
server dan portal fungsional lengkap tiap peran belum tersedia.

## 22 Desember 2026 - Pemilih pengguna ringkas di ponsel/tablet

Kartu pencarian pengguna ditempatkan di atas editor Hak Akses pada ponsel/tablet.
Header dan daftar guru penuh disembunyikan di mode ringkas. Hasil hanya muncul
ketika pengguna mengetik pencarian, lalu disembunyikan setelah memilih pengguna,
Escape atau klik luar. Desktop tetap memakai daftar di kanan. Perlindungan
perpindahan pengguna dengan draft belum tersimpan tetap memakai konfirmasi.

Verifikasi browser pada 320, 390, 768, 820 dan 1024px: pemilih berada di atas,
daftar awal tersembunyi, hasil pencarian/pilihan/kosong/Escape bekerja dan halaman
tidak melebar. Desktop 1440px mempertahankan daftar kanan. Enter serta konfirmasi
Kembali/Buang Perubahan diuji agar draft tidak hilang tanpa persetujuan.
Lint dan build dokumentasi berhasil.

## 22 Desember 2026 - Koordinator menjadi Master Jabatan

Nama menu diselaraskan menjadi Master Jabatan pada sidebar, heading, breadcrumb,
pencarian, Hak Akses, tombol, modal, tabel dan dokumentasi. Aksi tambah menjadi
Tambah Jabatan, label Nama Jabatan/Jabatan digunakan pada form dan tabel.
Detail Guru, penugasan awal, riwayat serta ekspor mengacu pada master yang sama.
Workbook memakai Penugasan Jabatan dan nama berkas TEMPLATE/DAFTAR_JABATAN.
Template guru memakai jenis Jabatan; parser tetap menerima Koordinator dari
berkas lama. Nama jabatan sumber, folder modul dan ID permission/relasi tetap.

Route baru `/guru/master-jabatan` dipakai navigasi; `/guru/koordinator` redirect
ke route tersebut agar tautan lama tetap bekerja. Tidak ada perubahan backend.

Verifikasi browser: redirect lama, menu aktif, pencarian kata lama/baru, heading,
tabel, modal tambah/edit, penugasan jabatan umum, Detail Guru, label Hak Akses,
ekspor Excel dan lebar ponsel berhasil. File guru dengan jenis lama Koordinator
dan jenis baru Jabatan berhasil diimpor bersama dengan relasi jabatan yang sama.
Lembar/file Excel hasil ekspor dibaca kembali untuk memeriksa nama baru.

## 22 Desember 2026 - Salin penugasan melalui aksi per baris

Dropdown Aksi Riwayat Penugasan menambahkan Salin Penugasan setelah Detail.
Aksi membuka pratinjau untuk satu guru/tahun tanpa perlu checkbox dan tidak
menyertakan baris lain yang dicentang. Modal, pemeriksaan konflik/tahun/duplikat
dan penyimpanan memakai alur yang sama dengan penyalinan toolbar.

## 22 Desember 2026 - Layout edit penugasan dipadatkan

Modal edit massal wali dibatasi 560px. Deretan kartu terpisah diganti satu panel
berpemisah tipis, judul kolom Kelas/Wali Kelas dan badge kelas. Dropdown guru
mengisi seluruh sisa lebar. Badge tahun serta jumlah kelas merapikan konteks
di atas daftar. Validasi dan alur simpan tetap sama.

## 22 Desember 2026 - Modal edit penugasan lebih ringkas

Baris Edit Penugasan Terpilih hanya menampilkan kelas dan pilihan guru.
Kolom informasi di kanan (nomor HP pada tampilan sebelumnya) dihapus dan
pilihan guru diperlebar. NIP/NIY juga tidak ditampilkan pada modal massal ini.
Data identitas guru dan detail penugasan tunggal tetap memakai sumber yang sama.

## 22 Desember 2026 - Dropdown toolbar lebih ringkas

Lebar menu kebab toolbar diperkecil dari 196px menjadi 164px agar ruang kosong
di samping label berkurang. Ukuran teks, ikon, jarak baris dan urutan aksi tetap.

## 22 Desember 2026 - Dua filter ponsel berdampingan

Panel dengan maksimal dua kontrol menampilkan jumlah baris di kiri dan filter
berikutnya di kanan, termasuk tahun pada Riwayat Penugasan. Kolom kiri 68px
dan kolom kanan fleksibel. Reset tetap pada baris terpisah; panel dengan banyak
filter mempertahankan susunannya. Aturan berasal dari DataToolbar bersama.

## 22 Desember 2026 - Pencarian tablet mengikuti ruang filter

DataToolbar mengukur lebar filter dan aksi untuk menentukan posisi pencarian.
Jika masih cukup ruang, pencarian sejajar dengan filter; jika filter padat,
pencarian turun ke baris kedua selebar kartu. Pengukuran bersama mengikuti
resize/sidebar serta perubahan filter tanpa konfigurasi khusus tiap menu.
Ponsel tetap menampilkan pencarian di antara ikon filter dan kebab.

Verifikasi browser pada empat menu dan enam lebar 390–1440px: pencarian tablet
sejajar saat cukup, filter padat turun baris, lebar pencarian minimal 180px
di mode tablet/desktop, dan toolbar tidak melampaui container. Lint berhasil.

## 22 Desember 2026 - Proporsi toolbar, popover dan navigasi ponsel

Pencarian ditempatkan satu baris di antara ikon filter dan kebab pada kartu
sampai 600px. Panel filter dibatasi 280px dan menu toolbar 196px agar ringkas
serta tetap di dalam viewport. Logo navbar ponsel diperbesar menjadi 104–140px.
Sidebar khusus ponsel sampai 640px dipersempit dari 280px menjadi 256px;
tablet dan sidebar desktop mempertahankan ukuran sebelumnya.

Verifikasi browser: 28 kombinasi empat menu/lebar 320–1024px memastikan
filter/pencarian/kebab sejajar, kedua popover muat di viewport dan halaman tidak
melebar. Lebar sidebar ponsel/tablet dan logo navbar juga diperiksa. Lint berhasil.

## 22 Desember 2026 - Animasi tutup sidebar ponsel/tablet

Visibility drawer disembunyikan setelah animasi geser 200ms, bukan langsung.
Sidebar ponsel tidak lagi menyusut menjadi mode collapsed desktop saat ditutup,
sehingga logo/teks tetap utuh selama bergeser. Backdrop memudar dengan transisi
yang sama dan tidak menerima interaksi saat tertutup. Reduced motion tetap dihormati.

Verifikasi browser pada 390px dan 768px: lebar sidebar tetap, posisi pertengahan
animasi masih terlihat, backdrop memudar, dan keadaan akhir tersembunyi dengan
interaksi konten kembali normal. Mode reduced motion langsung menutup tanpa
animasi. Lint dan build dokumentasi berhasil.

## 22 Desember 2026 - Opsi filter ponsel/tablet mengikuti font aplikasi

Filter tabel memakai FilterSelect bersama pada layar sampai 1024px. Daftar opsi
memakai Rubik 12px normal dan palet hijau aplikasi, menggantikan popup sistem
yang bisa terlihat lebih besar. PageSizeSelect atas/footer memakai komponen
yang sama. Seleksi, keyboard, Escape, klik luar dan posisi daftar ditangani
bersama; desktop lebih lebar tetap select native. Form biodata tidak diubah.

Pemeriksaan browser: 65 dropdown pada Data Guru, Wali Kelas, Koordinator dan
Riwayat Penugasan di ukuran ponsel/tablet/mendatar. Panah terlihat, opsi tetap
di dalam viewport, Home/End/Enter berfungsi, dan pengguliran opsi tetap lokal.
Pemilihan mouse, Escape bertingkat, ukuran font 12px normal, sinkronisasi jumlah
baris atas/bawah dan kembalinya select native desktop juga diperiksa.

## 22 Desember 2026 - Ukuran ikon pencarian navbar

Ikon kaca pembesar navbar disamakan menjadi 21px dengan ikon notifikasi dan
pengaturan, memakai satu aturan CSS bersama tanpa override ukuran ponsel.

## 22 Desember 2026 - Tipografi dan susunan panel filter

Font kontrol/option filter diseragamkan melalui token --font-size-filter 12px
dengan ketebalan normal. Panel dirapikan dengan tinggi kontrol 38px dan jarak
10px; status Koordinator serta tahun memenuhi satu baris, tanpa menyisakan
kolom kosong atau memotong teks Semua Penugasan. Aturan tampilan tetap bersama.

## 22 Desember 2026 - Pencarian ponsel, panel filter dan tambah di header

Navbar ponsel memakai logo dan ikon kaca pembesar yang membuka modal pencarian
halaman. DataToolbar bersama menampilkan ikon/panel filter pada ruang sangat
sempit, dengan pencarian tabel selebar kartu pada baris kedua. Pilihan filter
langsung diterapkan tanpa duplikasi state; panel dapat ditutup dan menyesuaikan
ruang viewport. Label toolbar dipersingkat terpusat menjadi Impor Excel,
Ekspor Excel, Edit Terpilih dan Hapus Terpilih.

Tambah Guru/Koordinator/Kelas/Tahun Ajaran dipindah ke kanan header memakai
PageAddButton bersama, berupa ikon plus pada ponsel. Tambah master kini melalui
modal dengan controller/validasi yang sama. Aksi per baris master tetap ikon
langsung. Perubahan hanya frontend; data masih sementara di memori.

Pemeriksaan browser mencakup 110 kombinasi halaman/viewport (320–1920px dan
mendatar), navigasi pencarian modal/desktop, pemilihan/penutupan filter,
sinkronisasi jumlah baris, label kebab ringkas, pembuatan master lewat modal dan
validasi duplikat/Batal tanpa perubahan. Tidak ada halaman melebar atau kontrol
navbar/header/filter melewati viewport. Perangkat fisik belum diuji langsung.
Lint/build frontend dan build Docusaurus berhasil.

## 22 Desember 2026 - Filter tanpa geser, toolbar kebab dan drawer ponsel

Menggantikan pendekatan filter bergeser: kontrol dipadatkan dan berubah menjadi
grid pada kartu sempit, tanpa scroll horizontal. Toolbar memakai menu kebab
saat ruang terbatas, dengan urutan dan fungsi aksi yang sama. Sidebar ponsel
berada di atas navbar, memiliki tombol tutup, focus trap, inert dan scroll lock.
Status drawer dipisah dari preferensi sidebar desktop agar resize aman.

Kartu dashboard, profil, master data dan hak akses menyesuaikan lebar konten
melalui container query. Judul dapat membungkus, modal menyesuaikan layar pendek
dan safe area, grafik/banner dashboard diperbaiki pada ponsel. Tabel lebar tetap
bergulir lokal; login desktop dan penugasan/backend tidak diubah.

Verifikasi Chrome headless: 144 kombinasi halaman/viewport pada 12 halaman,
ditambah 260 lebar bertahap pada empat menu data dengan pencarian aktif.
Tidak ada halaman melebar, kontrol filter terpotong atau scroll horizontal
filter. Urutan menu kebab sama dengan toolbar desktop; pencarian bertahan saat
resize. Sebanyak 51 pemeriksaan modal pada ponsel/tablet/mendatar memastikan
panel dan footer berada dalam viewport. Drawer diuji terhadap navbar, focus
trap, inert, scroll lock, tombol tutup/backdrop/Escape/link dan pergantian ukuran.
Lint/build frontend dan build Docusaurus berhasil.
Menu yang belum dibuat tetap placeholder. Perangkat fisik/keyboard layar belum
diuji langsung.

## 22 Desember 2026 - Filter responsif satu baris (digantikan)

Lebar filter dan pencarian menyusut saat layar mengecil, dengan batas lebar
bersama untuk urutan, pilihan singkat, tahun, dan jumlah baris. Pencarian tidak
lagi turun baris. Toolbar aksi tetap terlihat; pada ruang sangat sempit, area
filter dapat digeser horizontal. Aturan terpusat pada master-data.css untuk
Data Guru, Wali Kelas, Koordinator dan Riwayat Penugasan; override pembungkus
baris dari CSS fitur dihapus.

Verifikasi browser pada empat menu dan delapan lebar layar (390–1440px): filter
tetap satu baris, toolbar berada di viewport, dan halaman tidak melebar. Pencarian
serta tahun tetap tersimpan saat resize, termasuk saat sidebar terbuka. Lint
frontend berhasil.

## 21 Desember 2026 - Perataan vertikal Riwayat Penugasan

Isi seluruh sel tabel Riwayat Penugasan diratakan ke tengah secara vertikal.
Aturan vertical-align top pada CSS fitur diganti middle agar teks, checkbox
dan tombol aksi sejajar di dalam baris.

## 21 Desember 2026 - Kolom NIY di Riwayat Penugasan

NIY dipindahkan dari bawah nama guru ke kolom tersendiri setelah Guru.
Data tetap membaca identitas guru yang sama. Lebar kolom disesuaikan dengan
gulir lokal pada ponsel; keadaan kosong mencakup delapan kolom tabel.

## 21 Desember 2026 - Salin penugasan ke tahun aktif

Riwayat Penugasan menyediakan checkbox per guru/tahun, pilihan halaman atau
semua hasil filter, dan toolbar Salin ke Tahun Aktif. Pratinjau memisahkan wali
kelas dan setiap jabatan agar dapat diteruskan sebagian. Tahun sumber harus satu
dan lebih lama dari tahun aktif. Pemeriksaan menolak duplikat, guru nonaktif,
sumber berubah, kelas/jabatan hilang dan konflik wali tanpa menimpa data tujuan.
Semua pilihan divalidasi sebelum perubahan lintas provider diterapkan. Riwayat
sumber tetap utuh, hasil langsung muncul pada menu penugasan dan Detail Guru.
Data masih memori frontend; belum ada backend atau penguncian tahun.

Verifikasi: lint/build frontend dan build Docusaurus berhasil. Planner diuji untuk
salin sebagian/semua, multi-jabatan/multi-guru, guru nonaktif, tahun tidak valid,
kelas terisi, guru sudah wali, duplikat, sumber/kelas/jabatan hilang dan input
yang tidak termutasi. Uji browser mencakup Batal, tanpa pilihan, campuran tahun,
tahun aktif, pilihan tiap penugasan, konflik tanpa penyimpanan, pengulangan,
semua hasil lintas halaman, hasil terhubung di Wali Kelas/Koordinator, aktivasi
2027/2028 lalu salin dari 2026/2027, sumber tetap utuh dan modal ponsel.

## 21 Desember 2026 - Ringkasan jabatan, detail dan ekspor riwayat

Tabel Riwayat Penugasan memakai lebar kolom tetap. Jabatan ditampilkan satu
baris dengan ellipsis dan badge jumlah tambahan; daftar lengkap tersedia melalui
klik ringkasan atau dropdown Aksi → Detail. Toolbar Ekspor mengunduh semua hasil
filter ke Excel dengan nama jabatan lengkap. Data kosong menampilkan validasi.
Katalog hak akses menambahkan tindakan Ekspor; izin masih prototipe. Perubahan
penugasan tetap melalui Wali Kelas/Koordinator.

Verifikasi: lint/build frontend dan build Docusaurus berhasil. Uji browser
memastikan tinggi baris tetap ringkas, nama jabatan sangat panjang tidak
melebarkan tabel, dua pemicu detail berfungsi, dan modal muat pada ponsel.
File Excel hasil unduhan dibaca kembali: ekspor tanpa filter mencakup 16 baris
data meskipun halaman hanya menampilkan 10; filter satu guru/tahun menghasilkan
satu baris dengan jabatan lengkap. Hasil kosong membuka modal validasi.

## 21 Desember 2026 - Contoh riwayat penugasan lintas tahun

Ditambahkan fixture bersama berisi 16 pasangan guru/tahun pada 2024/2025 dan
2025/2026: 12 relasi wali dan 9 relasi koordinator. Mencakup perpindahan kelas,
beberapa jabatan untuk satu guru, beberapa guru untuk satu jabatan, dan guru
yang hanya menjadi koordinator. Riwayat memakai relasi yang sama dengan menu
penugasan; tahun aktif awal tetap kosong. Data hanya memori frontend.

Pemeriksaan: lint dan build frontend serta build Docusaurus berhasil. Uji browser
memastikan 16 baris, delapan per tahun, pencarian/reset, tahun aktif kosong,
lebar halaman ponsel normal, serta perubahan wali tahun lama langsung terbaca
di riwayat tanpa menghapus jabatan koordinator guru tersebut.

## 21 Desember 2026 - Kolom akun guru nonaktif dikosongkan

Tabel Data Guru mengosongkan sel Username dan Password saat akun nonaktif,
termasuk tombol mata/reset. Kredensial contoh tetap tersimpan dan ditampilkan
kembali setelah akun diaktifkan. Perubahan hanya pada tampilan tabel Data Guru.

## 21 Desember 2026 - Aksi master kembali berupa tombol langsung

Master Kelas memakai ikon Edit/Hapus dan Master Tahun Ajaran memakai
Aktifkan/Edit/Hapus langsung pada kolom Aksi, melalui MasterRowActions bersama.
Ini pengecualian aturan dropdown atas permintaan pengguna; menu lain tetap
dropdown. Tooltip dan kondisi disabled/perlindungan tahun aktif dipertahankan.

## 21 Desember 2026 - Warna header dan pilihan tabel dipisahkan

Header dibuat hijau lebih tegas; baris terpilih lebih terang dan memiliki garis
pemisah inset agar memilih banyak baris tidak menyatu dengan header. Seluruh
palet header/zebra/hover/seleksi dipusatkan pada --table-* di design-tokens.css
dan table-theme.css bersama. Palet khusus modul/master/akun/modal dibersihkan.
Ukuran baris, kolom, fungsi checkbox dan warna status/error dipertahankan.
Perubahan token yang sama berlaku pada seluruh tabel halaman dan modal.

Chrome memeriksa header delapan halaman dan membuktikan perubahan token root
langsung diikuti seluruh headernya. Token pilihan diperiksa pada Data Guru,
Wali Kelas dan Koordinator; header modal Edit Terpilih mengikuti token yang sama.
Header dan pilihan berbeda, pemisah terlihat tanpa mengubah tinggi baris,
serta tabel ponsel tetap digulir lokal. Tidak ada pageerror.
Bukti: [desktop](/evidence/teachers/table-selected-theme-desktop.png) dan
[ponsel](/evidence/teachers/table-selected-theme-mobile.png).

## 21 Desember 2026 - Fokus form seragam di seluruh aplikasi

Fokus input, select dan textarea dipusatkan di design-tokens.css: border hijau
tipis dan halo 3px lembut mengikuti contoh pencarian Data Guru. Pencarian,
login dan unggah memakai ui-focus-shell untuk satu permukaan fokus tanpa kotak
kedua di dalam. Aturan fokus field lama pada modul/modal dibersihkan, sedangkan
indikator tombol, status invalid dan kontrol disabled tetap sesuai fungsinya.
Token serta aturan pengembangan berikutnya dicatat pada AGENTS.md dan panduan
token desain. Warna latar, ukuran dan radius kontrol tetap mengikuti tema.

Chrome memeriksa 65 kontrol terlihat pada Data Guru, Wali Kelas, Koordinator,
Riwayat Penugasan, Profil, Keamanan/Aktivitas Akun, Master Kelas/Tahun, Hak Akses,
login dan form Tambah Guru. Border/halo terhitung sama tanpa garis kedua pada
wrapper. Fokus invalid tetap merah, unggah mendapat halo pada pembungkus,
efek hilang setelah blur, dan modal/pencarian ponsel tidak overflow.
Tidak ada pageerror. Bukti: [form modal](/evidence/teachers/unified-focus-modal.png),
[pencarian](/evidence/teachers/unified-focus-search.png) dan
[ponsel](/evidence/teachers/unified-focus-mobile.png).

## 21 Desember 2026 - Badge tahun aktif pada Detail Guru

Tahun aktif di samping judul Penugasan diberi badge hijau lembut dengan teks
hijau tua, radius token menu dan padding ringkas. Ikon informasi tetap di dekatnya.

## 21 Desember 2026 - Kalimat informasi penugasan diperjelas

InfoHint Detail Guru kini menjelaskan pengaturan jabatan dan koordinator
melalui menu Koordinator, serta informasi yang mengikuti tahun ajaran aktif.
Perubahan hanya redaksi, tanpa mengubah perilaku penugasan.

## 21 Desember 2026 - Judul penugasan dan jarak panah dropdown

Tahun aktif dirapatkan ke judul Penugasan Tahun Aktif. InfoHint menjelaskan
pengaturan wali melalui Wali Kelas dan jabatan melalui Koordinator, tanpa link
atau pilihan tahun di modal. Semua select tunggal memakai indikator panah SVG
bersama dengan inset kanan 12px dan ruang teks 34px melalui design-tokens.css.
Aturan mencakup filter, jumlah baris, form halaman dan modal; select multiple/
listbox dikecualikan, mode forced-colors tetap memakai indikator native.

Chrome memeriksa style panah/ruang teks pada Data Guru, Wali Kelas, Koordinator,
Riwayat Penugasan, Profil, Aktivitas Akun, Master Kelas/Tahun dan Hak Akses,
termasuk select dalam modal. Kesembilan halaman tetap dalam lebar layar 390px.
Tahun berdampingan dengan judul pada desktop/ponsel dan InfoHint menjelaskan
kedua menu pengaturan. Pilihan select tetap bekerja; tidak ada pageerror.
Bukti: [judul dan tahun](/evidence/teachers/detail-assignment-heading-inline.png).

## 21 Desember 2026 - Detail Guru ringkas dan Riwayat Penugasan terpisah

Tombol Kelola Wali Kelas/Koordinator dan pilihan tahun di Detail Guru dihapus.
Detail kini menampilkan penugasan tahun aktif dengan label tahun berupa teks.
Menu Riwayat Penugasan ditambahkan di kelompok Data Guru, navbar search dan
katalog akses Lihat. Tabel hanya baca mengelompokkan guru/tahun, dengan filter
tahun, pencarian, dan jumlah baris atas/bawah tersinkron. Tidak ada log edit
atau snapshot identitas; data mengikuti penugasan per tahun yang masih tersedia.

Panduan: [Riwayat Penugasan](../panduan-menu/13-riwayat-penugasan.md).

Chrome memeriksa Detail Guru tanpa link/pilihan tahun dan hanya tahun aktif,
halaman riwayat kosong/terisi, pengelompokan guru/tahun, filter tahun/pencarian,
sinkronisasi jumlah baris, navigasi sidebar/navbar serta lebar ponsel normal.
Tidak ada pageerror. Bukti: [detail](/evidence/teachers/detail-active-assignments.png),
[riwayat desktop](/evidence/teachers/assignment-history-desktop.png) dan
[riwayat ponsel](/evidence/teachers/assignment-history-mobile.png).

## 21 Desember 2026 - Susunan modal Wali Kelas mengikuti referensi

Kelas/tahun dipindahkan ke subjudul header. Isi dimulai dari Pilih Wali Kelas,
lalu kartu guru terpilih dengan avatar/nama dan identitas dua kolom di bawah
pemisah. FormDialog mendapat subtitle opsional; modal lain tanpa subtitle tetap
memakai header semula. Warna terang/hijau, radius token dan gaya kontrol aplikasi
dipertahankan. Tidak ada perubahan aturan atau penyimpanan penugasan.

Chrome memeriksa subjudul, avatar/nama/identitas mengikuti pilihan guru,
identitas dua kolom pada ponsel tanpa overflow, dan simpan tetap kelas asal.
Tidak ada pageerror. Bukti: [desktop](/evidence/wali-edit-reference-layout-desktop.png)
dan [ponsel](/evidence/wali-edit-reference-layout-mobile.png).

## 21 Desember 2026 - Edit Guru tanpa Email

Email juga dihapus dari form Edit Guru dan kolom Edit Guru Terpilih melalui
konfigurasi field bersama. Tambah/Edit kembali memakai daftar field yang sama.
Nilai email lama tetap dipertahankan saat simpan; impor/ekspor dan detail tidak
diubah.

## 21 Desember 2026 - Tambah Guru tanpa Email

Isian Email dihapus khusus dari modal Tambah Guru melalui konfigurasi
TEACHER_CREATE_FIELDS. Edit tunggal/massal, detail serta format impor/ekspor
tetap memakai field yang sudah ada. Penugasan awal tidak berubah.

## 21 Desember 2026 - Ikon informasi Penugasan Awal dirapatkan

Ikon i diposisikan sejajar judul Penugasan Awal di kanan, tanpa mengambil baris
tersendiri. Area klik informasi terpisah dari summary agar tidak menutup/membuka
bagian penugasan. CSS summary dibatasi ke disclosure utama sehingga tidak
mengubah ukuran tombol InfoHint.

## 21 Desember 2026 - Kolom akun Wali Kelas mengikuti Data Guru

TeacherAccountCells menyatukan tampilan Username/Password di Data Guru dan
Wali Kelas. Keduanya memakai akun guru yang sama melalui teacherId. Guru aktif
menampilkan username yang sama, akun nonaktif mengosongkan kedua sel/kontrol
sandi, dan kelas tanpa wali memakai —. Akun wali terpisah tidak dibuat.

## 21 Desember 2026 - Penugasan awal saat Tambah/Impor Guru

Tambah Guru memiliki bagian Penugasan Awal opsional: tahun, kelas wali dan
beberapa jabatan/koordinator. Impor memakai Data Guru dan Penugasan Awal yang
dihubungkan Kode Guru, dengan lembar Referensi/Petunjuk. File biodata lama
tetap diterima. Seluruh biodata/penugasan diperiksa sebelum commit bersama;
kelas terisi tidak ditimpa dan validasi gagal tidak menyimpan sebagian.

Detail Guru menampilkan hubungan wali/koordinator per tahun serta tautan kelola.
Edit Guru tetap biodata; penugasan selanjutnya melalui menu masing-masing.
Komponen multiselect dipakai bersama form awal dan bulk Koordinator. Aturan,
struktur dan batas prototipe: [Penugasan awal guru](../frontend/13-penugasan-awal-guru.md).

Chrome memeriksa tambah manual dengan/tanpa penugasan, Batal tanpa mutasi/ID,
jabatan custom dari katalog, detail per tahun dan tautan Kelola. Template baru,
impor lama tanpa kode, impor beberapa guru/tahun, satu koordinator beberapa guru,
bentrok kelas tanpa partial save, koordinator berulang dan kode tidak dikenal
telah diperiksa. Perubahan wali/rename jabatan dari menu masing-masing langsung
tercermin di detail. Bulk Koordinator tetap menyimpan dan menolak pilihan guru
ganda. Form ponsel tidak melebar keluar layar. Lint dan build frontend serta
build Docusaurus berhasil.

Bukti: [Tambah desktop](/evidence/teachers/initial-assignments-create-desktop.png),
[Tambah ponsel](/evidence/teachers/initial-assignments-create-mobile.png) dan
[Detail per tahun](/evidence/teachers/initial-assignments-detail.png).

## 21 Desember 2026 - Modal Edit Wali Kelas dipadatkan

Lebar modal menjadi 520px. Kelas/tahun dikelompokkan pada panel informasi
hijau lembut di atas pilihan wali. NIP/NIY dan nomor HP hanya muncul sesudah
guru dipilih, dengan pemisah tipis. Tidak ada lagi ruang identitas kosong
sebelum memilih guru; informasi tetap berupa teks, bukan input disabled.

## 21 Desember 2026 - Informasi tetap form edit menjadi teks

Kelas, tahun, NIP/NIY dan nomor HP pada Edit Wali Kelas serta tahun pada form
Koordinator kini tampil sebagai label/nilai teks melalui StaticField bersama.
Kotak input disabled untuk informasi tetap dihapus. Identitas tetap mengikuti
guru pilihan dan target simpan tetap kelas dari baris asal. Aturan ini juga
dicatat pada AGENTS.md untuk pengembangan berikutnya.

Chrome memeriksa empat informasi Wali Kelas tanpa input, identitas yang
mengikuti pilihan guru, simpan tetap pada kelas asal, tahun Koordinator berupa
teks dan nama tetap editable. Modal ponsel tidak melebar keluar layar.
Bukti: [desktop](/evidence/wali-edit-static-desktop.png) dan
[ponsel](/evidence/wali-edit-static-mobile.png).

## 21 Desember 2026 - Edit Wali Kelas dan kontrol terkunci

Aksi Edit pada kelas kosong/terisi selalu membuka Edit Wali Kelas. Kelas dan
tahun terkunci; penyimpanan memakai kelas dari baris asal. Dropdown pemindah
kelas/cabang Tambah lama dihapus. ClearableInput readonly kini disabled native,
tidak menerima klik/fokus Tab atau kursor teks. Aturan cursor disabled berlaku
global untuk input/select/textarea; AGENTS.md menetapkannya untuk form berikutnya.

Chrome memeriksa judul Edit pada kelas kosong/terisi, penyimpanan/penggantian
wali tetap pada baris asal, empat isian terkunci tanpa fokus klik/program,
serta tahun Koordinator terkunci sementara nama tetap dapat diedit.
Tidak ada pageerror. Lint frontend berhasil.

## 21 Desember 2026 - Nama Koordinator dapat diedit pada penugasan

Form Edit Penugasan menampilkan input Nama Koordinator yang dapat diubah.
Validasi nama wajib/200 karakter/duplikat dipakai bersama dengan Tambah.
Nama dan pilihan guru disimpan setelah seluruh rencana valid. ID jabatan tetap,
sehingga pergantian nama berlaku lintas tahun tanpa memutus penugasan lama.
Jabatan kosong boleh diganti namanya tanpa wajib menambahkan guru.

Chrome memeriksa rename/normalisasi spasi, duplikat yang menahan perubahan
nama dan guru, Batal, penugasan pada dua tahun tetap terhubung, serta rename
jabatan kosong. Tidak ada pageerror.

## 21 Desember 2026 - Lebar kolom edit Koordinator

Kolom penugasan diperkecil dengan pilihan Tambah guru maksimal 320px. Nama
jabatan mendapat ruang tersisa dan tetap satu baris. Jika tabel melebihi layar,
area gulir modal menampungnya tanpa memotong nama.

## 21 Desember 2026 - Modal edit Koordinator lebih ringkas

Teks Belum ditugaskan dihapus dari modal Edit Koordinator Terpilih. Jika belum
ada guru yang dipilih, area nama dibiarkan kosong; pilihan Tambah guru tetap ada.

## 21 Desember 2026 - Edit beberapa Koordinator Terpilih

Edit toolbar menerima minimal satu jabatan, termasuk lintas halaman. Beberapa
pilihan membuka tabel penugasan lebar, satu jabatan per baris, dengan pilihan
tambah guru dan tombol lepas per nama. Guru dapat mengisi beberapa jabatan;
opsi nonaktif/duplikat dalam baris ditahan. Simpan Semua memakai validasi/mutasi
batch atomik yang sama dengan provider. Kosongkan guru untuk melepas penugasan
tahun ini; jabatan lain/tahun lain tetap tersedia. Satu pilihan dan Edit baris
tetap memakai form tunggal.

Chrome memeriksa syarat pilihan, banyak jabatan/guru, Batal, simpan dan pelepasan,
isolasi tahun, pilihan lintas halaman, serta modal 390px tanpa overflow halaman.
Tidak ada pageerror. Bukti: [desktop](/evidence/coordinator-bulk-edit-desktop.png)
dan [ponsel](/evidence/coordinator-bulk-edit-mobile.png).

## 21 Desember 2026 - Aksi Wali Kelas kembali memakai Edit

Item Tambah pada dropdown Aksi Wali Kelas diganti menjadi Edit dengan ikon pena.
Perilaku form tetap: mengatur wali pada kelas kosong atau mengganti wali pada
kelas terisi. Toolbar tetap tanpa tombol Tambah.

## 21 Desember 2026 - Layout tabel untuk Edit Guru Terpilih

Dropdown pemilih guru diganti tabel input, mengikuti pola bulk edit Arsip Ijazah
SI-MATSAMA yang dibaca dari sumber WSL. Modal lebar, satu guru per baris,
header tabel tetap saat digulir, area gulir lokal dan footer Simpan Semua/Batal.
Field input dipakai bersama dengan form tunggal. Validasi atomik dipertahankan;
baris bermasalah ditandai tanpa menghilangkan draft.

Chrome memeriksa sepuluh baris/delapan kolom, perubahan beberapa guru,
validasi NIP duplikat dan draft tetap, penandaan baris gagal, gulir lokal serta
modal 390px tanpa overflow halaman. Tidak ada pageerror.
Bukti: [desktop](/evidence/teachers/edit-selected-table-desktop.png) dan
[ponsel](/evidence/teachers/edit-selected-table-mobile.png).

## 21 Desember 2026 - Data Guru tanpa kolom Jabatan

Kolom Jabatan, pilihan jabatan pada tambah/edit tunggal/massal dan informasi
Jabatan pada detail dihapus. Placeholder dan pencarian hanya memakai identitas
guru/akun. Template impor dan ekspor juga tidak lagi memuat Jabatan; kolom lama
diabaikan. Penugasan tetap melalui Koordinator dan Wali Kelas, tanpa menghapus
hubungan penugasan yang sudah ada. CSS dan handler pilihan jabatan dibersihkan.

## 21 Desember 2026 - Warna header tabel Data Guru

Warna dasar header data-table disamakan dengan Wali Kelas, Koordinator dan
master: latar hijau muda #e7f3ec dan teks hijau tua #11624d. Ukuran teks,
padding, kolom dan fungsi tabel dipertahankan.

## 21 Desember 2026 - Edit Guru Terpilih menerima beberapa guru

Batas tepat satu guru pada Edit Terpilih dihapus. Beberapa pilihan membuka
form bersama dengan selector guru dan Simpan Semua. Isian bertahan saat berpindah
guru; validasi seluruh hasil akhir mendahului satu pembaruan state. Kesalahan
mengarahkan ke guru bermasalah, tanpa menyimpan sebagian. Batal membuang seluruh
draft; satu pilihan dan aksi Edit per baris tetap memakai form tunggal.

Chrome memeriksa dua guru, pilih semua sepuluh guru, pilihan lintas halaman,
draft bertahan saat berpindah, pembatalan, penolakan duplikat tanpa simpan
sebagian, pertukaran NIP yang hasilnya unik, dan status akun tetap. Modal 390px
tidak melebar keluar layar. Edit tunggal tetap berjalan dan tidak ada pageerror.
Lint dan build frontend serta build dokumentasi berhasil.

## 21 Desember 2026 - Dropdown Aksi untuk seluruh tabel

Wali Kelas, Koordinator, Master Kelas dan Master Tahun Ajaran kini memakai
RowActionMenu bersama seperti Data Guru. Wali Kelas berisi Tambah/Hapus;
Koordinator dan Master Kelas Edit/Hapus; Master Tahun Edit/Aktifkan/Hapus.
Perilaku penugasan, validasi, konfirmasi dan editor tetap mengikuti fitur.
Simpan/Batal editor tahun tetap kontrol form langsung. Komponen ikon aksi
langsung yang sudah tidak dipakai dihapus. AGENTS.md menetapkan dropdown ini
sebagai acuan menu berikutnya.

Chrome memeriksa isi dropdown pada kelima halaman, navigasi End/Escape dan
pengembalian fokus, pembukaan form/detail/editor, validasi hapus kelas kosong,
serta posisi menu pada layar 390px. Tidak ada pageerror. Lint dan build frontend
serta build Docusaurus berhasil.

## 21 Desember 2026 - Penugasan Wali Kelas dari aksi baris

Tombol Tambah di toolbar Wali Kelas dihapus. Ikon Edit pada kolom Aksi diganti
Tambah (+), dengan tooltip Tambah penugasan. Form tetap mengikuti kelas/tahun
baris tersebut; kelas terisi dapat diganti walinya. Toolbar Edit massal,
Impor, Ekspor dan Hapus dipertahankan. Ikon Edit pada menu lain tetap sama.

Chrome memeriksa urutan toolbar tanpa Tambah, ikon + membuka form, penyimpanan
wali dan pembukaan ulang kelas terisi, serta tooltip Edit Koordinator tetap.
Tidak ada pageerror. Lint frontend dan build dokumentasi berhasil.

## 21 Desember 2026 - Tambah Koordinator sebagai input jabatan

Tombol Tambah pada toolbar Koordinator kini membuka form Nama Koordinator,
contohnya Koordinator BP/BK 2. Simpan menambahkan jabatan kosong ke katalog
lintas tahun, tanpa memilih atau menugaskan guru. Edit pada baris tetap untuk
pengaturan guru. Validasi menolak nama kosong, terlalu panjang dan duplikat,
termasuk padanan awalan Koord./Koordinator. Jabatan baru langsung terlihat dan
ikut dalam template; perubahan tetap sementara di frontend.

Pemeriksaan Chrome: form hanya berisi satu input, nama duplikat ditolak,
jabatan baru belum ditugaskan, dan Edit dapat menghubungkannya ke guru.
Modal pada lebar 390px tidak melampaui layar; tidak ada pageerror.
Lint, build frontend dan build dokumentasi berhasil.
Bukti: [form tambah pada ponsel](/evidence/coordinator-add-role-mobile.png).

## 21 Desember 2026 - Ringkasan guru pada tabel Koordinator

Tabel menampilkan satu nama dengan badge +N guru. Nama panjang memakai elipsis,
dan jumlah guru tidak menambah tinggi baris. Klik badge membuka daftar nama
lengkap/NIP pada modal, dengan pintasan Atur Penugasan. Lebar kolom dibatasi;
data penugasan dan ekspor tetap lengkap. Komponen identitas guru dipakai ulang
pada ringkasan dan modal.

Chrome memeriksa satu/enam guru dengan tinggi baris sama, badge +5, nama panjang
berelipsis, daftar lengkap nama/NIP, keyboard/pengembalian fokus dan pintasan
ke form. Ekspor tetap berisi keenam guru. Modal ponsel tidak melebar keluar
viewport. Bukti: [ringkasan](/evidence/coordinator-summary-desktop.png) dan
[daftar guru ponsel](/evidence/coordinator-members-mobile.png).

## 21 Desember 2026 - Koordinator berdasarkan jabatan dan guru

Alur diubah menjadi katalog 30 jabatan unik dari Excel, dengan penugasan awal
kosong seperti daftar kelas Wali Kelas. Pengguna memilih satu atau beberapa
guru dari Data Guru untuk jabatan/tahun tertentu; satu guru boleh memegang
beberapa jabatan. Identitas mengikuti ID guru, tanpa pencocokan nama Excel.
Perubahan/hapus Data Guru ikut tercermin; guru nonaktif tidak menerima tugas baru.

Edit mengatur centang guru. Hapus hanya melepas penugasan dan mempertahankan
jabatan/tahun lain. Filter serta template/impor/ekspor diubah ke alur ini.
Template memakai Jabatan/Tahun Ajaran/Username; JP/Sumber tidak menjadi isian.
Referensi Master Tahun mengikuti penugasan aktual, bukan daftar jabatan kosong.

Chrome memeriksa katalog kosong, beberapa guru pada satu jabatan/satu guru pada
beberapa jabatan, draft saat pencarian, guru nonaktif, isolasi tahun, Hapus
Batal/OK dengan katalog tetap, serta sinkron jumlah baris. Perubahan nama/status
dan penghapusan Data Guru terbukti mengikuti ID, termasuk pelepasan referensi
tahun. Template 30 jabatan, impor invalid/valid/duplikat dan ekspor satu baris
per guru diverifikasi. Bukti desktop/ponsel/form diperbarui.

## 21 Desember 2026 - Tabel Koordinator lebih ringkas

Kolom JP WKM dan Sumber dihapus dari tabel Koordinator. Kolom yang tersisa:
checkbox, No, Nama, Jabatan dan Aksi. Lebar minimum dan colspan kosong
disesuaikan. Data JP/Sumber pada state, form, filter dan Excel dipertahankan.

## 21 Desember 2026 - Halaman Koordinator dari Excel organisasi

Menu Koordinator dibuka di `/guru/koordinator`, dengan 50 penugasan dari lembar
Data Guru Jabatan & Koordinator (A6:E55) tahun 2026/2027. Filter awal memuat
26 penugasan koordinator; seluruh jabatan dapat ditampilkan. Nama/jabatan/sumber
dipertahankan sesuai sumber utama; tujuh JP kosong tidak diubah menjadi nol.
Perbedaan dengan lembar struktur lain dicatat pada panduan dan ikon informasi.

Tersedia filter, jumlah baris atas/bawah, checkbox, CRUD, template/impor/ekspor
lokal serta modal validasi/konfirmasi. Toolbar dan token mengikuti aplikasi.
Tahun yang digunakan organisasi dilindungi dari edit identitas/hapus pada Master.
State sementara melalui provider; nama belum dihubungkan ke akun contoh Guru.
EditDeleteActions dipakai bersama Wali Kelas untuk mencegah duplikasi UI.

Pemeriksaan Chrome: filter/urutan, jumlah baris, CRUD, penugasan ganda,
JP kosong/nol, tahun lain, navigasi internal, ekspor seluruh 50 baris, template
dan impor sumber/duplikat/invalid/valid. Proteksi edit/hapus tahun organisasi
diuji setelah tahun lain diaktifkan; menghapus seluruh penugasan melepas
referensinya. Regresi tombol Wali Kelas serta tampilan/form ponsel diperiksa
tanpa pageerror. Snapshot diverifikasi terhadap semua baris Excel dan SHA256.
Lint dan build frontend berhasil. Workbook asli tidak diubah.

Bukti: [desktop](/evidence/coordinator-desktop.png),
[ponsel](/evidence/coordinator-mobile.png),
[form ponsel](/evidence/coordinator-form-mobile.png).

## 21 Desember 2026 - Pilihan jumlah baris di bawah tabel

Tabel Data Guru dan Wali Kelas menampilkan pilihan jumlah baris di footer,
identik dengan pemilih di atas. PageSizeSelect dipakai ulang oleh toolbar dan
Pagination, dengan state/opsi/handler yang sama. Nilai tersinkron dua arah dan
perubahan ukuran halaman kembali ke halaman pertama. Aktivitas Akun sudah
memiliki pemilih di footer. Aturan ini juga berlaku pada tabel berhalaman baru.

## 21 Desember 2026 - Jarak label ke input lebih rapat

Jarak vertikal label ke input diperkecil menjadi 4px melalui `--label-gap`
di design-tokens.css. Form halaman dan modal memakai token yang sama,
termasuk Profil, Master, Data Guru/Wali Kelas dan pemilih file Wali Kelas.
Jarak antarfield dan margin kiri label yang diatur pengguna dipertahankan.

## 21 Desember 2026 - Jarak kiri label input

Teks label diberi jarak kiri 4px melalui token `--label-inset`. Aturan berlaku
pada field halaman dan modal, termasuk ClearableInput serta password.
Jarak hanya diterapkan pada teks label; posisi, lebar dan teks kontrol tetap.

## 21 Desember 2026 - Label input lebih kecil

Label form pada halaman dan modal diseragamkan ke 11px melalui token
`--font-size-label` di design-tokens.css. Aturan tema modal yang sebelumnya
menyamakan label dengan teks isi kini diberi ukuran label tersendiri.
Ukuran nilai input, placeholder, judul dan tombol dipertahankan.

## 21 Desember 2026 - Aksi Wali Kelas menjadi Edit dan Hapus

Kolom Aksi Wali Kelas memakai dua ikon langsung Edit dan Hapus dengan tooltip,
menggantikan dropdown Detail/Edit/Status/Hapus. Edit membuka form penugasan;
Hapus tetap memerlukan konfirmasi dan hanya melepas penugasan kelas/tahun.
Kelas kosong dapat ditugaskan melalui Edit; Hapus pada kelas kosong atau aksi
tanpa tahun membuka validasi. Ikon mata/reset pada kolom password dipertahankan.

## 21 Desember 2026 - Hapus pintasan penugasan pada Data Guru

Tombol Penugasan Wali Kelas dihapus dari toolbar Data Guru. Toolbar kini hanya
Tambah, Edit, Impor, Ekspor dan Hapus. Pengelolaan penugasan melalui halaman
Wali Kelas; informasi penugasan pada detail guru tetap mengikuti data bersama.

## 21 Desember 2026 - Radius input bersama

Token `--radius-input: 12px` ditambahkan pada design-tokens.css, terpisah dari
radius tombol. Input, select, textarea dan pembungkus pencarian diselaraskan,
termasuk form/modal guru, wali kelas dan master, Profil/Keamanan/Lupa Password,
Aktivitas, Hak Akses, navbar dan pembungkus login. Angka 8/10/12px pada kontrol
terkait diganti token. Dasar kontrol baru berlaku juga pada portal modal.
Radius kartu, tombol, checkbox/radio dan bentuk lain tetap mengikuti tokennya.

## 21 Desember 2026 - Koreksi Tambah pertama dan Hapus terakhir

Urutan standar menjadi Tambah, Edit, Impor, Ekspor, aksi khusus, lalu Hapus.
Tambah Guru dipindahkan dari header ke awal toolbar agar selaras dengan Wali
Kelas. Hapus selalu terakhir, termasuk setelah Penugasan Wali Kelas pada Data
Guru. Urutan diatur terpusat; aturan AGENTS.md dan panduan diperbarui.
Semua tombol tetap aktif dengan validasi saat syarat belum terpenuhi.

## 21 Desember 2026 - Urutan toolbar seragam

Urutan toolbar aplikasi ditetapkan menjadi Tambah, Edit, Hapus, Impor, Ekspor,
lalu aksi khusus. ActionToolbar mengurutkan aksi terpusat tanpa mengubah array
pemanggil, sehingga Data Guru, Wali Kelas dan menu berikutnya memakai aturan
yang sama. Aksi yang tidak tersedia dilewati. Tambah Guru tetap di header.
Aturan tetap dicatat pada AGENTS.md dan panduan toolbar bersama; validasi klik
dan seluruh tombol yang tetap aktif dipertahankan.

## 21 Desember 2026 - Toolbar aktif dengan validasi klik

Seluruh tombol toolbar Wali Kelas tetap aktif. Controller memeriksa tahun,
pilihan kelas, keberadaan penugasan, kelas yang masih kosong dan target ekspor
saat diklik. Syarat yang belum terpenuhi membuka modal validasi tanpa meneruskan
aksi atau mengubah data. Standar toolbar bersama diperbarui untuk menu berikutnya;
Data Guru sudah memakai tombol aktif dengan validasi pilihan.

## 21 Desember 2026 - Kolom jumlah siswa Wali Kelas

Kolom Jumlah Siswa ditambahkan setelah Kelas, rata tengah mengikuti tabel.
Nilai masih **—** karena belum ada sumber Data Siswa per kelas/tahun;
penjelasannya ada di ikon i pada header. Model memakai null untuk membedakan
hitungan yang belum tersedia dari nol. Format Excel tetap mengikuti sumber.
Lebar minimum tabel dan colspan kondisi kosong disesuaikan.

## 21 Desember 2026 - Filter SI-MATSAMA dan acuan toolbar aplikasi

Filter Wali Kelas mengikuti sumber SI-MATSAMA: jumlah baris 10/25/50/100,
urutan kelas/nama, tingkat, bagian, tahun ajaran dan pencarian. Filter status
dan ringkasan lama dilepas. Toolbar berisi Edit Terpilih, Tambah Penugasan,
Hapus Terpilih, Impor dan Ekspor; template berada pada modal impor.

Desain toolbar Data Guru dijadikan ActionToolbar bersama dan dipakai kedua
halaman: ikon solid 16px, grup hijau, tooltip, hover berwarna serta disabled.
Modal edit/hapus massal dan Excel berfungsi pada data sementara. Perubahan
massal divalidasi sekaligus; penugasan tahun lain dan akun guru dipertahankan.
Impor memakai username dan menolak wali berbeda, kelas/guru duplikat,
guru nonaktif serta tahun berbeda. Ekspor mengikuti enam kolom sumber.

Chrome memeriksa filter tingkat/bagian, checkbox parsial/semua, validasi guru
ganda, simpan/tukar wali massal, hapus Batal/konfirmasi, isolasi tahun, impor
invalid/valid, template dan isi unduhan Excel. Tampilan desktop/ponsel serta
modal ponsel diperiksa tanpa overflow halaman. Acuan sumber dibaca dari kode
WSL; belum dilakukan perbandingan visual langsung dengan aplikasi sumber.
Data tetap hanya di memori frontend; backend tidak ditambahkan.

Bukti: [desktop](/evidence/wali-kelas-toolbar-desktop.png),
[ponsel](/evidence/wali-kelas-toolbar-mobile.png),
[modal edit ponsel](/evidence/wali-kelas-bulk-mobile.png).
Lihat [standar toolbar](../frontend/11-toolbar-bersama.md).

## 21 Desember 2026 - Kolom akun dan dropdown aksi Wali Kelas

Kolom Status dihapus, diganti Username dan Password dari akun guru bersama.
Sel password memakai komponen bersama Data Guru dengan mata dan reset contoh.
Dropdown aksi mengikuti Data Guru: Detail, Edit, Nonaktifkan/Aktifkan, Hapus.
Hapus tetap hanya melepas penugasan. Mutasi dan dialog akun dibagikan agar
status/sandi tetap sinkron antarhalaman. Filter penugasan tetap tersedia.

Chrome memeriksa kolom baru/tanpa Status, mata, reset Batal/konfirmasi,
Nonaktifkan/Aktifkan dan sinkronisasi sandi ke Data Guru. Dropdown Detail/Edit/
Hapus diuji pada ponsel; hapus tetap hanya penugasan, akun guru tetap tersedia.
Pencarian username bekerja. Alur utama tanpa pageerror. Bukti desktop Wali
diperbarui dan [aksi ponsel](/evidence/wali-kelas-account-mobile.png) ditambahkan.

## 21 Desember 2026 - Form Profil mengikuti lebar panel

Biodata/pengaturan akun serta password pada Profil memakai container query.
Panel sempit menjadi satu kolom; biodata dua kolom mulai lebar panel 560px
dan password tiga kolom mulai 760px. Pembukaan sidebar atau DevTools ikut
diperhitungkan, sehingga input tidak lagi dipaksakan ke kolom terlalu kecil.

## 21 Desember 2026 - Halaman Wali Kelas

Menu Wali Kelas di sidebar dan pencarian membuka `/wali-kelas`; alamat
`/guru/wali-kelas` mengarah ke halaman yang sama. Tabel hijau muda menampilkan
seluruh kelas per tahun, pencarian, filter, ringkasan dan pagination. Modal
menangani tambah/ganti, detail dan hapus penugasan. Data memakai provider
guru/master bersama; guru nonaktif atau yang sudah bertugas di kelas lain
pada tahun sama tidak tersedia untuk penugasan baru. Upsert mengganti wali
kelas lama tanpa duplikat; hapus hanya pada kelas/tahun terpilih. Jabatan
otomatis disinkronkan dengan tetap mempertahankan jabatan manual.

Chrome memeriksa tambah/detail/ganti, guru terpakai/nonaktif, pemisahan tahun,
hapus Batal/konfirmasi, pencarian/silang/filter, modal ponsel, sinkronisasi
Data Guru, pintasan pindah kelas, pelepasan jabatan otomatis, navigasi sidebar,
redirect dan reset reload. Helper murni diperiksa untuk keunikan penugasan,
hapus per tahun, serta pelestarian jabatan manual. Tampilan 390px tanpa overflow
horizontal halaman; header dan tombol tambah disusun dua baris pada ponsel.
Alur utama tanpa pageerror. Bukti: [desktop](/evidence/wali-kelas-desktop.png),
[ponsel](/evidence/wali-kelas-mobile.png),
[form ponsel](/evidence/wali-kelas-form-mobile.png).

## 21 Desember 2026 - Background dashboard tetap

Gambar background shell dashboard memakai background-attachment fixed agar
tetap diam ketika konten halaman digulir, mengikuti navbar yang sudah sticky.

## 21 Desember 2026 - Navbar tetap terlihat saat scroll

Body pada halaman dashboard memakai overflow-x clip agar tidak menjadi
scroll ancestor perantara yang menggagalkan navbar sticky. Navbar tetap di
atas saat scroll halaman, termasuk saat sidebar dibuka/dikecilkan.

## 21 Desember 2026 - Background form tambah kelas

Override background transparan dan border nol pada form Tambah Kelas dihapus.
Form memakai background `#f8fafccc` serta border `#e2e8f0` dari aturan bersama
form master, sama dengan Tambah Tahun Ajaran. Padding ponsel mengikuti aturan
bersama agar outline tetap memiliki ruang terhadap kontrol.

## 21 Desember 2026 - Bantuan hak akses melalui ikon informasi

Penjelasan aturan izin, Admin/nonaktif, sumber pengguna dan batas pratinjau
dipindahkan ke ikon i hijau yang membuka popover. Pola mengacu pada RADISTER.
Komponen InfoHint bersama mendukung klik, keyboard, sentuhan, Escape/klik luar
dan posisi dalam viewport. Teks bantuan serta CSS statis yang tak dipakai
dihapus; status, jumlah izin/perubahan dan modal keputusan tetap terlihat.

Chrome memeriksa klik/Enter/Spasi, tutup lewat Escape dan klik luar, klik dalam
kotak, penjelasan Admin/nonaktif serta batas popover pada ponsel 390px.
Tidak ada pageerror atau overflow horizontal halaman. Bukti:
[desktop](/evidence/access-info-desktop.png) dan
[ponsel](/evidence/access-info-mobile.png).

## 21 Desember 2026 - Panel izin di kiri dan pengguna di kanan

Layout Hak Akses Pengguna dibalik: fitur/izin memakai kolom kiri yang lebar,
dan daftar pengguna memakai kolom kanan 280px/240px. Pada ponsel, fitur
ditampilkan lebih dulu lalu pengguna. State dan alur simpan tetap sama.

## 21 Desember 2026 - Hak Akses Pengguna

Menu Pengaturan umum diganti menjadi Hak Akses Pengguna di `/settings/access`;
route lama `/settings` mengarahkan ke halaman baru. Modul access memakai daftar
akun/guru yang sama, izin per fitur/tindakan, pola Guru/Wali Kelas/Staf,
pencarian/kategori, konfirmasi simpan dan peringatan draft saat pindah pengguna.
Admin terkunci dengan akses penuh. Izin tindakan otomatis menyertakan Lihat;
menonaktifkan Lihat mencabut tindakan satu fitur. Data per pengguna tersimpan
sementara dalam memori dan belum menegakkan otorisasi nyata.

Verifikasi Chrome: dependensi Lihat, pencabutan satu fitur, simpan/isolasi
antar pengguna, pindah draft Kembali/Buang, pola/Batal, pencarian/kategori,
Admin terkunci, notifikasi akun nonaktif, override izin kosong, penambahan
guru dari Data Guru, navigasi internal, reset reload, redirect dan label navbar.
Model diperiksa untuk normalisasi kode, duplikat, pola dan akses penuh Admin.
Tampilan desktop 1440px/ponsel 390px tanpa overflow; alur utama tanpa pageerror.
Bukti: [desktop](/evidence/access-desktop.png) dan
[ponsel](/evidence/access-mobile.png).

## 21 Desember 2026 - Header tabel master berwarna hijau

Judul tabel Master Kelas dan Tahun Ajaran memakai hijau tua, badge jumlah
menyesuaikan, dan baris nama kolom memakai hijau muda dengan teks hijau tua.
Perubahan terbatas pada warna header di stylesheet master bersama.

## 21 Desember 2026 - Samakan jarak header dan container

Jarak header ke container disatukan menjadi 20px melalui token
`--page-heading-gap`. Halaman master sebelumnya memiliki margin 16px ditambah
gap grid 16px, sehingga jaraknya 32px. Gap wrapper master dihapus; akun/guru
memakai margin bersama dan dashboard memakai gap grid dengan nilai yang sama.

## 21 Desember 2026 - Hapus filter dan pencarian Master Kelas

Filter Tingkat/Bagian dan Cari kelas dihapus dari Master Kelas, beserta
state/handler dan CSS yang tidak terpakai. Semua kelas selalu tampil dalam
tiga tabel tingkat. Form tambah Tingkat/Bagian tetap tersedia.

## 21 Desember 2026 - Layout master mengikuti SI-MATSAMA

CSS master-settings disalin dari SI-MATSAMA WSL; markup mengikuti panel kelas
dan tahun sumber. Kelas memakai filter/form tambah langsung dan tiga tabel
tingkat. Tahun memakai kartu aktif kiri serta form/tabel kanan dengan edit
langsung pada baris. Tab, toolbar generik, pagination dan dropdown aksi lama
diganti mengikuti sumber. Radius tetap melalui token remake; toast, modal
validasi, input clear dan state sementara tetap dipertahankan. Identitas data,
referensi wali kelas serta proteksi tahun aktif tidak diubah.

Chrome desktop 1440px/ponsel 390px: tiga tabel kelas, filter Tingkat/Bagian,
pencarian kosong dan silang, tambah langsung/duplikat, edit/hapus kelas,
tambah/edit tahun langsung, aktivasi/kartu aktif, penolakan hapus tahun aktif
dan referensi penugasan berhasil diperiksa. Draft tetap ada setelah validasi;
Batal editor tahun mengembalikan tampilan baris. Tidak ada pageerror pada
pengujian alur utama dan tidak ada overflow horizontal halaman.
Bukti screenshot kelas/tahun pada bagian sebelumnya sudah diperbarui.
Kesamaan layout diverifikasi terhadap markup/CSS sumber, belum perbandingan
piksel dengan SI-MATSAMA yang berjalan.

## 21 Desember 2026 - Master Kelas dan Tahun Ajaran

Halaman pengaturan kelas dan tahun ajaran tersedia melalui navbar, pencarian
dan tab antarhalaman. Tabel memiliki pencarian, filter, pagination, tambah/edit
dan konfirmasi hapus. Satu tahun aktif dikelola melalui konfirmasi Aktifkan.
Dashboard mengikuti jumlah kelas/tahun serta tahun aktif. Pilihan penugasan wali
kelas membaca master yang sama, tanpa daftar hardcode. Kelas/tahun yang dipakai
penugasan tidak dapat dihapus atau diubah identitasnya; tahun aktif tidak dapat
dihapus. Semua data tetap sementara dan backend belum dibuat.

Verifikasi: lint dan build frontend serta build Docusaurus berhasil. Chrome
menguji tambah/edit/hapus, hapus Batal/konfirmasi, duplikat kelas setelah
normalisasi, filter tingkat/status, pencarian kosong dan silang, pagination
dengan 11 kelas, perlindungan tahun aktif dan referensi penugasan, aktivasi
satu tahun, pembaruan dashboard, navigasi navbar dan reset saat reload.
Tampilan ponsel 390px tidak overflow halaman; form tahun berada dalam layar.
Pengujian alur utama dan referensi tidak menemukan pageerror.
Bukti: [kelas desktop](/evidence/master-kelas-desktop.png),
[kelas ponsel](/evidence/master-kelas-mobile.png),
[tahun desktop](/evidence/master-tahun-desktop.png),
[tahun ponsel](/evidence/master-tahun-mobile.png).

## 21 Desember 2026 - Silang untuk mengosongkan input

Input terisi kini menampilkan ikon silang untuk mengosongkan nilai dan kembali
fokus ke kolomnya. Diterapkan pada login, pencarian navbar/aktivitas/guru,
biodata, pengaturan akun, password, modal keamanan serta form/ekspor guru.
Dropdown pilihan, checkbox dan file tidak diubah. Komponen ClearableInput
menyatukan perilaku ini; input kosong/disabled/readOnly tidak menampilkan silang.
Tombol mata password tetap terpisah.

Verifikasi browser Chrome: kosongkan teks/password login; teks, tanggal,
telepon dan password profil; pencarian navbar/guru/aktivitas; form Tambah Guru
dan input keamanan tanpa value terkontrol. Nilai kosong, silang menghilang,
fokus kembali ke input dan tidak ada pageerror. Ponsel 390px tanpa overflow.
Lint frontend dan build Docusaurus berhasil. Bukti:
[login](/evidence/account/input-clear-login.png),
[profil](/evidence/account/input-clear-desktop.png),
[ponsel](/evidence/account/input-clear-mobile.png).

## 21 Desember 2026 - Hapus Foto di bawah nama

Tombol hapus dipindahkan dari lingkaran foto menjadi teks kecil merah lembut
di bawah nama pada kartu profil. Hanya muncul saat foto tersedia. Kamera tetap
pada avatar dan langsung membuka pemilih file. Alur simpan/batal tidak berubah.

## 21 Desember 2026 - Kamera langsung membuka pemilih foto

Klik ikon kamera pada avatar kini langsung membuka file picker tanpa dropdown.
Ikon hapus terpisah di kiri bawah lingkaran, hanya ketika foto tersedia.
Validasi format/ukuran, pratinjau, simpan dan batal tetap memakai alur sebelumnya.

## 21 Desember 2026 - Tombol kamera pada lingkaran foto

Kontrol foto kini berupa ikon kamera kecil pada tepi kanan bawah avatar, sesuai
contoh pengguna. Klik kamera membuka Tambah/Ganti Foto dan Hapus Foto. Tombol
dan petunjuk di bawah nama dihapus. Menu menggunakan komponen RowActionMenu
bersama; alur validasi, simpan melalui Simpan dan batal tetap sama.

Verifikasi: lint dan build frontend serta build Docusaurus berhasil. Chrome
menguji file picker, modal file invalid, pratinjau, simpan, hapus/batal dan
hapus/simpan, penutupan menu melalui Escape dan klik luar. Kamera 28px berada
pada tepi avatar 96px; menu ponsel tetap di dalam layar tanpa overflow.
Pengujian browser tidak menemukan pageerror.

## 21 Desember 2026 - Tombol foto dipindah ke kartu profil

Tambah/Ganti Foto serta Hapus Foto kini berada di bawah nama pada kartu Profil
Saya. Bagian foto di Pengaturan Akun dihapus agar lebih ringkas. Format dan
batas ukuran tetap ditampilkan kecil di kartu. Foto masih disimpan melalui
Simpan; simpan/batal, validasi dan sinkronisasi avatar tetap sama.

Verifikasi: lint frontend dan build dokumentasi berhasil. Chrome menguji tombol
pembuka file, modal format tidak valid, pratinjau, simpan foto, batal hapus dan
simpan hapus. Ponsel 390px tidak overflow; pengujian tanpa pageerror.

## 21 Desember 2026 - Profil dan biodata digabung

Profil Saya (`/profil`) kini berisi kartu identitas, Biodata Diri dan Pengaturan
Akun. Nama hanya diedit melalui biodata; menyimpan pengaturan tidak menimpa nama.
Form mempunyai simpan/batal masing-masing. Foto, NIP/NIY, tanggal lahir dan
ucapan ulang tahun tetap terhubung. Dropdown dan pencarian mengarah ke satu
halaman; `/biodata` mengarahkan ke `/profil`. Backend belum diaktifkan.

Verifikasi: lint dan build frontend berhasil; build Docusaurus berhasil.
Browser Chrome desktop 1440px dan ponsel 390px tanpa overflow horizontal.
Diuji simpan/batal draft kedua form secara terpisah, nama tidak tertimpa, foto
simpan/batal, modal foto invalid dan password saat ini, ucapan ulang tahun,
menu tunggal, pencarian biodata, redirect lama, navigasi internal mempertahankan
data dan reload mereset data. Tidak ada pageerror pada pengujian utama.
Bukti: [desktop](/evidence/account/profil-saya-desktop.png) dan
[ponsel](/evidence/account/profil-saya-mobile.png).

## 21 Desember 2026 — Informasi kartu Biodata rata tengah

Label dan nilai NIP/NIY serta tanggal lahir pada kartu Biodata diratakan ke
tengah melalui `.biodata-summary-details`, selaras dengan nama dan foto.

## 21 Desember 2026 — Bayangan toast tidak terpotong

Wadah toast sebelumnya memotong box-shadow karena memakai overflow tanpa ruang
padding, sehingga bayangan tampak bersudut tajam di tepi kanan/bawah. Wadah kini
memiliki ruang 20px/16px dengan penyesuaian posisi/lebar agar kartu tetap pada
jarak semula. Bayangan juga diperhalus menjadi dua lapis yang lebih dekat.
Warna, radius, animasi dan durasi toast tetap mengikuti pengaturan yang ada.

## 21 Desember 2026 — Warna hover per aksi toolbar

Tombol toolbar selain Hapus diberi warna hover tersendiri: Impor biru, Ekspor
hijau, Edit kuning keemasan dan Penugasan ungu. Hapus tetap merah. Seluruhnya
memakai latar lembut dengan ikon berwarna, melalui custom property berdasarkan
`data-action` dan satu aturan hover bersama. Kondisi diam tetap transparan/putih.

## 21 Desember 2026 — Padding tooltip lebih ringkas

Padding tooltip bersama dikurangi dari 7px/10px menjadi 5px/8px. Tooltip sidebar
diselaraskan ke padding yang sama. Ukuran teks tetap 10px.

## 21 Desember 2026 — Menghapus baseUrl yang deprecated

`baseUrl` dihapus dari `frontend/jsconfig.json`. Alias `@/*` tetap menggunakan
`./src/*` yang relatif terhadap file konfigurasi, sehingga impor komponen/modul
tidak perlu diubah. Perbaikan mengikuti migrasi TypeScript 6 tanpa menyembunyikan
diagnostik lewat `ignoreDeprecations` atau mengubah JSX/versi Next.js.

Verifikasi: lint, build frontend dan build Docusaurus lulus. Seluruh route
frontend terkompilasi dengan alias yang sama setelah `baseUrl` dihapus.

## 21 Desember 2026 — Ukuran teks tooltip

Teks tooltip bersama diperkecil dari 11px menjadi 10px. Tooltip sidebar ikut
diselaraskan menjadi 10px agar tampil ringkas dan konsisten.

## 21 Desember 2026 — Animasi toast dan pemisahan pesan

Sesuai pilihan pengguna, pesan sukses dan informasi singkat memakai toast,
sedangkan validasi/error membuka modal. FeedbackProvider bersama menangani
saluran pesan seluruh fitur; semua modul beralih ke useFeedback. Pesan hasil
simulasi tetap menyebut data contoh/pratinjau. Informasi masuk halaman dipersingkat.

Toast menjalankan animasi masuk 240ms dan keluar 180ms, termasuk penutupan
manual, otomatis 4 detik, penggantian kunci dan batas tiga aktif. Penghapusan
DOM menunggu akhir animasi dengan fallback timer, dan reduce motion didukung.
Validasi native form ditangkap menjadi satu modal per submit. Modal pesan
berada di atas form, mempertahankan draft/fokus dan hanya dialog teratas yang
menangani keyboard. Scroll lock bersama mendukung dialog bertumpuk.

Verifikasi: lint, build frontend dan build Docusaurus lulus. Chromium memeriksa
animasi masuk/keluar, tutup manual dan otomatis saat di-hover, batas tiga toast
aktif serta reduce motion. Validasi wajib isi, format email, NIP duplikat,
pemilihan guru dan file impor membuka modal tanpa toast error. Form/draft
dipertahankan, Escape menutup hanya pesan teratas, Tab terkunci di modal itu,
fokus kembali ke isian dan scroll lock form tetap berlaku sampai form ditutup.
Login dengan beberapa kolom kosong menghasilkan satu modal per submit.

Kegagalan memuat library ekspor sengaja disimulasikan saat pengujian: modal
Terjadi kesalahan tampil dan form ekspor tetap tersedia setelah pesan ditutup.
Desktop 1440×900 dan ponsel 390×600 diperiksa tanpa overflow panel/halaman atau
page error pada alur validasi yang diuji. Screenshot berada di `/evidence/feedback/`.

## 21 Desember 2026 — Rasio logo sidebar Next.js

Peringatan Image width/height direproduksi pada logo penuh: atribut tinggi
43.82 dibulatkan menjadi 44 oleh browser sementara lebar tetap 188. Dimensi
atribut gambar kini menggunakan ukuran intrinsik aset dalam integer. CSS
mempertahankan lebar tampilan 188px/40px dengan tinggi otomatis, serta menghapus
aturan ukuran duplikat dan override tinggi 44px. Rasio logo/ikon tetap terjaga
tanpa mengubah tinggi header atau token desain lokal pengguna.

Verifikasi: warning terdeteksi sebelum perubahan pada dev `localhost:3001`.
Setelah perbaikan, Chromium pada desktop 1440px dan ponsel 390px memeriksa
logo termuat, rasio intrinsik, lebar 188px/40px serta header 76px. Empat kali
toggle dan reload pada tiap viewport tidak menghasilkan warning ukuran Image
atau page error. Lint dan build dokumentasi lulus.

## 21 Desember 2026 — Ketebalan sidebar aktif

Teks menu utama sidebar aktif dan induk terbuka disamakan menjadi font-weight
500 seperti menu biasa, tanpa efek bold. Warna penanda aktif tetap digunakan.
Menu aktif pada flyout sidebar mengecil mengikuti ketebalan teks menu biasa.

## 21 Desember 2026 — Toolbar tanpa hitungan dan tooltip bersama

Teks `N dipilih` dihapus dari toolbar Data Guru; checkbox, warna pilihan dan
aturan edit/hapus/ekspor tetap bekerja. CSS hitungan yang tidak dipakai dibersihkan.

TooltipProvider dan stylesheet bersama dipasang di root. Keterangan native
`title` pada tombol diganti menjadi `data-ui-tooltip`; tombol/tautan berlabel
dan gambar dengan alt nonkosong juga mendapat tooltip yang sama. Atribut
aksesibilitas tetap dipertahankan. Sidebar tetap memakai tooltip miliknya.
Tooltip mendukung pointer dan fokus keyboard, penempatan dalam viewport,
portal di atas dialog, penutupan melalui interaksi/scroll/Escape serta cleanup.

Verifikasi: lint dan build frontend/Docusaurus lulus. Chromium memeriksa toolbar
tetap berukuran sama ketika 10 baris dipilih, checkbox tetap tercentang dan
ekspor tetap memilih 10 guru. Tooltip diuji melalui pointer/fokus keyboard,
asosiasi dan pembersihan `aria-describedby`, modal/penutupan Escape, resize,
scroll, gambar ber-alt, serta koeksistensi tooltip sidebar tanpa duplikasi.
Pada viewport 390×600 semua tooltip toolbar tetap di layar dan tooltip di tepi
bawah berpindah ke atas. Tap pada perangkat sentuh tidak meninggalkan tooltip.
Tidak ditemukan page error pada alur desktop yang diperiksa. Screenshot tabel
desktop/ponsel diperbarui dan bukti tooltip disimpan pada `/evidence/teachers/`.

## 21 Desember 2026 — Lebar dropdown aksi

Dropdown aksi guru diperkecil dari 196px menjadi 144px agar sebanding dengan
label Detail, Edit, Nonaktifkan/Aktifkan dan Hapus. Lebar dan perhitungan posisi
menggunakan nilai yang sama pada komponen, dengan batas tepi viewport 12px.

## 21 Desember 2026 — Ikon toolbar solid

Ikon impor, ekspor, edit, hapus dan penugasan pada toolbar Data Guru diganti
menjadi Font Awesome Solid lokal melalui komponen `Icon` dan sumber eksplisit
`fontawesome`. Ukuran tetap 16×16px; pola hover dan aksi tetap sama.

## 21 Desember 2026 — Hover toolbar yang selaras

Hover aksi umum pada toolbar Data Guru memakai latar hijau muda dan ikon hijau
tua, mengikuti pola latar terang/ikon berwarna pada Hapus. Hapus memakai merah
muda/merah sesuai fungsinya. Kondisi diam tetap transparan dengan ikon putih;
aturan perangkat sentuh, disabled dan fokus keyboard tetap digunakan.

## 21 Desember 2026 — Ukuran teks jabatan guru

Ukuran teks isi kolom Jabatan diperbesar dari 10px menjadi 12px melalui
`.teacher-jobs` pada `master-data.css` agar lebih mudah dibaca.

## 21 Desember 2026 — Keseragaman ikon dan hover toolbar guru

Lima ikon toolbar Data Guru memakai SVG outline lokal bersama pada ukuran
16×16px, viewBox 24px dan stroke 1.8. Tombol tetap 30×30px. Gaya putih permanen
pada tombol Hapus dihapus: kondisi diam memakai ikon putih/latar transparan
seperti tombol lain. Hover merah muda/merah hanya muncul pada perangkat dengan
dukungan hover dan tombol yang tidak disabled. Fokus keyboard memiliki outline
tersendiri. Aksi, modal dan aturan pilihan guru tetap memakai controller yang sama.

Verifikasi: lint dan build Docusaurus lulus. Chromium memeriksa lima SVG
16×16px dengan stroke 1.8, batas gambar setara dan posisi terpusat. Kondisi
diam, hover, pointer keluar, fokus keyboard dan kembali dari Batal pada dialog
hapus bekerja sesuai gaya baru. Pada perangkat sentuh, hover tidak tertinggal
setelah tap; halaman ponsel tidak mengalami overflow horizontal. Screenshot
tabel desktop/ponsel diperbarui dan toolbar diperiksa secara visual.

## 21 Desember 2026 — Label singkat aksi guru

Label dropdown aksi guru dipersingkat menjadi Detail, Edit, Nonaktifkan dan
Hapus. Untuk akun yang nonaktif, aksi status berlabel Aktifkan. Ikon dan
handler/modal tidak berubah. Panduan menu disesuaikan dengan label baru.

## 21 Desember 2026 — Menghapus penugasan dari aksi guru

Opsi Penugasan Wali Kelas dihapus dari dropdown aksi per guru sesuai arahan
pemisahan pengaturan penugasan ke menu Wali Kelas. Isi dropdown kini Lihat
Detail, Edit Guru, Aktifkan/Nonaktifkan Akun dan Hapus Guru. Panduan menu
diperbarui agar tidak lagi mengarahkan penugasan melalui dropdown tersebut.

## 21 Desember 2026 — Modal Data Guru dan footer penuh

Tombol impor, ekspor Excel dan penugasan Wali Kelas kini membuka modal dengan
alur frontend. ExcelJS 4.4.0 dimuat dinamis untuk template, validasi/pratinjau
impor dan unduhan ekspor lokal. Impor dibatasi 2 MB/100 baris, hanya menambah
guru baru setelah seluruh baris valid. Ekspor mendukung hasil filter, pilihan
baris atau semua guru, dengan sandi contoh sebagai opsi yang awalnya mati.

Penugasan contoh mendukung guru, kelas dan tahun ajaran, mencegah dua wali pada
kelas/tahun yang sama, menambah jabatan Wali Kelas dan tampil pada detail guru.
State tetap di memori dan direset saat reload/logout; belum ada backend.

Footer `FormDialog` dipisahkan dari body, sehingga border penuh ke sisi kiri
dan kanan seperti header. Seluruh modal guru mengikuti slot footer bersama;
tombol submit tetap terhubung ke form melalui atribut `form`. Body panjang
dapat digulir sementara header/footer tetap terlihat. Penutupan ditahan saat
berkas sedang diproses. Notifikasi hasil tetap memakai toast.

Verifikasi: lint, build frontend dan build Docusaurus lulus. Chromium memeriksa
sembilan jenis modal pada desktop 1440×900 dan ponsel 390×600: garis/footer sejajar
header sampai sisi panel, border 1px, footer tidak bergerak saat body digulir,
tombol submit di luar form tetap menyimpan, serta Tab/Escape dan konfirmasi reset.
Tidak ada overflow horizontal pada panel modal yang diperiksa.

Workbook diuji untuk template, impor valid/duplikat, format dan tanggal tidak
valid, panjang field, jabatan asing, rumus, ekstensi/ukuran, header hilang/duplikat,
lembar kosong dan batas baris. Alur produksi menguji template → impor → ekspor,
cakupan baris terpilih, opsi sandi, nol awal nomor HP, detail penugasan dan
reset saat reload. Konflik kelas/tahun dan tahun berbeda juga diperiksa.
Alur tersebut tidak menghasilkan page error, HTTP gagal atau request non-GET.
Screenshot modal desktop dan ponsel ditambahkan pada `/evidence/teachers/`.

## 21 Desember 2026 — Posisi reset sandi guru

Ikon reset sandi dipindahkan dari menu aksi baris ke samping ikon mata pada
kolom Password. Ikon panah melingkar memakai label aksesibel per nama guru dan
tooltip simulasi. Handler, dialog konfirmasi, pembatalan dan sandi contoh tetap
sama. Lebar minimum area password disesuaikan agar kedua ikon tidak menyempit.

Lint dan pemeriksaan Chromium pada desktop 1440px serta ponsel 390px lulus:
kedua ikon bersebelahan, Batal mempertahankan sandi contoh, konfirmasi mengubah
sandi guru yang dipilih, dan opsi reset tidak lagi ada di menu aksi.
Tidak ada overflow horizontal pada halaman. Screenshot tabel diperbarui.

## 21 Desember 2026 — Halaman Data Guru

Route `/guru/data` mengadopsi susunan Data Guru SI-MATSAMA: header, kontrol,
tabel biodata/jabatan/akun, aksi baris dan pagination. Sidebar serta pencarian
navbar membuka halaman nyata. Modul teachers mengelompokkan model, controller,
view dan komponen; provider dashboard mempertahankan perubahan saat navigasi
internal. Tersedia 12 guru contoh, pencarian/pengurutan, pilihan baris, tambah,
edit, detail, hapus dengan konfirmasi, status dan sandi contoh.

FormDialog, RowActionMenu dan Pagination menjadi komponen UI bersama. Aturan
identitas akun/guru memakai `utils/identity.js` agar tidak diduplikasi. Semua
radius memakai token yang ada, termasuk perubahan lokal pengguna. Dua ikon
pencarian/unggah yang belum tersedia disalin dari aset SI-MATSAMA.

Data dan akun hanya simulasi memori frontend. Impor/ekspor Excel dan penugasan
Wali Kelas menampilkan toast belum tersedia; tidak ada file yang diproses.
Backend, otorisasi, akun nyata, database dan hubungan guru ke profil pengguna
belum dibuat. Reload/logout mengembalikan data contoh.

Verifikasi: lint dan build frontend lulus. Pemeriksaan model mencakup fixture,
normalisasi, NIP/NIY duplikat, validasi identitas/email, filter dan pengurutan,
serta regresi validasi/ulang tahun Biodata. Chromium memeriksa desktop 1440×900
dan ponsel 390×844: navigasi sidebar/pencarian navbar, pagination/ukuran halaman,
pilihan lintas halaman dan checkbox parsial, kondisi kosong, tambah/edit/detail,
batal/hapus, status dan reset sandi contoh, navigasi internal, reload dan logout.
Fokus awal, perangkap Tab, tombol panah, Escape, pemulihan fokus serta posisi
popup pada tabel horizontal juga diperiksa. Tidak ada overflow horizontal pada
halaman; tabel memiliki scroll lokal. Alur desktop tidak menghasilkan page error,
HTTP gagal, request non-GET atau penyimpanan local/sessionStorage.
Build Docusaurus lulus. Screenshot disimpan pada `/evidence/teachers/`.

Build awal sempat berbagi `.next` dengan dev server lain pada port 3001,
menimbulkan kesalahan cache saat reload. `ARSIP_VERIFY_BUILD=1` kini memakai
`.next-verify` untuk build/start pemeriksaan, tanpa menghentikan server dev yang
sedang digunakan. Folder ini diabaikan Git/ESLint. Panduan menjalankan proyek
menjelaskan environment yang sama saat build dan start. Breadcrumb `/guru`
juga mendapat redirect ke `/guru/data` sehingga prefetch induk tidak lagi 404.

## 21 Desember 2026 — Jarak menu sidebar dan kartu akun

`.sidebar-navigation` pada `styles/layout/sidebar-grouped.css` mendapat margin
bawah 12px untuk ruang pemisah tetap sebelum kartu akun, serta padding bawah
16px untuk menu terakhir. Perubahan berlaku pada sidebar terbuka/mengecil dan
ponsel. Kartu akun tetap berada di luar scroll menu.

Verifikasi Chromium pada viewport pendek (1280×480 dan 390×480): ruang pemisah
tetap 12px saat sidebar terbuka dan 20px saat mengecil (termasuk margin kartu
yang sudah ada), pada scroll atas/tengah/bawah. Padding akhir 16px terpasang
dan kartu akun tetap di dalam viewport. Build Docusaurus lulus. Perubahan hanya
CSS; tidak ada perubahan alur aplikasi.

## 21 Desember 2026 — Informasi biodata dan ulang tahun

Kartu Biodata menampilkan foto/nama bersama, NIP / NIY dan tanggal lahir
berformat Indonesia; informasi kosong memakai `Belum diisi`. Detail username/role
tetap tersedia di kartu menu Profil. Komponen kartu bersama menerima children
agar markup utama tidak disalin.

Ucapan ulang tahun berwarna hijau lembut muncul berdasarkan bulan/tanggal lahir
tersimpan dan hari ini di Jakarta. Controller memeriksa tanggal saat mount,
tab kembali aktif dan setiap menit, dengan cleanup timer/listener. Tanggal kosong,
tidak valid atau masih di masa depan tidak memicu ucapan. Kelahiran 29 Februari
hanya dirayakan pada 29 Februari. Form dan penyimpanan sementara tetap sama;
tidak ada notifikasi server atau email.

Verifikasi: lint, build frontend dan Docusaurus lulus. Pemeriksaan model meliputi
ulang tahun/bukan ulang tahun, tanggal kosong/tidak valid/masa depan, format
Indonesia, 29 Februari serta batas tanggal Jakarta. Chromium dengan waktu
simulasi memeriksa ucapan muncul setelah tengah malam tanpa reload, draft tidak
mengubah kartu, simpan tanggal berbeda/kosong menghilangkan ucapan, serta kartu
Profil tetap menampilkan username/role. Tampilan desktop 1440×900 dan ponsel
390×844 tidak mengalami overflow horizontal; tidak ditemukan page error pada
alur desktop yang diperiksa. Tampilan ucapan juga diperiksa lewat screenshot.

## 21 Desember 2026 — Kartu profil pada Biodata

Halaman Biodata memakai kartu profil yang sama dengan menu Profil: foto/inisial,
nama, username dan role. Markup diekstrak ke `components/ProfileSummary.jsx`
agar kedua halaman memakai satu komponen. Grid/CSS akun bersama menempatkan
kartu di kiri form pada desktop dan di atas form pada ponsel, dengan token
radius yang sudah ada. Data berasal dari `AccountProvider`; perubahan yang
disimpan pada salah satu halaman langsung tersedia di halaman lainnya.
Pratinjau pilih/hapus foto pada form Profil tetap dipertahankan melalui slot avatar.
Penyimpanan tetap sementara di frontend.

Verifikasi: lint, build frontend dan build dokumentasi lulus. Chromium memeriksa
sinkronisasi nama setelah simpan, username/foto dari Profil ke Biodata, draft
yang belum disimpan, hapus foto dan pembatalannya. Kartu berada di kiri form
pada desktop 1440×900 dan di atasnya pada ponsel 390×844, tanpa overflow
horizontal atau page error pada alur tersebut. Backend tidak diuji karena
belum diimplementasikan.

## 21 Desember 2026 — Biodata Diri

Dropdown akun mendapat menu `/biodata` dengan ikon outline dan pencarian navbar.
Form guru berisi nama lengkap, NIP / NIY, tempat/tanggal lahir, jenis kelamin
dan nomor HP. Nama memakai sumber yang sama dengan Profil/navbar/sidebar.
Model dan controller baru menangani normalisasi, validasi, simpan/batal;
view memakai CSS akun bersama serta radius kartu 20px. Penyimpanan menambahkan
aktivitas `Biodata diri diperbarui` ke kategori Profil.

Menu tersedia juga pada Admin contoh untuk peninjauan. Belum ada pembatasan
peran guru, autentikasi nyata, API atau database. Biodata hanya di memori provider
dan direset saat reload/logout; password dan pengaturan akun tetap terpisah.

Pemeriksaan: lint dan build frontend lulus. Chromium memeriksa navigasi menu,
validasi nomor HP, simpan/batal, sinkronisasi nama, catatan aktivitas, pencarian
navbar, state saat navigasi internal, reset saat reload, radius 20px dan tidak
ada overflow horizontal pada desktop 1440×900 serta ponsel 390×844.
Tidak ditemukan page error pada alur tersebut. Build Docusaurus lulus;
pengujian ini tidak memverifikasi akun guru atau penyimpanan server nyata.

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

## Avatar default navbar lebih terlihat

Avatar inisial navbar/dropdown akun memakai hijau muda #d3eadc dan inisial
hijau tua #075443 dengan garis dalam tipis. Selector khusus memperbaiki
tumpang tindih dengan style avatar bersama yang sebelumnya menjadikan latar
putih. Foto unggahan tetap tampil seperti sebelumnya.
