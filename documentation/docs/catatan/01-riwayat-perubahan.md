---
title: 01. Riwayat perubahan dan verifikasi
sidebar_position: 1
---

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
