---
title: 14. Riwayat Penugasan
sidebar_position: 14
---

## Catatan periode penugasan frontend

`utils/assignmentTimeline.js` berisi rekonsiliasi murni yang dipakai tiga
pemilik relasi: MasterDataProvider untuk wali, CoordinatorsProvider untuk
jabatan, serta SubjectTeachersProvider untuk mapel. Masing-masing menyimpan `{assignments, history}` dalam satu state.
Daftar `assignments` tetap untuk editor/konflik/salin; `history` mempertahankan
periode berakhir. Tidak ada efek pemantau perubahan yang dapat kehilangan
kejadian ketika beberapa mutasi dibatch React. Tidak mengubah backend.

Setiap record memiliki id, key jenis/guru/tahun/tujuan, label tugas, startedAt/
startedBy, endedAt/endedBy dan endReason. Fixture diawali startedAt null; waktu
baru ISO dicatat saat mutasi dan ditampilkan WIB. Nama berubah mengakhiri label
lama dan membuka label baru. No-op tidak membuat periode. Penugasan kembali
mendapat id periode baru. Record berakhir tidak ditulis ulang oleh helper.

Semua jalur mapel (tambah, edit, impor dan pengakhiran) melalui SubjectTeachersProvider
dengan label mapel/kelas/semester. Salin belum mencakup mapel.
Semua jalur wali (tambah, edit, massal, impor/awal dan salin) melalui updater
MasterDataProvider. Semua jalur jabatan (edit/massal, impor/awal dan salin)
melalui updater CoordinatorsProvider dengan label katalog pada saat mutasi.
Callback fungsional menjaga state relasi dan history tetap bersama. Penghapusan
guru yang memiliki riwayat wali/jabatan/mapel ditahan; Coordinator dan Guru Mapel mendaftarkan ID
guru dan tahun dari seluruh history melalui callback referensi Master yang
stabil. Nama guru terkini tetap dibaca melalui ID, bukan snapshot biodata.

`teacherAssignmentHistory.js` menggabungkan ketiga history menjadi guru/tahun,
meringkas label tugas tanpa menggandakan dan menentukan recorded/mixed/ended.
Label publiknya Aktif/Sebagian Berakhir/Berakhir; key internal tidak berubah.
assignmentPeriodStatus memakai label model yang sama untuk detail periode dan
Excel. Aktif berlaku pada tahun ajaran baris tersebut, bukan status akun atau
kepegawaian maupun penanda tahun aktif aplikasi.
Detail menampilkan seluruh periode, termasuk berulang untuk tugas yang sama.
Ekspor memakai satu baris per periode agar waktu/pelaku tidak hilang. Hook
riwayat dan penyalinan memeriksa peran Admin/Superuser; salin memakai relasi
yang belum diakhiri dan memvalidasi konflik seperti sebelumnya.

Riwayat ini tetap hanya sesi frontend; reload/logout mengembalikan fixture.
Tidak ada transaksi/audit permanen atau jaminan idempotensi lintas perangkat,
tanggal SK, penguncian/tutup tahun atau penghentian tugas otomatis dari akun.

## Struktur dan dependensi

Route tipis `app/(dashboard)/guru/riwayat-penugasan/page.jsx` memakai ekspor
TeacherAssignmentHistoryView dari index publik teachers. Model
teacherAssignmentHistory.js mengelompokkan pasangan teacherId/year dari catatan
periode wali, jabatan dan mapel, termasuk yang berakhir. Identitas terkini dibaca
dari Data Guru; label tugas disimpan per periode. Satu baris per guru/tahun,
urut tahun terbaru lalu nama. Guru tanpa catatan tugas tidak dibuatkan baris.

