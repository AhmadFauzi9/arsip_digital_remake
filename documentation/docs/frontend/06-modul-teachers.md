---
title: 06. Modul teachers
sidebar_position: 6
---

## Acuan tampilan dan batas adopsi

Halaman dan komponen Data Guru SI-MATSAMA di WSL dibaca sebagai acuan:

- `frontend/src/app/(dashboard)/guru/data/page.jsx`.
- `components/teachers/TeacherCreateButton.jsx`, `TeacherEditDialog.jsx`,
  `TeacherAccountCells.jsx`, `TeacherAccessControls.jsx`, `TeacherExcelActions.jsx`.
- `styles/guru-data.css`.

Susunan header, kontrol, tabel, baris berselang, toolbar hijau dan menu aksi
diadaptasi ke shell proyek baru. Tabel kini sembilan kolom tanpa Jabatan;
warna header/baris mengikuti token tabel bersama, bukan palet khusus Data Guru.
Komponen sumber yang bergantung API, izin, akun, master jabatan dan operasi
server tidak disalin. Ikon `search-svgrepo-com.svg` dan `upload.svg` disalin dari
aset sumber karena pemetaan ikon lokal sudah mengacu pada kedua berkas itu.
Ini adaptasi frontend, bukan klaim salinan identik seluruh perilaku sumber.

Ikon toolbar memakai Font Awesome Solid lokal melalui `Icon` dengan
`source="fontawesome"`, pada ukuran 16×16px agar ukuran/varian konsisten.
Pilihan sumber eksplisit mencegah pemetaan otomatis ke Regular atau SVG outline.
Tombol Hapus sebelumnya
memiliki latar putih sebagai gaya default; kini semua tombol berlatar transparan
dengan ikon putih saat diam. Warna merah muda/merah Hapus hanya pada hover
perangkat yang mendukung hover, dengan indikator outline untuk fokus keyboard.
Aturan hover mengecualikan tombol disabled dan tidak meninggalkan hover semu
pada perangkat sentuh. Ukuran tombol tetap 30×30px.

## MVC dan komponen bersama

`PageSizeSelect` dipakai bersama pada toolbar dan footer melalui `Pagination`.
Kedua posisi menerima state `pageSize`, konstanta opsi dan handler yang sama;
perubahan dari salah satunya langsung tersinkron serta kembali ke halaman satu.
Data Guru memakai 5/10/25/50/Semua, Wali Kelas memakai 10/25/50/100.
Footer menempatkan pilihan di samping ringkasan jumlah data, dengan tampilan
yang sama seperti pemilih di atas. CSS pemilih ada di
`styles/components/page-size-select.css`; tetap tersedia saat hasil kosong.

Jumlah baris terpilih tidak ditampilkan sebagai teks pada toolbar. State pilihan
tetap digunakan pada checkbox, edit/hapus dan cakupan ekspor. Keterangan tombol
toolbar memakai `data-ui-tooltip`, diproses oleh TooltipProvider bersama di root;
`aria-label` tetap menjadi nama aksesibel. Tidak ada tooltip native `title`
yang bertumpuk dengan tooltip baru. Lihat [tooltip bersama](07-tooltip-bersama.md).

Hover tombol toolbar memakai pola latar terang dan ikon berwarna: Impor biru,
Ekspor hijau, Edit kuning keemasan, Hapus merah dan Penugasan ungu. Atribut
`data-action` memilih custom property `--action-hover-bg`/`--action-hover-color`
di `master-data.css`; satu aturan hover dipakai bersama sehingga urutan tombol
tidak menentukan warna. Ukuran, radius, kondisi diam dan indikator fokus keyboard
sama; hover hanya aktif pada perangkat yang mendukungnya.

Data Guru menampilkan biodata dan akun tanpa kolom Jabatan. Form biodata tambah/
edit memakai konfigurasi yang sama; Tambah memiliki bagian Penugasan Awal
opsional. Detail membaca wali/koordinator tahun aktif dari provider yang sama,
tanpa pilihan tahun atau tautan Kelola. Riwayat lintas tahun memiliki halaman
tersendiri: [modul Riwayat Penugasan](14-riwayat-penugasan.md).
Edit biodata tidak mengubah penugasan. Template memiliki lembar Penugasan Awal
terpisah; kolom Jabatan lama pada biodata diabaikan. Ekspor tetap biodata/akun.
Alur dan validasi: [penugasan awal guru](13-penugasan-awal-guru.md).
Field jabatans internal dipertahankan untuk kompatibilitas relasi wali lama,
bukan sebagai sumber penugasan Master Jabatan atau input biodata.

