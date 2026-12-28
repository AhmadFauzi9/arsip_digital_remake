---
title: 12. Modul Master Jabatan
sidebar_position: 12
---

## Model jabatan dan penugasan

Nama produk/menu adalah Master Jabatan. Route kanonis `/guru/master-jabatan`;
route lama `/guru/koordinator` hanya redirect agar bookmark tetap berfungsi.
Folder modul coordinators, ID permission coordinator dan ID relasi dipertahankan
agar penamaan UI tidak mengubah referensi data. Sidebar, pencarian, hak akses,
modal, tabel, pesan dan workbook memakai istilah Jabatan/Master Jabatan.
Katalog awal tetap 30 jabatan dari fixture; penamaan ini tidak menambah atau
mengganti jabatan sumber otomatis. Jabatan umum dapat ditambahkan melalui header.

Route tipis `app/(dashboard)/guru/master-jabatan/page.jsx` mengimpor ekspor publik
modul coordinators. Provider berada di dalam TeachersProvider dan
MasterDataProvider agar penugasan merujuk guru/tahun yang sama.

`organization-source.json` mempertahankan 50 baris sumber beserta metadata:
lembar **Data Guru Jabatan & Koordinator**, A6:E55, tahun sumber 2026/2027,
SHA256 **3eaff7a0e6593d45107463cbe701296885fe3230b48f1037ca7afc7cafa6cdf0**.
Workbook asli tidak diubah. Lembar berbeda tidak digabung.

`createCoordinatorRoles` mengambil bagian jabatan yang memuat Koord. atau
Koordinator, memisahkan tanda | dan menggabungkan nama jabatan sama. Hasil
30 katalog jabatan, ber-ID stabil dan menyimpan sourceRows. Garis miring
tidak dipecah. Nama lama pada Excel tidak dijadikan penugasan otomatis.

Katalog kini dapat ditambah lewat addRole pada provider. Nama dinormalisasi dan
divalidasi di model, maksimal 200 karakter. coordinatorRoleKey menyamakan
awalan Koord./Koordinator untuk pemeriksaan duplikat dan pencocokan impor.
ID jabatan tambahan memakai urutan tersendiri; sourceRows kosong membedakannya
dari referensi Excel. Jabatan baru belum memiliki penugasan dan tersedia untuk
semua tahun. Modal create-role hanya berisi input Nama Jabatan.

Tambah di toolbar membuka create-role sebelum pemeriksaan tahun, sedangkan
Edit membuka form penugasan dengan Nama Jabatan yang dapat diubah.
draft menyimpan roleId tetap, jabatan dan teacherIds. planCoordinatorChanges
memeriksa kandidat nama akhir melalui validateCoordinatorRole (mengecualikan
ID sendiri), lalu mengembalikan roles/next. Provider hanya menerapkan keduanya
setelah seluruh validasi berhasil. Nama berlaku lintas tahun; assignment tetap
merujuk ID yang sama, termasuk tahun lain. Nama saja boleh disimpan pada
jabatan kosong. Bulk/import/remove tanpa field jabatan tidak mengubah nama.
Setelah penambahan, filter/pilihan baris
direset dan pagination mengarah ke jabatan baru. Katalog serta relasi guru yang
sudah ada dipertahankan. Template/ekspor langsung memakai katalog terbaru.

Penugasan disimpan terpisah sebagai `{roleId, teacherId, year}`. Inisialisasi
memetakan fixture bersama assignment-examples.js ke ID katalog melalui
createCoordinatorAssignmentExamples: sembilan relasi dummy pada dua tahun lama.
Tahun aktif awal tetap kosong; nama asli pada Excel tidak dihubungkan otomatis.
Hubungan banyak-ke-banyak: jabatan dapat mempunyai beberapa guru dan satu guru
dapat memegang beberapa jabatan. Tidak ada salinan identitas guru dalam
penugasan; `buildCoordinatorRows` menggabungkan katalog, penugasan tahun dipilih
dan data guru terbaru. Jabatan kosong tetap ditampilkan.

## Pembagian tanggung jawab

| Bagian | Tanggung jawab |
| --- | --- |
| models/coordinators.js | Katalog, join tabel, filter dan validasi perubahan |
| controllers/CoordinatorsProvider.jsx | State penugasan, mutasi atomik dan referensi tahun |
| controllers/useCoordinatorsController.js | Filter/tahun, checkbox jabatan, draft pilihan guru dan aksi modal |
| components/CoordinatorDialog.jsx | Form centang beberapa guru serta konfirmasi pelepasan |
| components/CoordinatorBulkEditDialog.jsx | Tabel edit beberapa jabatan dengan beberapa guru per baris |
| components/CoordinatorTeacher.jsx | Identitas guru bersama untuk ringkasan tabel dan daftar lengkap modal |
| models/coordinatorWorkbook.js | Template, parser/rencana impor username dan ekspor per guru |
| controllers/useCoordinatorWorkbook.js | Lock Excel, preview, apply dan unduhan |
| views/CoordinatorsView.jsx | Komposisi tabel, kontrol dan dialog |

