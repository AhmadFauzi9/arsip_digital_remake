---
title: 15. Responsivitas aplikasi
sidebar_position: 15
---

DataToolbar juga mendukung halaman tanpa pencarian tabel, misalnya Berkas Siswa
yang memakai pencarian navbar. Atribut `data-has-search` mengatur susunan dua area
filter/aksi dan pengukuran tidak mencadangkan 180px untuk input yang tidak ada.
Panel filter dan kebab tetap memakai komponen bersama.

## Input file pada Edit Terpilih

Untuk modal sekarang maupun menu berikutnya, input file native pada editor
pilihan memakai `className="ui-archive-edit-file"`. Style bersama berada di
`styles/master-data.css`: padding luar **2px pada setiap sisi**, tinggi mengikuti
isi, dan tombol Choose File tidak terpotong. Jangan menulis ulang padding di
CSS fitur. Radius tetap mengikuti token input. Contoh pemakai: Edit Terpilih
SKL dan Ijazah. Pemilih kustom dengan input transparan/overlay tetap mengikuti
pembungkusnya agar area klik tidak berubah; aturan ini tidak menargetkannya.

## Perilaku tampilan

Panel sempit DataToolbar menyusun seluruh kontrol dua kolom secara otomatis,
termasuk tahun dan isian keterangan. Tidak diperlukan modifier pasangan pada
halaman baru. DataToolbar menghitung kontrol selain tombol reset; bila jumlah
ganjil, kontrol terakhir memenuhi satu baris. Reset tidak ikut hitungan dan
tetap kontrol terpisah. Enam kontrol Arsip Ijazah tersusun jumlah/urutan,
tingkat/bagian, tahun/keterangan; Raport STS/Semester menjadi jumlah/urutan,
tingkat/bagian, semester/tahun. Label kosong Semester tetap singkat. Ukuran
font, panah dan focus memakai token bersama. data-filter-wide/year lama tetap
diterima sebagai class tetapi tidak memaksa span penuh pada panel ponsel.

- Filter tidak memakai geser horizontal. Lebar jumlah baris, urutan, tingkat,
  bagian dan tahun dipadatkan dari aturan bersama. Pada kartu sampai 600px,
  ikon filter membuka panel selebar maksimal 280px. Pencarian berada di antara
  filter dan kebab pada kartu sampai 600px; pada kartu lebih lebar, pencarian
  sejajar dengan filter selama tersedia minimal 180px untuk pencarian. Jika
  filter padat, pencarian menjadi baris kedua. Menu kebab dibatasi 164px.
- Opsi filter sampai layar 1024px memakai daftar khusus berfont Rubik 12px
  normal agar tidak membesar mengikuti popup bawaan perangkat. Jumlah baris di
  footer juga memakai kontrol yang sama; dropdown form lain tetap sebagaimana
  komponennya. Desktop lebih lebar tetap memakai select native.
- Navbar ponsel sampai 640px menampilkan logo dan ikon kaca pembesar. Tekan ikon
  untuk membuka modal Cari Halaman dengan fokus langsung pada input dan hasil
  navigasi. Enter membuka hasil pertama; klik hasil, silang atau Escape menutup.
  Pencarian ini mencari menu/halaman, belum isi arsip atau data siswa.
- Toolbar ikon berubah menjadi menu kebab pada kartu sampai 820px atau layar
  sampai 640px. Isi/urutan aksi dan validasinya tetap sama. Master Kelas/Tahun
  Ajaran tetap memakai tombol ikon langsung pada kolom Aksi sesuai ketentuan.
- Tambah Guru/Master Jabatan/Kelas/Tahun Ajaran berada di kanan header halaman,
  dengan ikon plus pada ponsel. Tambah master membuka modal, bukan form inline.
- Sidebar ponsel berada di atas navbar dengan tombol tutup, backdrop, scroll
  internal dan footer akun. Konten belakang tidak bisa diklik/di-Tab saat terbuka.
  Lebarnya 256px pada layar sampai 640px; tablet tetap 280px. Logo navbar ponsel
  memakai lebar responsif 104–140px agar sedikit lebih jelas.
- Kartu grafik dashboard, kolom Profil, Periode Akademik, kelompok Master
  Kelas dan Hak Akses mengikuti lebar konten yang tersedia, termasuk saat
  sidebar desktop terbuka. Form biodata/password turun kolom sesuai ruang panel.