| File | Tanggung jawab |
| --- | --- |
| `app/(dashboard)/guru/data/page.jsx` | Route tipis melalui `@/modules/teachers` |
| `app/(dashboard)/guru/page.jsx` | Redirect `/guru` ke `/guru/data` agar breadcrumb induk tetap valid |
| `modules/teachers/index.js` | Ekspor publik view dan provider |
| `models/teachers.js` | Fixture, field, katalog jabatan contoh, normalisasi, validasi dan filter/sort |
| `models/teacherWorkbook.js` | Skema Excel, baca/tulis workbook dan validasi rencana impor |
| `models/teacherAssignment.js` | Validasi pilihan master terkini dan konflik penugasan |
| `controllers/TeachersProvider.jsx` | Satu sumber daftar guru; tambah/edit/hapus dan status/sandi contoh |
| `controllers/useTeachersController.js` | Draft/dialog, filter, pilihan lintas halaman, pagination dan feedback |
| `components/TeacherTable.jsx` | Tabel, checkbox, sandi/status contoh dan aksi baris |
| `components/TeacherDialogs.jsx` | Form tambah/edit bersama, detail dan konfirmasi |
| `controllers/useTeacherImportController.js` | File, busy state, template, rencana validasi dan pembatalan saat unmount |
| `controllers/useTeacherExportController.js` | Cakupan, nama berkas, opsi sandi dan unduhan lokal |
| `controllers/useTeacherAssignmentController.js` | Draft penugasan guru/kelas/tahun dan isian awal |
| `components/TeacherImportDialog.jsx`, `TeacherExportDialog.jsx`, `TeacherAssignmentDialog.jsx` | Modal impor, ekspor dan penugasan |
| `views/TeachersView.jsx` | Komposisi header, toolbar, tabel, pagination dan dialog |
| `components/ui/FormDialog.jsx` | Header/body/footer terpisah, fokus awal, Tab trap, Escape, pemulihan fokus dan scroll body |
| `utils/download.js` | Unduhan workbook Blob, nama berkas dan pencabutan URL sementara |
| `components/ui/RowActionMenu.jsx` | Menu portal, penempatan dalam viewport, keyboard dan klik luar |
| `components/ui/Pagination.jsx` | Pagination terkendali, maksimal lima tombol nomor |
| `utils/identity.js` | Tanggal Jakarta dan validasi nama/tanggal/jenis kelamin/nomor HP bersama form Biodata |
| `styles/master-data.css` | Kontrol/kartu/tabel/form master serta detail guru yang terisolasi |

`TeachersProvider` dipasang di layout dashboard, di bawah AccountProvider/MasterDataProvider dan
di atas shell. Navigasi internal mempertahankan state; meninggalkan layout
melalui logout atau reload membuat state baru. Provider tidak mengimpor shell
atau modul account. `models/biodata.js` mengekspor ulang utilitas identitas agar
controller akun tetap memakai API yang sama setelah aturan dipakai bersama.

Radius kartu, panel, kontrol dan menu memakai token desain; nilai perubahan
lokal pengguna pada token tidak ditimpa. Dialog tidak memakai style login.
Menu aksi dirender melalui portal agar tidak terpotong overflow tabel.
Lebar menu aksi dipadatkan menjadi 144px mengikuti label singkat. Nilai lebar
berasal dari `RowActionMenu.jsx` dan dipakai juga pada perhitungan posisi;
pada viewport lebih sempit, lebar dibatasi agar tetap berjarak 12px dari sisi layar.
Listener scroll menu dipasang setelah frame pembukaan dan fokus tidak menggulir
halaman. Ini mencegah popup langsung tertutup ketika browser terlebih dahulu
menggulir tabel horizontal untuk memperlihatkan tombol aksi pada ponsel.
Pencarian/sort/ukuran halaman mereset pilihan dan pagination; pemilihan semua
hanya berlaku pada baris halaman aktif. Hapus/penyaringan menjepit halaman
aktif agar tidak melampaui jumlah halaman yang tersedia.

## Kondisi pratinjau

Katalog jabatan dan 12 guru bersifat contoh lokal. Akun contoh hanya berisi
username, status dan teks sandi untuk menilai workflow; tidak menghasilkan
secret atau menjalankan autentikasi. Reset/status/hapus selalu melalui
konfirmasi. Reset dibuka melalui ikon panah melingkar di samping ikon mata pada
kolom Password, memakai handler dialog yang sama. Reset tidak lagi berada di
menu aksi baris. Impor/ekspor Excel dan penugasan kini mempunyai modal dan
alur lokal yang bekerja. Tidak ada API, database atau browser persistence.
Data master belum dihubungkan dengan biodata pengguna Admin saat ini.