Hook useTeacherAssignmentHistory membaca TeachersProvider, MasterDataProvider,
CoordinatorsProvider dan SubjectTeachersProvider untuk menyusun riwayat. Filter tahun
dan status/pencarian, pagination serta batas halaman ada di controller. View memakai
PageSizeSelect/Pagination, ClearableInput, InfoHint dan token tampilan bersama.
Isi sel tabel rata tengah secara vertikal, termasuk checkbox, teks, dan aksi.
Tabel memakai table-layout fixed dan lebar kolom terkontrol, dengan gulir lokal
pada layar kecil. Kolom NIY tersendiri setelah Guru membaca teacher.nip_niy,
tanpa menyalin data identitas. Ringkasan jabatan satu baris memakai ellipsis dan badge jumlah
tambahan. Klik ringkasan maupun RowActionMenu → Detail membuka komponen
AssignmentHistoryDetail melalui FormDialog/StaticField bersama. Controller
menyimpan ID terpilih dan membaca detail dari catatan periode terkini. Status
recorded/mixed/ended diturunkan dari catatan yang belum/sudah berakhir. Detail
menampilkan seluruh periode dan waktu pencatatan, dengan gulir lokal tabel.

ActionToolbar menyediakan Ekspor. Controller mengekspor filtered (seluruh hasil,
bukan shown/per halaman) melalui teacherAssignmentHistoryWorkbook.js dan util
workbook/download bersama. Excel satu baris per periode tugas, bukan per
guru/tahun, dengan label, status, waktu WIB, keterangan dan pelaku tanpa akun.
Hasil kosong divalidasi lewat useFeedback; kegagalan menjadi modal dan sukses
menjadi toast. Guard ref mencegah unduhan ganda selama pembuatan file.
Pilihan tahun tidak mengubah periode aktif melalui saveAcademicPeriod.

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
bukan teks jabatan pada tabel atau catatan periode berakhir. Jika semua tugas
berakhir, hook menampilkan validasi tanpa membuka modal kosong. Kandidat memiliki ID stabil berdasarkan jenis,
teacherId dan className/roleId. Planner murni memeriksa tahun sumber lebih lama
dari tahun aktif, sumber masih ada, akun dan kepegawaian guru Aktif, kelas/jabatan tersedia, relasi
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
dropdown tahun, atau link Kelola. Label tahun berupa badge agar jelas sumber
informasinya. Edit Guru tetap biodata; penugasan diedit di menu masing-masing.

## Fixture penugasan

`src/data/assignment-examples.js` menyimpan relasi dummy tanpa salinan identitas
guru: 16 pasangan guru/tahun pada 2024/2025 dan 2025/2026. MasterDataProvider
mengambil 12 relasi wali; createCoordinatorAssignmentExamples memetakan nama
jabatan melalui coordinatorRoleKey ke katalog saat ini menjadi 9 relasi
koordinator. Setiap provider membuat objek state baru agar fixture tidak ikut
berubah. Masing-masing sekaligus membuat history fixture dengan startedAt null,
tanpa mengarang tanggal tugas lama. Riwayat tidak memakai fallback pada view.
Wali/jabatan tahun aktif 2026/2027 tidak diberi penugasan contoh. Guru Mapel
menambahkan 5 pasangan Ganjil pada 4 guru tahun tersebut; total awal riwayat
menjadi 20 baris guru/tahun. Fixture bukan data penugasan
asli dari Excel dan kembali dimuat saat provider dibuat ulang.

## Verifikasi

Uji keadaan kosong, penugasan guru di beberapa tahun, penggabungan wali dan
beberapa koordinator pada satu baris, perubahan/pelepasan penugasan, guru
dihapus, filter/pencarian/reset, sinkronisasi jumlah baris atas/bawah, dan
navigasi sidebar/navbar. Periksa Detail Guru hanya menunjukkan tahun aktif.
Pastikan lebar halaman ponsel tetap normal dan tabel digulir lokal. Jalankan
lint/build frontend dan build Docusaurus. Hasil aktual ada pada catatan perubahan.

Halaman ini mempertahankan periode tugas yang diganti/diakhiri selama sesi
frontend, termasuk nama tugas sebelumnya. Simpan tanpa perubahan tidak membuat
periode. Identitas guru selalu terkini. Penyimpanan tetap memori; reload/logout
mereset data. Audit permanen memerlukan backend tersendiri dan belum dibuat.

## Sumber tambahan Guru Mapel

SubjectTeachersProvider menjadi sumber ketiga history. buildTeacherAssignmentHistory menerima subjectHistory opsional dan mengelompokkan kind mapel menjadi subjects. assignmentKindLabel dipakai Detail dan Excel. Mekanisme periode dipakai ulang tanpa mengubah cakupan Salin, yang masih wali/jabatan. Lihat [modul Guru Mapel](24-modul-subject-teachers.md).
