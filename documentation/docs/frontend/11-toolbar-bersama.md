---
title: 11. Toolbar aksi bersama
sidebar_position: 11
---

## Acuan tampilan aplikasi

Toolbar Data Guru menjadi acuan toolbar aksi pada aplikasi. Gunakan
`frontend/src/components/ui/ActionToolbar.jsx` untuk menu baru maupun perubahan
toolbar; jangan menyalin markup/CSS ke modul. Data Guru dan Wali Kelas sudah
memakai komponen ini. Isi aksi mengikuti kebutuhan setiap menu, dengan urutan
tetap **Edit → Impor → Ekspor → aksi khusus → Hapus**. Tombol tambah memakai
PageAddButton bersama di kanan header halaman, terpisah dari toolbar tabel.

Urutan diatur sekali melalui `ACTION_ORDER` pada ActionToolbar, memakai id
`edit`, `delete`, `import`, `export`. Komponen mengurutkan salinan array;
array pemanggil tidak diubah. Aksi yang tidak tersedia dilewati. Aksi khusus
diletakkan sebelum Hapus dengan urutan relatif sesuai konfigurasi menu. Jangan
menambahkan tombol yang tidak diperlukan hanya untuk memenuhi urutan.

Data Guru: Edit, Impor, Ekspor, Hapus. Penugasan berikutnya dikelola melalui
Wali Kelas/Master Jabatan/Guru Mapel.
Wali Kelas: Edit, Impor, Ekspor, Akhiri Terpilih. Penugasan satu kelas memakai Edit di dropdown kolom Aksi.
Tambah Guru/Master Jabatan/Kelas/Tahun Ajaran berada di header, dan menjadi ikon
plus pada ponsel. Form Master Kelas/Tahun dibuka lewat MasterDialog; controller
dan validasi tambah yang sama tetap digunakan.

Label standar disediakan ACTION_LABELS pada ActionToolbar: Edit Terpilih,
Impor Excel, Ekspor Excel dan Hapus Terpilih. Fitur cukup mengirim id, ikon dan
callback; jangan menambahkan nama menu pada label aksi standar.

Style tunggal berada di `styles/components/action-toolbar.css`: grup hijau
gelap, tombol 30 × 30px, ikon Font Awesome solid 16px, jarak 3px, padding 4px.
Radius mengikuti token `--radius-control` dan `--radius-menu`. Tombol berupa
ikon dengan nama aksesibel dan tooltip bersama; tidak menampilkan jumlah pilihan.

Seluruh toolbar aksi termasuk **Leger Nilai** memakai default Font Awesome
solid. `ActionToolbar` tetap mendukung `iconSource` opsional per aksi (seperti
`"outline"` lewat `OutlineIcon` lokal) dan meneruskannya ke `Icon` serta item
`RowActionMenu`, tetapi tidak diaktifkan secara default.

| Tone | Warna saat hover |
| --- | --- |
| `add`, `export` | Hijau muda |
| `import` | Biru muda |
| `edit` | Kuning muda |
| `delete` | Merah muda |
| `assignment` | Ungu muda |

Semua tombol toolbar tetap aktif meskipun syarat data/pilihan belum terpenuhi.
Klik tombol memanggil controller: jika syarat belum terpenuhi, tampilkan modal
validasi melalui useFeedback dan hentikan aksi. Fokus keyboard diberi outline
hijau muda. Hover tetap memakai warna masing-masing aksi. Disabled hanya
disediakan untuk kondisi proses yang memang perlu mencegah klik ganda.

## Filter saat layar menyempit

DataToolbar bersama menerima children filter, node search, label dan daftar
actions. `styles/master-data.css` memadatkan lebar select dan pencarian tanpa
gulir horizontal. Container `data-panel` mengikuti lebar kartu, termasuk
perubahan akibat sidebar. Pada kartu sampai 820px, ActionToolbar
menjadi menu kebab lewat RowActionMenu bersama, dengan urutan, label, status
disabled dan callback yang sama. Menu memakai portal agar tidak terpotong kartu.
Pada layar sampai 640px, toolbar juga selalu berbentuk kebab.

Pada kartu lebih lebar dari 600px, DataToolbar mengukur lebar kontrol filter,
toolbar aksi dan ruang pencarian minimal 180px melalui ResizeObserver. Pencarian
tetap sejajar jika cukup, dan menjadi baris kedua selebar kartu jika tidak.
Pengukuran mengikuti resize/sidebar serta perubahan kontrol, bukan jumlah
filter yang ditentukan manual per menu. Pada kartu
sampai 600px, filter disembunyikan di balik ikon dan search berada satu baris
di antara ikon filter dan kebab (kolom 38px / fleksibel / 38px). Panel filter
dibatasi 280px atau lebar kartu, sedangkan menu kebab 164px atau ruang viewport.
Panel filter dibuka tanpa
menggandakan field/state; pilihan langsung diterapkan dan tetap tersimpan ketika
panel ditutup. Escape, klik luar, silang dan tombol pemicu menutup panel.
Perubahan ukuran menutup panel; tinggi/arah panel dihitung dari ruang viewport.
Panel memakai dua kolom untuk jumlah baris/urutan atau pilihan singkat. Status
koordinator memakai data-filter-wide, sedangkan tahun memakai data-filter-year;
keduanya memenuhi satu baris agar teks tidak terpotong. Tinggi kontrol panel
38px, jarak 10px, dan font kontrol/option mengikuti --font-size-filter (12px)
dengan ketebalan 400. Judul panel memakai ketebalan 500.
Jika hanya ada satu atau dua kontrol filter, DataToolbar menandai compact-pair:
jumlah baris di kiri (68px) dan pilihan berikutnya di kanan dengan sisa lebar,
termasuk tahun riwayat. Reset tidak dihitung sebagai kontrol filter dan memakai
baris tersendiri. Panel dengan banyak filter tetap mengikuti susunan sebelumnya.
Desktop yang cukup lebar tetap memakai filter/pencarian satu baris.