Menu aksi per baris memakai label singkat: Detail, Edit, Aktifkan/Nonaktifkan
dan Hapus. Penugasan Wali Kelas dikeluarkan dari menu aksi tersebut.

## Modal, Excel dan penugasan

Hasil sukses memakai toast beranimasi, sedangkan validasi/error memakai modal
bersama melalui `useFeedback`. Contohnya memilih nol/lebih dari satu guru,
NIP duplikat, isian wajib, format file dan kegagalan ekspor. Modal pesan berada
di atas form dan menutup tanpa membuang draft. Aturan:
[pesan dan notifikasi](08-pesan-dan-notifikasi.md).

`FormDialog` menerima slot `footer`, sehingga garis atas footer memakai lebar
panel yang sama dengan garis bawah header. Body saja yang digulir; header/footer
tidak menyusut. Form pada body dan tombol submit di footer dihubungkan dengan
`useId` serta atribut HTML `form`. Semua modal guru memakai pola yang sama.
`closeDisabled` menahan penutupan selama pembacaan/penulisan berkas berlangsung.

[ExcelJS 4.4.0](https://github.com/exceljs/exceljs) dipatok di paket/lockfile dan
diimpor dinamis ketika membaca/menulis workbook. API browser `xlsx.load` dan
`xlsx.writeBuffer` dipakai tanpa request unggah. Berkas dibatasi `.xlsx`, 2 MB,
100 baris biodata dan 500 baris Penugasan Awal. Header wajib, duplikat header, rumus,
nilai tanggal/identitas dan NIP duplikat antarbaris/existing
divalidasi. Seluruh rencana harus valid sebelum provider menambah semua baris
sekaligus, tanpa menimpa guru existing. Ekspor menawarkan cakupan terpilih,
hasil filter atau semua; sandi contoh hanya disertakan jika dicentang.
Template mempunyai lembar Data Guru, Penugasan Awal, Referensi serta Petunjuk.
File lama tanpa lembar penugasan tetap diterima sebagai biodata saja. Nilai identitas dan
nomor HP ditulis sebagai teks agar nol awal dipertahankan.

MasterDataProvider menyimpan penugasan contoh berdasarkan guru/tahun/kelas;
TeachersProvider memakai state bersama tersebut.
Validasi mencegah dua guru untuk satu kelas pada tahun yang sama. Simpan
mengganti kelas guru pada tahun terkait dan menambahkan jabatan Wali Kelas;
jabatan tersebut dipertahankan selama ada penugasan. Hapus guru membersihkan
penugasannya. Katalog kelas/tahun belum terhubung ke master backend.

## Verifikasi

Jalankan lint/build frontend serta build Docusaurus. Periksa pembukaan sidebar
dan pencarian navbar, filter, urutan, pagination, checkbox parsial, tambah/edit,
validasi duplikat, detail, status/sandi contoh, hapus Batal/OK, navigasi internal,
reload/logout, fokus dialog, serta overflow lokal tabel pada ponsel.
Hasil aktual dicatat pada riwayat perubahan.

Bukti tampilan: [desktop](/evidence/teachers/data-guru-desktop.png),
[ponsel](/evidence/teachers/data-guru-mobile.png) dan
[form tambah](/evidence/teachers/tambah-guru-desktop.png).
Modal tambahan: [impor](/evidence/teachers/impor-guru-desktop.png),
[ekspor](/evidence/teachers/ekspor-guru-desktop.png),
[penugasan](/evidence/teachers/penugasan-wali-desktop.png), serta
[form pada ponsel pendek](/evidence/teachers/tambah-guru-mobile.png).

Panduan pengguna: [Data Guru](../panduan-menu/07-data-guru.md).

## Sumber kelas dan tahun

Daftar hardcode tahun/kelas penugasan diganti dengan `useMasterData` dari
modul master. State penugasan dimiliki MasterDataProvider agar perlindungan
edit/hapus master memakai referensi yang sama. TeachersProvider tetap
memperbarui jabatan Wali Kelas dan membersihkan penugasan saat guru dihapus.
Lihat [modul master](09-modul-master.md) untuk detail dependensi.

## Edit beberapa guru

`selectedAction("edit")` pada useTeachersController menerima minimal satu ID
guru. Satu pilihan memakai form tunggal; beberapa pilihan memakai bulkDrafts
dan TeacherBulkEditDialog. Modal lebar 1080px menampilkan tabel input satu guru
per baris, header sticky dan area gulir horizontal/vertikal lokal. TeacherFieldInput
serta TEACHER_EDIT_FIELDS dipakai bersama oleh tambah/edit tunggal dan tabel
massal untuk menjaga jenis input, tanggal, batas panjang dan tombol silang.
Pilihan lintas halaman diambil dari seluruh teachers, bukan halaman yang terlihat.

Pola layout dibaca langsung dari sumber SI-MATSAMA WSL:
`/home/jipau/arsip-digital/frontend/src/components/arsip_ijazah/EditModal.jsx`
(cabang bulk edit) dan `styles/components/modal-theme.css` (lebar modal bulk).
Ini adopsi pola tabel input, bukan klaim kesamaan piksel aplikasi sumber berjalan.
Field disesuaikan dengan biodata guru dan tema remake; pemanggilan API tidak disalin.
bulkInvalidId menandai/menggulir baris yang gagal validasi. Form memakai noValidate
agar validasi seluruh baris memakai model dan modal pesan, termasuk kolom di luar
area tampilan. Simpan/Batal tetap di footer tetap komponen FormDialog bersama.

TeachersProvider.editTeachers memanggil model planTeacherEdits untuk memeriksa
seluruh kandidat akhir sebelum satu mutasi state. Duplikat NIP diperiksa terhadap
hasil akhir, sehingga pertukaran NIP antarguru terpilih valid jika hasilnya unik.
Kesalahan mengembalikan issue/invalidId, mempertahankan seluruh draft dan tidak
menyimpan sebagian. Username/status/sandi serta hubungan penugasan dipertahankan;
syncAssignmentJobs menjaga jabatan Wali Kelas yang masih dirujuk penugasan.

## Isian terkunci dan Edit Wali Kelas

useWaliKelasController.openForm selalu memakai kind edit dan kelas dari row,
termasuk saat assignment kosong. WaliKelasDialog tidak lagi memiliki dropdown
pemilih kelas/cabang create. Saat save, className diambil dari dialog.row untuk
menjaga target kelas, bukan dari nilai draft yang dapat berubah.

ClearableInput menerjemahkan readOnly atau disabled menjadi disabled native.
Kontrol terkunci tidak menerima fokus pointer/Tab, tidak menampilkan tombol
penghapus maupun kursor teks. Wrapper data-locked dan aturan global disabled
di design-tokens.css menyamakan cursor not-allowed. Nilai diambil dari state;
jangan mengandalkan FormData untuk field disabled.

Informasi permanen pada form edit berupa teks. NIP/HP pada kartu guru Wali Kelas
dan tahun Master Jabatan memakai StaticField bersama (dl/dt/dd); kelas/tahun Wali
Kelas memakai prop subtitle opsional FormDialog di header, terhubung melalui
aria-describedby. FormDialog tanpa subtitle tetap memakai susunan header lama.
Kartu guru menempatkan avatar/nama di atas pemisah dan identitas dua kolom;
warna/radius mengikuti tema yang ada. Identitas diperbarui dari draftTeacher saat guru dipilih, dengan
placeholder — jika belum tersedia. Disabled tetap untuk kontrol yang sementara
tidak tersedia. CSS static-field.css memakai token label/gap/inset bersama.

## Halaman Wali Kelas

Route `/wali-kelas` merender `WaliKelasView` melalui ekspor publik teachers;
`/guru/wali-kelas` mengarah ke route tersebut. Source SI-MATSAMA
`app/(dashboard)/wali-kelas/page.jsx` dan `WaliAssignmentPanel.jsx` diperiksa
sebagai acuan alur per kelas/tahun. Frontend baru memakai tema hijau, tabel
ringkas, radius token, header bersama 20px dan InfoHint untuk penjelasan.
Tidak ada API atau fitur legacy sumber yang disalin.

- `models/waliKelas.js`: menggabungkan master kelas, guru dan penugasan per tahun;
  filter pencarian/tingkat/bagian dan urutan tanpa menduplikasi guru atau kelas.
- `controllers/useWaliKelasController.js`: tahun aktif awal, filter, pagination,
  draft dan aksi modal. Guru nonaktif atau yang memegang kelas lain pada tahun
  yang sama tidak tersedia untuk penugasan baru.
- `components/WaliKelasTable.jsx`: checkbox kelas, guru/NIP/HP, username/sandi dan aksi.
- `components/WaliKelasDialog.jsx`: tambah/edit, detail serta konfirmasi hapus.
- `styles/wali-kelas.css`: header mint, avatar dan form/table responsif.

Validasi penugasan kini dipanggil pada mutasi `TeachersProvider.saveAssignment`,
bukan disalin pada setiap controller. `validateAssignment` menerima opsi
`replaceClass` untuk penggantian wali di kelas yang diedit, serta `allowMove`
untuk alur pintasan Data Guru yang mengubah kelas milik seorang guru. Halaman
Wali Kelas menggunakan `allowMove: false` agar tidak memindahkan guru dari
kelas lain secara diam-diam. Akun nonaktif hanya boleh dipertahankan pada
penugasannya yang sudah ada.

Helper murni `utils/assignments.js` dipakai MasterDataProvider dan TeachersProvider
untuk upsert unik berdasarkan kelas/tahun sekaligus guru/tahun, serta hapus
berdasarkan kelas/tahun. Penggantian menghapus relasi wali sebelumnya di kelas
itu; penugasan tahun lain dipertahankan. `syncAssignmentJobs` menambahkan tag
Wali Kelas otomatis dengan penanda internal `assignmentWaliRole`. Tag otomatis
dilepas jika seluruh penugasan guru habis; tag manual dan jabatan lain tidak
dihapus. Hapus guru tetap membersihkan seluruh penugasan guru tersebut.

FormDialog, ClearableInput, Avatar, Pagination, Icon, InfoHint dan useFeedback
dipakai ulang. Tidak ada provider/fixture penugasan tambahan. Katalog hak akses
menandai Wali Kelas sebagai halaman tersedia; otorisasi tetap pratinjau.
Panduan: [Wali Kelas](../panduan-menu/11-wali-kelas.md).

## Sel akun dan aksi bersama Data Guru/Wali Kelas

`TeacherPasswordCell` menyatukan sandi tersamar, tombol mata dan reset.
TeacherAccountCells dipakai Data Guru/Wali Kelas untuk kedua sel akun. Keduanya
mengambil teacher.username/passwordPreview dari objek guru yang sama; buildWaliRows
melakukan join teacherId, tanpa menyalin akun ke penugasan. Akun nonaktif
mengosongkan dua sel dan kontrol sandi pada kedua menu. Tanpa guru ditampilkan —.
`useTeacherAccountActions` menyatukan visibilitas lokal serta mutasi status/reset
melalui TeachersProvider. `TeacherAccountDialog` dipakai kedua halaman untuk
konfirmasi akun. Nilai reset contoh berada pada konstanta TEACHER_RESET_PASSWORD
di model teachers. Tampilan dan perilaku Data Guru dipertahankan.

Wali Kelas menampilkan Username/Password dari akun guru bersama. Kolom Aksi
memakai RowActionMenu bersama, berisi Edit dan Hapus seperti dropdown Data Guru.
Komponen dan CSS EditDeleteActions lama dihapus karena tidak dipakai.
Toolbar Wali Kelas tidak memuat Tambah,
hanya Edit massal, Impor, Ekspor dan Hapus. Cabang create toolbar di controller dihapus.
Controller openRowAction memeriksa tahun dan penugasan sebelum membuka form
atau konfirmasi. Edit pada kelas kosong membuka penugasan baru; pada kelas
terisi membuka penggantian wali. Hapus pada kelas
kosong menampilkan modal validasi; pada kelas terisi hanya melepas penugasan.
Detail/status akun dikelola lewat Data Guru. Reset sandi tetap tersedia di sel
password. Username tidak diulang di bawah nama; akun nonaktif diberi penanda.
Filter mengikuti SI-MATSAMA (baris, urutan, tingkat, bagian, tahun, pencarian);
filter status/ringkasan lama dilepas. Tabel digulir lokal pada ponsel.
Toolbar, aksi massal dan Excel dijelaskan di [toolbar bersama](11-toolbar-bersama.md).

Tambah Guru berada di header melalui PageAddButton. Toolbar tabel memakai
Edit/Impor/Ekspor/Hapus melalui DataToolbar/ActionToolbar bersama. Pintasan Penugasan
Wali Kelas dihapus; pengelolaan penugasan dilakukan melalui halaman Wali Kelas.
Informasi penugasan pada detail guru tetap dibaca dari provider bersama.

Kolom Jumlah Siswa ditampilkan setelah Kelas. Model `buildWaliRows` menyediakan
`studentCount: null` karena belum ada sumber Data Siswa per kelas/tahun.
Tabel menampilkan `studentCount ?? "—"`, sehingga nol kelak tetap terlihat
sebagai nol. InfoHint pada header menjelaskan kondisi belum terhubung.
Kolom kosong mencakup sepuluh sel termasuk checkbox; scroll tabel tetap lokal.
