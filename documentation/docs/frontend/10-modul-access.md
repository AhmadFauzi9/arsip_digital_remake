---
title: 10. Modul access
sidebar_position: 10
---

## Tujuan dan struktur

Pada layar sampai 1024px atau container akses sampai 760px, pemilih pengguna
ditempatkan di atas editor. Mode ringkas hanya menampilkan pencarian; hasil
ditampilkan ketika query terisi dan pencarian terbuka, bukan daftar guru penuh.
AccessUserList mengelola buka/tutup hasil, Escape/klik luar dan pilihan keyboard.
Controller tetap memegang query, pengguna terpilih dan konfirmasi draft; query
dikosongkan setelah perpindahan berhasil. Desktop mempertahankan daftar kanan.
CSS memakai variabel layout bersama untuk menghindari duplikasi style kedua
breakpoint. Tidak ada perubahan izin atau mekanisme penyimpanan.

Modul `frontend/src/modules/access` mengganti halaman Pengaturan umum menjadi
Hak Akses Pengguna. Alur SI-MATSAMA `AccessManager.jsx` diperiksa sebagai acuan
pemilihan pengguna dan pemberian izin khusus. Implementasi baru memakai label
fitur/tindakan berbahasa Indonesia, state frontend sendiri dan komponen bersama;
API serta logika role backend sumber tidak disalin.

| File | Tanggung jawab |
| --- | --- |
| `models/permissions.js` | Katalog, pola bawaan, normalisasi Lihat, perubahan/label izin dan aturan siapa boleh mengedit target |
| `controllers/AccessProvider.jsx` | Daftar pengguna turunan akun/guru dan override izin sementara per ID pengguna |
| `controllers/useAccessController.js` | Pengguna terpilih, draft, pencarian, kategori, pola, batal dan konfirmasi simpan/pindah |
| `components/AccessUserList.jsx` | Pencarian dan daftar pengguna dengan status serta penanda Admin terkunci |
| `components/AccessPermissions.jsx` | Izin per fitur, filter dan footer simpan |
| `components/AccessDialog.jsx` | Ringkasan perubahan sebelum simpan dan peringatan perpindahan pengguna |
| `views/AccessView.jsx` | Heading bersama, layout dua panel dan keterangan batas pratinjau |
| `index.js` | Ekspor publik AccessProvider dan AccessView |

Route `/settings/access` hanya mengimpor view publik. `/settings` mengarahkan ke
route tersebut. Navbar mengganti teks Pengaturan menjadi Hak Akses Pengguna pada
tautan halaman; ikon pengaturan tetap menjadi wadah Master Kelas/Tahun dan menu
lain. Pencarian navbar mencakup nama serta kata izin/user/permission.

## Provider dan sumber pengguna

Urutan layout: AccountProvider → MasterDataProvider → TeachersProvider →
AccessProvider → DashboardShell. Modul access membaca `useAccount` dan
`useTeachers` melalui indeks publik. Daftar pengguna tidak menyalin fixture guru.
Admin memakai ID `account:<id>`, guru memakai `teacher:<id>` untuk menghindari
benturan ID. Nama/username/status langsung mengikuti provider asal. Record izin
pengguna yang dihapus dibersihkan; guru baru mendapat pola bawaan.

Superuser/Superadmin selalu terkunci dan memiliki seluruh kode katalog. Admin
memiliki seluruh kode sebagai bawaan, tetapi izinnya dapat diubah oleh Superuser.
Admin tidak boleh mengubah izin dirinya sendiri atau akun Admin lain. Guru memakai pola Guru, kecuali
jabatan awal Wali Kelas/Staf Tata Usaha yang memilih pola terkait. Setelah ada
override tersimpan, izin tersebut tidak diganti oleh perubahan jabatan. Role
tetap berasal dari pengguna contoh dan tidak diedit di halaman ini.

## Aturan izin dan draft

Kode berbentuk `<fitur>.<tindakan>`, misalnya `teacher.update` atau `year.activate`.
Katalog merupakan satu sumber untuk checkbox, normalisasi, pola serta rincian
konfirmasi. Flag `ready` membedakan halaman tersedia dan rencana. Kode ini milik
prototipe, belum merupakan kontrak API backend.

