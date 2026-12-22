---
title: 17. Modul students dan biodata Buku Induk
sidebar_position: 17
---

## Acuan dan cakupan

Rencana pengembangan berikutnya tercatat pada
[biodata mandiri dan koordinasi Buku Induk](../pengembangan/04-rencana-biodata-mandiri.md):
akun tiap siswa, pengisian oleh siswa/orang tua, koordinasi Wali Kelas lalu Admin,
dan pengelolaan akun oleh pemiliknya. Akun siswa sudah berjalan sebagai pratinjau;
pengisian biodata mandiri dan koordinasi kelengkapan masih rencana.

Label sumber dibaca dari XML DOCX lokal pengguna:
`F:\BUKU INDUK KLEPER LEGER\BUKU INDUK\INDUK 2020-2021\BIODATA INDUK SISWA 2021 - Copy.docx`.
File tidak diubah/disalin ke repository. Hanya struktur kolom yang diadopsi;
isi identitas/foto asli tidak dijadikan fixture. Pemeriksaan teks bukan verifikasi
kesamaan visual/cetak DOCX. Peta bagian ada di [panduan Data Siswa](../panduan-menu/15-data-siswa.md).

## Tanggung jawab dan dependensi

| File di frontend/src | Tanggung jawab |
| --- | --- |
| `modules/students/models/students.js` | Satu skema bagian/kolom, opsi, default, fixture fiktif, normalisasi dan validasi |
| `modules/students/models/studentWorkbook.js` | Template, referensi/petunjuk, serialisasi dan pembacaan XLSX |
| `modules/students/controllers/StudentRecordsProvider.jsx` | Store tunggal biodata/foto/kredensial siswa di root, bertahan antarlogin internal |
| `modules/students/context.js` | API sempit store root dan mapper akun siswa untuk auth |
| `modules/students/models/studentAccounts.js` | Kredensial dummy awal/reset, username unik dan pemetaan akun login |
| `modules/students/controllers/StudentsProvider.jsx` | Validasi simpan/impor atomik, pembuatan akun, hapus, status/reset dan referensi tahun |
| `modules/students/controllers/useStudentsController.js` | Filter/halaman/pilihan, draft satu siswa, modal, Excel dan feedback |
| `modules/students/components/StudentFields.jsx` | Renderer field berdasarkan skema yang sama untuk form/detail |
| `modules/students/components/StudentPhoto.jsx` | Pemilih/pratinjau foto dan pembersihan object URL lewat hook bersama |
| `modules/students/components/StudentDialogs.jsx` | Form bagian, detail, konfirmasi dan dialog Excel |
| `modules/students/components/StudentAccountDialog.jsx` | Konfirmasi reset/status akun |
| `modules/students/components/StudentTable.jsx` | Tabel biodata/akun dan menu aksi per siswa |
| `modules/students/controllers/useStudentAccount.js` | Draft username/sandi milik siswa masuk, validasi lewat auth dan feedback |
| `modules/students/views/StudentAccountView.jsx` | Profil Saya siswa: pengaturan akun dan biodata miliknya sebagai teks |
| `modules/students/views/StudentsView.jsx` | Header, DataToolbar, tabel, RowActionMenu dan Pagination bersama |
| `modules/students/index.js` | API publik provider/hook/view |
| `app/(dashboard)/master_siswa/page.jsx` | Route tipis melalui API publik |
| `styles/students.css` | Layout form/tab/foto dan lebar tabel lokal; radius/palet tabel tetap bersama |

StudentsProvider berada di bawah MasterDataProvider, sehingga kelas/tahun dibaca
dari sumber yang sama. classId menyimpan ID kelas; kelas diterima menyimpan teks
historis. Tahun masuk menyimpan nama master dan didaftarkan pada registerYearReferences.
Pesan penolakan perubahan/hapus tahun diperluas agar mencakup biodata siswa
selain penugasan organisasi yang sudah memakai mekanisme referensi ini.
Penghapusan/rename kelas belum dijaga oleh referensi siswa dan jumlah siswa
pada Wali Kelas belum dihitung dari provider ini; perlu pekerjaan integrasi berikutnya.

Simpan manual dan impor memakai saveBatch yang sama. Edit Terpilih telah dihapus
dari toolbar/controller; checkbox hanya untuk hapus/ekspor. Seluruh draft
dinormalisasi/diperiksa terhadap data lama dan sesama batch sebelum setStudents.
Saat edit, ID target dikeluarkan dari pembanding sehingga nilai miliknya sendiri
tidak dianggap duplikat. Izin mutasi diperiksa kembali dari peran sesi demo.
UI pengelolaan Admin/Superuser saja; siswa hanya membaca recordnya lewat Profil.
Override Hak Akses belum diterapkan pada tombol/route.

