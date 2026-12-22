---
title: 14. Riwayat Penugasan
sidebar_position: 14
---

## Struktur dan dependensi

Route tipis `app/(dashboard)/guru/riwayat-penugasan/page.jsx` memakai ekspor
TeacherAssignmentHistoryView dari index publik teachers. Model
teacherAssignmentHistory.js mengelompokkan pasangan teacherId/year dari wali
dan koordinator yang masih ada, menggabungkan identitas terbaru dan memakai
teacherAssignmentsForYear bersama Detail Guru. Satu baris per guru/tahun;
urut tahun terbaru lalu nama. Guru tanpa penugasan tidak dibuatkan baris.

Hook useTeacherAssignmentHistory membaca TeachersProvider, MasterDataProvider
dan CoordinatorsProvider untuk menyusun riwayat. Filter tahun
dan pencarian, pagination serta batas halaman ada di controller. View memakai
PageSizeSelect/Pagination, ClearableInput, InfoHint dan token tampilan bersama.
Isi sel tabel rata tengah secara vertikal, termasuk checkbox, teks, dan aksi.
Tabel memakai table-layout fixed dan lebar kolom terkontrol, dengan gulir lokal
pada layar kecil. Kolom NIY tersendiri setelah Guru membaca teacher.nip_niy,
tanpa menyalin data identitas. Ringkasan jabatan satu baris memakai ellipsis dan badge jumlah
tambahan. Klik ringkasan maupun RowActionMenu → Detail membuka komponen
AssignmentHistoryDetail melalui FormDialog/StaticField bersama. Controller
menyimpan ID terpilih dan membaca detail dari relasi terkini.

ActionToolbar menyediakan Ekspor. Controller mengekspor filtered (seluruh hasil,
bukan shown/per halaman) melalui teacherAssignmentHistoryWorkbook.js dan util
workbook/download bersama. Jabatan lengkap dipisah baris dalam sel Excel.
Hasil kosong divalidasi lewat useFeedback; kegagalan menjadi modal dan sukses
menjadi toast. Guard ref mencegah unduhan ganda selama pembuatan file.
Pilihan tahun tidak memanggil activateYear.

Sidebar, daftar navigasi yang sudah tersedia, pencarian navbar dan katalog
akses ditambahkan pada modul masing-masing. Feature assignment_history
memiliki aksi read/export/manage; manage mewakili penyalinan. Izin masih
prototipe sebagaimana menu lainnya.

## Penyalinan ke tahun aktif

RowActionMenu menyediakan Detail dan Salin Penugasan. Controller openRowCopy
memanggil carryForward.open([row]), sementara openCopy toolbar tetap memakai
baris yang dicentang. Keduanya berbagi planner, modal, validasi dan commit yang
sama; tidak ada handler penyalinan baru yang menggandakan aturan.

Checkbox menyimpan ID pasangan guru/tahun. Header memilih halaman saat ini;
tombol pilihan seluruh hasil memakai filtered lintas halaman. Penggantian
filter mengosongkan pilihan agar data tersembunyi tidak ikut disalin.

`models/assignmentCarryForward.js` membuat kandidat dari relasi sumber asli,
bukan teks jabatan pada tabel. Kandidat memiliki ID stabil berdasarkan jenis,
teacherId dan className/roleId. Planner murni memeriksa tahun sumber lebih lama
dari tahun aktif, sumber masih ada, guru aktif, kelas/jabatan tersedia, relasi
duplikat dan konflik wali. Aturan wali memakai validateAssignment bersama,
tanpa allowMove. Relasi jabatan bersifat banyak-ke-banyak.

`controllers/useAssignmentCarryForward.js` menyimpan snapshot sumber/tujuan,
kandidat dan ID yang dicentang. Setiap render menghitung ulang pratinjau dari
state terkini. `AssignmentCarryForwardDialog` memakai FormDialog/InfoHint dan
token bersama, dengan pilihan tiap penugasan dan alasan baris yang terhalang.
Baris terhalang tidak dicentang otomatis. Penugasan terpilih yang menjadi
invalid tetap dapat dilepas centangnya. Simpan memeriksa tahun aktif tetap sama,
minimal satu pilihan, serta seluruh masalah sebelum mutasi.

Sebelum commit, prepareInitialAssignments memvalidasi rencana koordinator
melalui pipeline append provider yang sama dengan Tambah/Impor Guru. Kemudian
TeachersProvider.changeAssignments menerapkan wali yang valid dan menyelaraskan
label peran wali; commitInitialAssignments menambahkan koordinator. Keduanya
berjalan sinkron dalam event React yang sama setelah seluruh validasi selesai.
Relasi tahun sumber tidak dimutasi; penugasan tujuan tidak ditimpa. Ini transaksi
state frontend, belum transaksi database. Tidak membuat guru atau kredensial baru.

Uji pilihan sebagian/semua hasil, lintas halaman, Batal, tidak memilih,
campuran/sama/tahun mendatang, guru nonaktif, sumber berubah, kelas/jabatan
hilang, konflik wali, pengulangan salin, beberapa guru/koordinator, dan hasil
terhubung di Wali Kelas/Master Jabatan/Detail Guru. Periksa nol mutasi jika salah
satu pilihan invalid. Tutup tahun dan audit permanen belum diimplementasikan.

TeacherAssignmentsDetail memakai activeIntakeYear, tanpa state detailYear,
dropdown tahun, atau link Kelola. Label tahun berupa teks agar jelas sumber
informasinya. Edit Guru tetap biodata; penugasan diedit di menu masing-masing.

## Fixture penugasan

`src/data/assignment-examples.js` menyimpan relasi dummy tanpa salinan identitas
guru: 16 pasangan guru/tahun pada 2024/2025 dan 2025/2026. MasterDataProvider
mengambil 12 relasi wali; createCoordinatorAssignmentExamples memetakan nama
jabatan melalui coordinatorRoleKey ke katalog saat ini menjadi 9 relasi
koordinator. Setiap provider membuat objek state baru agar fixture tidak ikut
berubah. Riwayat tetap membaca relasi bersama, tanpa fallback data pada view.
Tahun aktif 2026/2027 tidak diberi penugasan contoh. Fixture bukan data penugasan
asli dari Excel dan kembali dimuat saat provider dibuat ulang.

## Verifikasi

Uji keadaan kosong, penugasan guru di beberapa tahun, penggabungan wali dan
beberapa koordinator pada satu baris, perubahan/pelepasan penugasan, guru
dihapus, filter/pencarian/reset, sinkronisasi jumlah baris atas/bawah, dan
navigasi sidebar/navbar. Periksa Detail Guru hanya menunjukkan tahun aktif.
Pastikan lebar halaman ponsel tetap normal dan tabel digulir lokal. Jalankan
lint/build frontend dan build Docusaurus. Hasil aktual ada pada catatan perubahan.

Halaman ini meninjau keadaan penugasan per tahun yang masih tersimpan, bukan
audit setiap edit atau snapshot historis. Identitas selalu terkini. Penyimpanan
tetap memori; reload/logout mereset data. Audit permanen memerlukan desain
penyimpanan backend tersendiri dan belum diimplementasikan.