Normalisasi membuang kode tidak dikenal, menghapus duplikat dan menambahkan
`read` untuk setiap fitur yang memiliki tindakan. Saat Lihat dimatikan, seluruh
kode fitur dicabut. Izin kosong merupakan override yang sah, tanpa kembali ke
pola bawaan. `roleKey` menyimpan kode peran, terpisah dari label tampilan.
`permissionEditIssue(actorRole, targetRole)` menjadi aturan tunggal untuk
`locked`/`lockReason` di UI dan pemeriksaan ulang saat simpan di provider.
Simpan menolak pengguna hilang, target Superuser, serta perubahan Admin oleh
aktor selain Superuser. Nonadmin juga tidak dapat menyimpan lewat provider.
`defaultPermissions` memakai peran target, bukan flag locked, sehingga akun
Admin terkunci bagi aktor tertentu tidak kehilangan atau memperoleh izin baru.

Draft terpisah dari izin tersimpan. Filter tidak menghapus pilihan tersembunyi.
Pola mengganti draft seluruh fitur tanpa mengganti role. Simpan memerlukan
konfirmasi nama pengguna dan daftar izin yang ditambah/dicabut. Perpindahan
pengguna dengan draft kotor meminta Buang Perubahan/Kembali. Batal footer
memulihkan izin tersimpan. Navigasi keluar halaman membuang draft lokal.

## UI dan pemeriksaan

`access.css` memakai token radius dan header bersama dengan jarak 20px. Layout
dua kolom menempatkan izin di kiri (lebar fleksibel) dan pengguna di kanan
(280px, menjadi 240px pada layar menengah). Pada ponsel, izin berada di atas
daftar pengguna sesuai urutan JSX. Daftar pengguna/izin bergulir lokal. Input
memakai ClearableInput, checkbox native, Avatar, Icon, FormDialog, Breadcrumb
dan useFeedback bersama. Sukses/info memakai toast, validasi/error memakai modal.

Periksa dependensi tindakan/Lihat, isolasi antar pengguna, konfirmasi simpan,
perpindahan draft kotor, pola/Batal, pencarian/kategori, Superuser terkunci,
Admin dapat diedit oleh Superuser tetapi terkunci bagi Admin, akun
nonaktif, perubahan daftar guru, navigasi/reload/logout, keyboard modal dan
overflow ponsel. Jalankan lint/build frontend serta build Docusaurus.

## Informasi kontekstual

Teks bantuan aturan izin, kondisi Admin/nonaktif, sumber pengguna dan batas
pratinjau memakai `components/ui/InfoHint.jsx`. Pola acuan adalah details/summary
ikon circle-info pada RADISTER `app/pengaturan/page.jsx` dan
`components/wali/RegisteredTeacherPicker.jsx`, dengan warna hijau aplikasi ini.
Jumlah izin, status akun di daftar, perubahan draft dan dialog keputusan tetap
terlihat. Banner/petunjuk statis lama beserta CSS tidak terpakai dihapus.

InfoHint memakai summary native berlabel aksesibel, aria-expanded/controls dan
portal berperan note. Posisi dijepit ke viewport, membalik ke atas bila ruang
bawah kurang, dan tidak terpotong panel bergulir. Konten hijau sangat muda,
border hijau lembut, radius token popover dan shadow ringan. Klik luar, Escape,
perpindahan fokus, scroll luar dan resize menutup informasi. Klik dalam kotak
tetap terbuka. Escape mengembalikan fokus ke ikon. Tidak ada tooltip hover
tambahan karena pemicu summary tidak ditangani TooltipProvider.

## Batas otorisasi

Provider ini hanya menyimpan pilihan UI dalam memori. Daftar akun admin/super
berasal dari registry sesi demo, guru dari TeachersProvider. Login kini dapat
berganti peran, tetapi override editor ini belum diterapkan sebagai gate seluruh
halaman/tombol. Ini bukan lapisan otorisasi. Belum ada middleware, API, audit hak akses server,
atau persistence. Semua pemeriksaan izin terhadap sumber daya harus dirancang
dan ditegakkan di backend ketika tahap Go dimulai; UI saja tidak cukup.

Panduan: [Hak Akses Pengguna](../panduan-menu/10-hak-akses-pengguna.md).