Filter memakai FilterSelect bersama. Sampai lebar layar 1024px, opsi dibuka
dengan combobox/listbox khusus agar ukuran font dan warna mengikuti aplikasi,
bukan popup bawaan sistem. Font opsi 12px Rubik normal; posisi/tinggi daftar
mengikuti ruang viewport dan portal mencegah daftar terpotong panel filter.
PageSizeSelect memakai komponen yang sama, termasuk pilihan jumlah baris footer.
Di atas 1024px, FilterSelect memakai select native dengan value/handler yang sama.
Ini komponen controlled untuk filter tabel, bukan pengganti input form umum.

Keyboard mendukung Arrow Up/Down, Home/End, Enter/Spasi, pencarian awalan dan
Escape/Tab. Escape pertama menutup opsi tanpa menutup panel filter; Escape
berikutnya menutup panel. Klik opsi tidak dianggap klik luar oleh DataToolbar.
Perubahan ukuran/scroll luar menutup daftar tanpa mengubah pilihan.
Indikator panah tetap memakai token select bersama. Navigasi opsi menggulir
daftar lokal saja, sehingga halaman/panel filter tidak ikut berpindah.

Gunakan kelas bersama `data-filter-sort`, `data-filter-short`, dan
`data-filter-year` untuk batas lebar jenis select, serta `ui-page-size-select`
untuk jumlah baris. Jangan membuat aturan responsif/geser filter terpisah pada
CSS fitur. Aturan dipakai Data Guru, Wali Kelas, Master Jabatan
dan Riwayat Penugasan, termasuk pada ponsel.

Rincian ukuran dan cakupan pemeriksaan ada pada
[Responsivitas aplikasi](15-responsivitas.md).

## Pemakaian

```jsx
<ActionToolbar label="Aksi wali kelas" actions={[
  { id: "edit", icon: "pen-to-square",
    onClick: () => state.openToolbarAction("bulk-edit") },
  { id: "import",
    icon: "upload", onClick: openImport },
]} />
```

Setiap aksi memiliki `id` unik, `icon`, `onClick`; label standar mengikuti id.
Aksi khusus memberikan `label` sendiri. `tooltip` memakai label jika tidak
diberikan. `tone` opsional memakai id jika tidak diberikan.
Komponen tidak mengimpor modul fitur: pilihan baris, validasi, modal, unduhan dan
notifikasi tetap ditangani controller fitur. Pesan memakai useFeedback.

## Acuan Wali Kelas SI-MATSAMA

Sumber dibaca dari `WaliAssignmentPanel.jsx`, `TeacherExcelActions.jsx` dan
`teacherWorkbook.mjs` di SI-MATSAMA WSL. Filter: baris 10/25/50/100, Urutkan
(kelas/nama A → Z), Tingkat 7/8/9, Bagian, Tahun Ajaran dan pencarian.
Toolbar memakai Edit Terpilih, Impor Excel, Ekspor Excel dan Hapus Terpilih.
Sesuai penyesuaian aplikasi ini, pengaturan satu penugasan memakai Edit di dropdown
kolom Aksi setiap kelas. Template berada dalam modal impor.

`WaliBulkDialog` menangani edit/hapus terpilih. `WaliWorkbookDialog` bersama
`useWaliWorkbookController` menangani template, pratinjau impor dan konfirmasi
ekspor. `models/waliWorkbook.js` memeriksa kelas/username/tahun, duplikat dan
penugasan lama. Format import Kelas/Tahun Ajaran/Username; ekspor enam kolom
sesuai sumber. Util `utils/workbook.js` berbagi pembuatan workbook ExcelJS dan
style header dengan Data Guru; util download dipakai ulang.

`planAssignmentChanges` memeriksa seluruh perubahan sebelum state dimutasi.
`applyAssignmentChanges` menyatukan penggabungan daftar pada kedua provider.
Edit beberapa kelas dapat menukar guru antarkelas terpilih tanpa membuat dua
penugasan untuk guru yang sama. Impor tidak menimpa wali berbeda. Tahun lain
dan identitas/akun guru dipertahankan. Seluruh perubahan masih di memori.

Periksa filter, checkbox parsial, urutan toolbar, validasi klik/hover/tooltip,
edit/hapus Batal/Simpan, duplikat guru, tahun lain, template, impor invalid/valid,
isi file ekspor, serta lebar ponsel. Jalankan lint/build frontend dan dokumentasi.

Lihat [panduan Wali Kelas](../panduan-menu/11-wali-kelas.md).

## Pengecualian Mata Pelajaran

Atas permintaan pengguna untuk mengikuti RADISTER, kolom Aksi Mata Pelajaran memakai empat tombol langsung Pindah ke atas/Pindah ke bawah/Edit/Hapus. Status memakai checkbox di kolom sendiri. Tidak ada dropdown aksi atau toolbar massal pada halaman ini. Halaman lain tetap mengikuti ketentuan semula.
