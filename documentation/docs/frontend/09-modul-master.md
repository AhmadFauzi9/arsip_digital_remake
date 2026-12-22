---
title: 09. Modul master
sidebar_position: 9
---

## Struktur dan dependensi

Modul `frontend/src/modules/master/` menyediakan dua halaman dengan satu pola
controller dengan panel kelas/tahun terpisah. Route hanya mengimpor `MasterView` dari indeks publik:

| File | Tanggung jawab |
| --- | --- |
| `models/master.js` | Fixture kelas/tahun, konfigurasi halaman, urutan tingkat, normalisasi, validasi duplikat dan perlindungan referensi |
| `controllers/MasterDataProvider.jsx` | State kelas, tahun, ID tahun aktif dan penugasan sementara; mutasi memeriksa aturan model |
| `controllers/useMasterController.js` | Draft tambah/edit terpisah, editor baris tahun, modal dan feedback |
| `views/MasterView.jsx` | Heading sumber dan pemilihan panel kelas/tahun melalui prop `kind` |
| `components/MasterDialog.jsx` | Tambah kelas/tahun, edit kelas serta konfirmasi hapus/aktifkan melalui FormDialog |
| `components/MasterClassesPanel.jsx` | Tiga tabel tingkat 7/8/9 |
| `components/MasterYearsPanel.jsx` | Kartu tahun aktif, tabel dan editor tahun di dalam baris |
| `components/MasterRowActions.jsx` | Tombol ikon langsung untuk kedua panel master |
| `index.js` | Ekspor provider, hook dan view untuk routing/modul konsumen |

Layout dashboard memasang `AccountProvider → MasterDataProvider →
TeachersProvider → DashboardShell`. Provider master tidak bergantung pada modul
guru. Modul guru membaca master melalui ekspor publik, sedangkan komponen UI
bersama tidak mengimpor modul fitur. Tidak ada state master lain di shell.

Route tersedia: `/settings/master/kelas`, `/settings/master/tahun`.
`/settings/master` mengarah ke Master Kelas. Dropdown pengaturan dan pencarian
navbar menuju route nyata; Hak Akses Pengguna juga tersedia di `/settings/access`; Register dan notifikasi tetap pratinjau.

## Alur state

`saveMaster` memanggil normalisasi dan validasi sebelum menambah/mengubah record.
ID kelas/tahun stabil; tahun aktif disimpan sebagai ID sehingga edit tahun aktif
tanpa referensi tidak memutus status aktif. `activateYear` mengganti satu ID,
bukan menambah flag aktif di setiap baris. `deleteMaster` menolak tahun aktif
serta kelas/tahun yang dirujuk penugasan. Edit nama/tingkat yang sudah dirujuk
juga ditolak, untuk menjaga referensi string pada prototipe guru.

Penugasan dipindahkan dari state privat TeachersProvider ke MasterDataProvider.
TeachersProvider tetap menangani guru dan jabatan, lalu memanggil
`upsertAssignment`/`removeClassAssignment`/`removeTeacherAssignments` saat
penugasan dilepas atau guru diubah/dihapus. Validasi bersama berada pada mutasi
TeachersProvider; upsert menegakkan satu relasi guru/tahun dan kelas/tahun.
Validator penugasan membaca kelas/tahun master terkini; daftar hardcode lama
dihapus. Satu guru hanya memegang satu kelas pada satu tahun, dan satu kelas
hanya memiliki satu wali pada tahun itu. Perubahan tahun aktif tidak mengubah
penugasan yang sudah disimpan.

Dashboard membaca jumlah kelas, jumlah tahun dan tahun aktif dari provider
master. Statistik siswa/guru serta grafik tetap contoh awal; belum ada data
siswa atau perpindahan siswa antarperiode.

## UI dan pesan

Caption tabel tetap hijau tua dan badge jumlah hijau transparan. Header, zebra
dan hover tabel mengikuti --table-* dari design-tokens.css melalui table-theme.css,
bersama Data Guru, Wali Kelas dan tabel lain. Master-settings.css hanya mengatur
susunan/ukuran; tidak lagi memiliki palet header atau latar zebra/hover sendiri.

Layout disalin dari CSS SI-MATSAMA WSL `src/styles/master-settings.css`,
dengan grid kontrol kelas dari `master-kelas.css`. Markup panel mengacu pada
`MasterKelasTable.jsx` dan `MasterTahunTable.jsx` di sumber. Radius utama/inset
dipetakan ke token desain remake, tanpa mengubah token global. Ikon memakai
komponen lokal dan tooltip, sedangkan ClearableInput tetap dipakai. Label input
aksesibel kini memakai clearLabel saat tersedia agar nama tidak berubah setelah
silang muncul di dalam label.

Tab dan tabel generik lama dihapus. Kelas memakai tiga tabel per tingkat.
Filter dan pencarian kelas tidak ditampilkan. Tahun memakai kartu aktif di kiri
dan tabel di kanan. Tombol tambah kedua halaman memakai PageAddButton di kanan
header; modal MasterDialog berisi Tingkat/Bagian/Pratinjau atau Tahun Mulai/Format.
Form submit tetap memakai state.add dan createDraft yang sama. Edit tahun di baris tabel, edit kelas
tetap modal. Khusus kedua menu master, aksi memakai tombol ikon langsung:
Edit/Hapus pada kelas, Aktifkan/Edit/Hapus pada tahun. Simpan/Batal
editor tahun tetap langsung agar submit form dapat dijalankan. Daftar digulir tanpa pagination.

`createDraft` dan `draft` terpisah agar form tambah tidak menimpa editor. Model,
provider, relasi penugasan, satu tahun aktif dan perlindungan hapus tidak diubah.
Konfirmasi/validasi tetap memakai FormDialog/useFeedback. API, autentikasi,
impor dan penanganan data legacy sumber tidak disalin. Ini adopsi layout dari
source code, belum merupakan pembuktian kesamaan piksel aplikasi sumber berjalan.
Hash sumber tersedia pada [manifest layout](/evidence/master-layout-source.json).

## Verifikasi dan batas

Periksa lint/build frontend dan build Docusaurus. Coba CRUD, normalisasi nama,
duplikat, penampilan seluruh kelompok kelas, editor tahun, aktifkan tahun serta perlindungan
tahun aktif. Simpan penugasan lalu pastikan kelas/tahun yang dipakai tidak dapat
dihapus/diubah. Uji sinkronisasi dashboard, pilihan modal guru, navigasi internal,
reload/logout, keyboard modal dan tampilan ponsel tanpa overflow halaman.
Hasil aktual dicatat pada riwayat perubahan.

Semua state hanya memori. Tidak ada API Go, database, login atau izin nyata.
Master kelas merupakan daftar global lintas tahun; relasi rombel/siswa dan arsip
per tahun menunggu tahap berikutnya. Jangan menganggap perlindungan frontend
ini sebagai validasi server.

Panduan pengguna: [Master Kelas](../panduan-menu/08-master-kelas.md) dan
[Master Tahun Ajaran](../panduan-menu/09-master-tahun-ajaran.md).
