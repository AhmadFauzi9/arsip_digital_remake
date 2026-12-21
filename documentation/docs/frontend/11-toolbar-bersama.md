---
title: 11. Toolbar aksi bersama
sidebar_position: 11
---

## Acuan tampilan aplikasi

Toolbar Data Guru menjadi acuan toolbar aksi pada aplikasi. Gunakan
`frontend/src/components/ui/ActionToolbar.jsx` untuk menu baru maupun perubahan
toolbar; jangan menyalin markup/CSS ke modul. Data Guru dan Wali Kelas sudah
memakai komponen ini. Isi aksi mengikuti kebutuhan setiap menu, dengan urutan
tetap **Tambah → Edit → Impor → Ekspor → aksi khusus → Hapus**.

Urutan diatur sekali melalui `ACTION_ORDER` pada ActionToolbar, memakai id
`add`, `edit`, `delete`, `import`, `export`. Komponen mengurutkan salinan array;
array pemanggil tidak diubah. Aksi yang tidak tersedia dilewati. Aksi khusus
diletakkan sebelum Hapus dengan urutan relatif sesuai konfigurasi menu. Jangan
menambahkan tombol yang tidak diperlukan hanya untuk memenuhi urutan.

Data Guru: Tambah, Edit, Impor, Ekspor, Hapus. Penugasan dikelola di menu Wali Kelas.
Wali Kelas: Edit, Impor, Ekspor, Hapus. Penugasan satu kelas memakai Edit di dropdown kolom Aksi.
Tambah Guru kini berada di awal toolbar, menggantikan tombol di header.

Style tunggal berada di `styles/components/action-toolbar.css`: grup hijau
gelap, tombol 30 × 30px, ikon Font Awesome solid 16px, jarak 3px, padding 4px.
Radius mengikuti token `--radius-control` dan `--radius-menu`. Tombol berupa
ikon dengan nama aksesibel dan tooltip bersama; tidak menampilkan jumlah pilihan.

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

## Pemakaian

```jsx
<ActionToolbar label="Aksi wali kelas" actions={[
  { id: "edit", label: "Edit Terpilih", icon: "pen-to-square",
    onClick: () => state.openToolbarAction("bulk-edit") },
  { id: "import", label: "Impor Excel Wali Kelas", tooltip: "Impor Excel",
    icon: "upload", onClick: openImport },
]} />
```

Setiap aksi memiliki `id` unik, `label`, `icon`, `onClick`; `tooltip` memakai
label jika tidak diberikan. `tone` opsional memakai id jika tidak diberikan.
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