- Judul/badge dapat membungkus dengan wajar. Modal dibatasi tinggi viewport,
  isi bergulir dan footer tetap tersedia, termasuk orientasi mendatar. Padding
  footer memperhitungkan safe area ponsel.
- Tabel dengan banyak kolom dan tabel edit massal tetap bergulir lokal di
  container tabel. Ini berbeda dari area filter; halaman tidak ikut melebar.
  Tampilan login desktop tetap mengikuti SI-MATSAMA; versi sempit memakai
  tata letak satu kolom yang sudah ada.

## Sumber aturan

| Bagian | Sumber |
| --- | --- |
| Filter/panel dan container data-panel | components/ui/DataToolbar.jsx, styles/master-data.css |
| Tambah pada header | components/ui/PageAddButton.jsx, page-heading.css |
| Pencarian navbar | modules/shell/views/NavbarSearch.jsx, controllers/useNavbarSearch.js |
| Toolbar desktop/kebab | components/ui/ActionToolbar.jsx, RowActionMenu.jsx dan CSS bersama |
| Status sidebar desktop/ponsel | modules/shell/controllers/ShellProvider.jsx |
| Fokus drawer dan scroll lock | useSidebarController.js, utils/scrollLock.js |
| Drawer di atas navbar | styles/layout/sidebar-grouped.css |
| Kolom kartu sesuai ruang | account.css, access.css, master-settings.css, dashboard-overview.css |
| Modal dan heading | components/form-dialog.css, page-heading.css |

Tema modal mengecualikan `#sidebar` meskipun drawer memiliki role dialog, agar
ukuran label/ikon navigasi tetap memakai style sidebar. Peralihan ke mode ponsel
tidak menganimasikan margin konten, sehingga tidak ada konten yang sesaat
terjepit oleh sisa lebar sidebar desktop.

Container queries dipakai agar perubahan ukuran karena sidebar ikut ditangani,
tanpa menyalin logika ukuran layar ke tiap view. CSS fitur tetap memakai token
radius/fokus/palet bersama. Tidak ada perubahan backend atau penyimpanan data.

## Pemeriksaan dan batasnya

Periksa login, dashboard, profil, aktivitas akun, keamanan akun, Data Guru,
Wali Kelas, Master Jabatan, Riwayat Penugasan, Master Kelas/Tahun dan Hak Akses.
Gunakan lebar 320, 360, 390, 430, 600, 768, 820, 1024, 1280, 1440 dan 1920px,
serta orientasi mendatar 844 × 390. Pastikan kontrol filter tidak melampaui
container dan tidak memiliki scroll horizontal, tabel hanya bergulir lokal,
serta pencarian/filter/pilihan tidak hilang karena resize.

Uji kebab dengan mouse/keyboard: urutan aksi sama, Escape/klik luar menutup,
aksi tetap menjalankan modal/validasi fitur. Periksa drawer dapat ditutup melalui
seluruh jalur, logo tidak tertutup navbar, fokus tidak keluar ke belakang,
dan scroll kembali normal setelah navigasi atau pergantian ukuran layar.

Uji modal tambah/detail/edit/import/export/hapus dan edit massal pada ukuran
ponsel, tablet serta mendatar. Cakupan dan hasil aktual dicatat pada changelog.
Pemeriksaan browser memakai Chrome headless dengan ukuran viewport simulasi;
perilaku keyboard layar dan safe area perangkat fisik tetap perlu pemeriksaan
langsung pada perangkat. Menu yang belum diimplementasikan tetap placeholder.

## Ukuran ikon header pada ponsel

Pada viewport sampai 640px, page-heading.css bersama hanya mengecilkan simbol
ikon header dari 20px menjadi 18px. Kotak/background hijau tetap 34px, dengan
radius dan bayangan semula. Ikon
gambar pada pembungkus header menjadi 20px. Aturan mencakup simatsama-page-icon,
ijazah-page-icon, overview-home-icon dashboard serta pembungkus w-10 lama di
dalam data-page-heading=ijazah. Ukuran SVG outline pada header akun juga mengikuti
18px, termasuk jika komponennya memiliki ukuran inline.
Desktop/tablet di atas 640px tetap 34px/20px. Ukuran teks judul, badge kategori,
ikon navbar/sidebar, tombol tambah, toolbar dan ikon di modal tidak diubah.
Menu baru memakai marker dan style bersama agar otomatis mengikuti aturan.

## Filter tanpa aksi massal