Setelah validasi batch berhasil, record baru menerima username/sandi awal.
Edit mempertahankan kredensial lama. Auth menurunkan accountId dari studentId,
sehingga hapus record menghapus kemampuan login. Reset/status akun diperiksa
di StudentsProvider sebelum mutasi. Auth menyimpan perubahan akun sendiri hanya
untuk studentId pengguna masuk, memeriksa username global unik dan sandi saat ini.
StudentAccountView tidak menerima ID siswa dari URL/form. Sesi tetap hanya ID.

AccountPasswordCell dan PasswordField di components/ui dipakai ulang oleh guru,
profil lama dan siswa. Komponen bersama tidak mengimpor modul fitur. CSS tombol
mata form dipindahkan ke components/password-field.css.
Teks sandi dummy awal/reset berada pada utils/previewCredentials.js; model guru
dan siswa memakai sumber reset yang sama tanpa mengubah nilainya.

Skema bersama dipakai form, detail, header Excel, opsi dan validasi agar tidak ada
salinan daftar field. Excel mempertahankan identitas sebagai teks, menolak rumus,
header ganda/tidak lengkap, lebih dari 100 baris/2 MB dan kelas tak dikenal.
Impor hanya tambah; validasi dilakukan saat konfirmasi, tanpa mutasi parsial.
Ekspor memakai siswa terpilih dalam filter atau seluruh hasil filter, tanpa foto.

ClearableInput kini menerima `as="textarea"`; tipe default tetap input. CSS bersama
memperluas pengaturan lebar, cursor locked dan ruang tombol silang ke textarea.
Tidak ada perubahan handler/fokus input lama. Token fokus input/textarea tetap
berasal dari design-tokens.css, tanpa outline khusus modul.

## Batas dan verifikasi

### Aturan wajib/opsional bersama

`StudentFieldRulesView` dan `useStudentFieldRules` menyediakan halaman Master
Data Siswa di `/settings/master/siswa`. Draft, pencarian/bagian, Batal dan bawaan
berada di controller; simpan diperiksa peran di StudentsProvider. fieldRules
berada pada StudentRecordsProvider root, tidak disalin per form.

students.js menyimpan metadata required/requiredWhen dan fungsi
createStudentFieldRules, normalizeStudentFieldRules, isStudentFieldRequired.
Model validateStudent serta StudentFields memakai aturan yang sama, termasuk
foto dan kondisi status aktif/keluar. saveBatch meneruskan aturan terkini agar
manual dan impor konsisten. Format/keunikan tetap diperiksa saat nilai diisi.
studentWorkbook menulis snapshot kebijakan ke lembar Aturan Isian pada template;
pembacaan file tidak mempercayai lembar tersebut sebagai pengaturan aplikasi.

Karena identitas dapat diatur opsional, studentDisplayName memakai nama/NIS/
username untuk label tampilan tanpa mengubah biodata. NIS kosong menghasilkan
username dasar siswa dengan akhiran unik melalui pembuat akun yang sudah ada.
Gender kosong ditampilkan sebagai tanda kosong, bukan Perempuan secara otomatis.
Aturan tidak memutasi biodata lama atau membuka editor biodata di portal siswa.
Panduan perilaku dan batas: [Master Data Siswa](../panduan-menu/17-master-data-siswa.md).

Skema kini berisi 68 field biodata dan satu file foto siswa. Nama Panggilan dan
foto ayah/ibu/wali dihapus. Renderer form/detail dan header Excel mengikuti
skema yang sama. Normalisasi menyaring hanya key skema aktif agar field lama
tidak ikut tersimpan kembali. Posisi foto berulang pada DOCX merupakan pilihan
tata letak jilid untuk foto siswa yang sama, bukan entitas foto terpisah.

Data/foto/akun siswa di memori root, bertahan pada logout/login internal dan
direset saat reload. Master/fitur lain mengikuti siklus pratinjau masing-masing.
Belum ada Buku Induk cetak, leger/nilai, pengisian biodata mandiri atau backend.
Foto memakai File/object URL lokal, tidak diunggah dan tidak disertakan Excel.
Uji validasi identitas/tanggal/status, tambah/detail/edit/hapus, impor atomik,
roundtrip XLSX, navigasi/filter/pagination, menu berdasarkan peran, foto, regresi
ClearableInput dan ukuran ponsel/tablet/desktop. Jalankan lint, build frontend
serta build Docusaurus. Bukti aktual dicatat di riwayat perubahan.

Bukti tampilan hasil browser: [desktop](/evidence/data-siswa-desktop.png) dan
[form ponsel](/evidence/data-siswa-mobile-form.png).