Guru berasal dari public API `useTeachers`. Pencarian pilihan memakai
`filterTeachers` yang diekspor publik oleh modul teachers. Provider membersihkan
referensi guru yang dihapus, mempertahankan katalog. Status nonaktif tidak
menghapus penugasan lama. Model menolak penugasan baru bagi guru nonaktif,
guru tidak ditemukan, tahun tidak tersedia dan daftar guru ganda.

`saveAssignments` mengganti guru hanya pada roleIds/tahun yang disentuh;
perubahan diperiksa sebelum state diganti. Hapus memakai daftar guru kosong.
Impor menggabungkan guru baru dengan guru yang sudah ada, lalu memakai
validator/mutasi yang sama. Tidak ada pembatas satu guru per jabatan.

## Master, UI dan Excel

`registerYearReferences` menerima tahun dari seluruh history, termasuk tugas
yang sudah diakhiri. Katalog tanpa riwayat tidak mengunci tahun, tetapi melepas
tugas terakhir tidak melepas perlindungan tahun yang masih punya riwayat.
TeacherId dari history juga diregistrasikan agar identitas guru tetap tersedia.
Wali Kelas dan Guru Mapel memakai perlindungan riwayat yang sejalan.

Toolbar Edit menerima minimal satu jabatan pada tahun yang tersedia. Satu
pilihan tetap memakai form tunggal; beberapa pilihan menyalin teacherIds ke
bulkDrafts. Tabel modal 1080px memakai area gulir lokal/header sticky, pilihan
Tambah guru dan daftar nama dengan tombol lepas per baris. Guru nonaktif dan
ID yang sudah dipilih dinonaktifkan pada opsi penambahan. Penugasan lama yang
nonaktif tetap tampil. changeBulkTeachers hanya mengubah draft; saveBulk memakai
saveAssignments/planCoordinatorChanges yang sudah memeriksa seluruh batch
sebelum mutasi. Array kosong melepas penugasan pada tahun itu. Tidak ada aturan
satu guru/satu jabatan seperti Wali Kelas. Pilihan diambil dari rows seluruh
halaman, bukan hanya shown. Batal tidak memanggil mutasi provider.

ActionToolbar, RowActionMenu, PageSizeSelect, Pagination, ClearableInput,
FormDialog, Avatar, InfoHint dan useFeedback dipakai ulang. Token label, gap,
margin teks label dan radius tetap dari design-tokens.css. Checkbox guru
dinonaktifkan hanya jika akunnya nonaktif dan belum ditugaskan pada jabatan itu;
pilihan lama dapat dilepas/dipertahankan. Filter pencarian tidak menghapus draft.

Template berisi semua jabatan dengan Username kosong. Parser memakai header
Jabatan/Tahun Ajaran/Username di lembar pertama. File sumber lama bukan format
penugasan akun dan ditolak dengan pesan spesifik. Baris jabatan yang sama boleh
berulang jika guru berbeda; pasangan guru/jabatan ganda ditolak. Apply diperiksa
ulang terhadap state provider. Ekspor menggunakan satu baris per guru dan satu
baris tanpa guru bagi jabatan kosong. Password, JP dan Sumber tidak diekspor.

## Verifikasi

Kolom guru dibatasi lebarnya dan menampilkan anggota pertama dengan elipsis
serta badge +N guru. Badge membuka dialog members berdasarkan roleId; daftar
guru diambil dari rows terbaru. CoordinatorTeacher memakai mode compact pada
tabel dan mode lengkap pada modal. Identitas tidak disalin ke state dialog.

Periksa 30 jabatan awal tanpa guru, penugasan beberapa guru, satu guru pada
beberapa jabatan, perubahan identitas/status/hapus Data Guru, filter pilihan
yang mempertahankan draft, isolasi tahun, Hapus Batal/OK tanpa menghilangkan
katalog, proteksi Master, template/impor valid/duplikat/unknown/nonaktif/tahun
salah dan ekspor. Periksa desktop/ponsel, urutan toolbar, sinkron pemilih baris,
modal serta navigasi/reload. Jalankan lint/build frontend dan Docusaurus.

Panduan: [Master Jabatan](../panduan-menu/12-koordinator.md).
Bukti: [desktop](/evidence/coordinator-desktop.png),
[ponsel](/evidence/coordinator-mobile.png),
[form ponsel](/evidence/coordinator-form-mobile.png).