DataToolbar menerima actions kosong tanpa menampilkan grup/kebab kosong. Pengukuran memperhitungkan lebar nol dan hanya mengamati elemen aksi bila ada; pencarian mengisi kolom kedua pada ponsel. Mata Pelajaran memakai pola ini karena aksinya per baris dan Tambah berada di header.

## Filter Kelas dan Bagian bersama

Semua filter kelas/rombel pada menu sekarang dan berikutnya memakai
components/ui/ClassSectionFilters.jsx. Komponen menampilkan dua FilterSelect
sejajar: Kelas (7/8/9 yang tersedia pada sumber kelas) dan Bagian. Label seragam
Kelas/Bagian, bukan Tingkat atau satu daftar VII A/VII B. Bagian disabled sebelum
Kelas dipilih, opsinya hanya bagian milik kelas terpilih, dan selalu dikosongkan
saat memilih/mengosongkan Kelas. Tanpa Bagian berarti semua bagian tingkat itu.

Props: classes berisi record master `{id,name}` atau nama historis; grade dan
section adalah value terkontrol; onChange menerima `{grade,section}` sekaligus.
context opsional memberi label Kelas masuk/Bagian masuk atau Kelas keluar/Bagian
keluar pada Kleper. disabled mengunci kedua kontrol bila konteks memerlukannya.
Komponen tidak membaca provider, API atau routing. State tetap pada controller.

Contoh pemakaian di dalam DataToolbar:

```jsx
<ClassSectionFilters
  classes={master.classes}
  grade={filters.grade}
  section={filters.section}
  onChange={next => changeClassFilter(next)}
/>
```

DataToolbar membaca filterControlCount=2 pada komponen ini. Markup pasangan
berupa fragment tanpa wrapper; pengukuran lebar tetap melihat dua kontrol DOM
langsung. Hitungan genap/ganjil dan grid dua kolom ponsel tetap benar. Jangan
mengganti pasangan dengan wrapper atau menyalin CSS filter ke fitur. Letakkan
pasangan setelah jumlah kontrol genap agar Kelas dan Bagian tetap satu baris
pada grid ponsel: misalnya jumlah baris/urutan lalu Kelas/Bagian. Guru Mapel
memakai jumlah baris/mapel lalu pasangan; Setor Nilai memakai jumlah baris/status
atau penugasan lalu pasangan. Kleper menempatkan dua pasangan berurutan, baru
kedua tahun, agar kelas keluar dan bagiannya tidak terpisah baris.

utils/classFilters.js memakai assignmentClassParts yang sama untuk nama angka
atau Romawi. classFilterOptions membentuk opsi dari sumber; changeClassFilter
menghapus Bagian saat Kelas berganti; matchesClassFilter/matchesClassId dan
matchingClassIds dipakai model/controller untuk pencocokan. Kelas di dalam
record tetap ID/nama aslinya, tidak diubah menjadi angka filter.

Cakupan: Data Siswa, Guru Mapel, Wali Kelas, Setor Nilai, Berkas Siswa beserta
Arsip Tersimpan/Sampah/route tingkat, Raport Semester/STS, Ijazah/Trash, SKL, Leger Nilai dan
Kleper (pasangan masuk serta keluar terpisah). Sumber kelas historis pada
Kleper/Berkas ikut dibaca agar snapshot tidak hilang dari pilihan. Setor Nilai
membatasi sumber pilihan sesuai penugasan/peran yang diizinkan.

Pilihan kelas dalam form Tambah/Edit, penugasan dan template impor merupakan
input hubungan ID, bukan filter tabel; tidak dipecah oleh aturan ini. Menu yang
tidak mempunyai filter kelas (misalnya Alumni, Log Upload, Master Kelas) tidak
ditambahi filter baru.

Setiap perubahan pasangan mengembalikan pagination ke awal. Ekspor/cetak tetap
mengikuti hasil filter fitur. Guru Mapel memfilter pasangan tugas yang sama
(termasuk mapel terpilih), bukan mencocokkan kelas pada tugas berbeda. Pilihan
No. Absen di Data Siswa dan workflow penetapan Alumni tetap dipertahankan.

Pemeriksaan model/inventaris: node frontend/scripts/verify-class-filters.mjs.
Periksa browser pada seluruh route berbagi view, termasuk data kosong, bagian
yang berbeda per tingkat, reset, ekspor serta panel dua kolom pada layar sempit.
Hasil aktual dicatat di riwayat perubahan.
