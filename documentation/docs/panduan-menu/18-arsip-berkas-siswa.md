---
title: 18. Arsip Berkas Siswa
sidebar_position: 18
---

## Tujuan dan kondisi saat ini

Menu **Berkas Siswa** mengelola ijazah depan, transkrip dan KK milik siswa
yang terdaftar di [Data Siswa](15-data-siswa.md). Halaman `/berkas_siswa`
mengikuti halaman aktif SI-MATSAMA di WSL, bukan tampilan kartu versi lama.
Data awal memakai siswa contoh yang sama; berkas awal kosong. Tidak ada
berkas pribadi dari aplikasi sumber yang disalin.

Ini **pratinjau frontend**. Unggah menyimpan objek file di memori browser;
lihat, penggabungan PDF, ZIP dan cetak menggunakan file yang benar-benar dipilih.
Belum ada unggah cloud, database, antrean pekerjaan atau autentikasi server.

## Catatan rencana: pemulihan berkas otomatis oleh sistem

Ringkasan rancangan juga tersedia di aplikasi melalui **Berkas Siswa →
Pemantauan Berkas**. Halaman tersebut berisi kartu alur, tabel penanganan kendala,
peran admin dan kondisi implementasi; belum menampilkan status worker nyata.

**Keputusan pengguna, 25 Desember 2026 — wajib dibawa ke tahap backend.**
Penanganan yang sebelumnya dilakukan lewat menu Pemantauan Berkas Siswa
direncanakan menjadi tanggung jawab sistem, dengan prinsip idempotensi seperti
yang diinginkan pada RADISTER: mengirim ulang perintah yang sama tidak membuat
upload, pemindahan, penghapusan atau restore ganda. Ini arah rancangan, bukan
pernyataan bahwa implementasi RADISTER sudah disalin atau diperiksa di sini.

Operator cukup melakukan tindakan utama dari Berkas Siswa, Arsip Tersimpan
atau Sampah Berkas. Sistem mencatat pekerjaan, memeriksa hasil, melanjutkan
tahap yang tertunda dan mencoba ulang kegagalan sementara secara otomatis.
Menu Pemantauan menjadi sarana melihat status/diagnostik dan menangani
pengecualian yang membutuhkan keputusan, bukan langkah wajib setiap upload.

Contoh mengganti KK: sistem memastikan KK baru dan metadata tersimpan, lalu
menjadwalkan pembersihan KK lama sebagai pekerjaan terpisah. Jika pembersihan
tertunda, statusnya **“Berkas tersimpan; pembersihan masih diproses”**.
Operator tidak diminta mengunggah ulang KK baru yang sudah berhasil.

| Penanganan pada sumber SI-MATSAMA | Rencana pada remake |
| --- | --- |
| Ulangi pembersihan | Worker menjadwalkan ulang otomatis setelah memastikan file lama tidak dipakai |
| Pulihkan lokasi file | Sistem memeriksa lokasi aktual dan referensi, lalu melanjutkan atau memulihkan sesuai tahap yang tercatat |
| Lanjutkan restore | Worker melanjutkan pekerjaan restore yang sama, tanpa membuat pemulihan baru |
| Upload terputus | Sistem memeriksa hasil penyimpanan/metadata sebelum menentukan perlu kirim ulang |
| Periksa data / ulangi perintah | Sistem mengembalikan hasil operasi yang sama atau status belum pasti; perintah bisnis baru tidak diulang diam-diam |
| Konflik pemilik file / identitas / lokasi | Ditahan untuk pemeriksaan admin, tanpa penghapusan atau pemindahan otomatis yang belum aman |

Permintaan file ulang hanya muncul jika sistem sudah memastikan file belum
tersimpan atau salinan file memang perlu dikirim kembali. Status terputus/gagal
tidak membuktikan bahwa belum ada perubahan. Koneksi terputus atau klik ganda
tidak boleh membuat operator mengulang seluruh pekerjaan dari awal.

Catatan sumber yang diberikan pengguna mencakup proses Upload, Pembersihan,
Pemindahan/Pemulihan Lokasi, Riwayat Pemindahan dan Restore. Satu siswa bisa
memiliki beberapa proses; ringkasan menghitung **proses, bukan siswa**.
Pemantauan global ditujukan kepada Admin/Superuser; pengguna lain melihat
Riwayat Upload miliknya sesuai izin. Tampilan dapat tetap memisahkan Perlu
pemeriksaan, Sedang berjalan, Selesai/dipulihkan dan Semua riwayat, dengan
pencarian siswa/NISN/kode proses serta filter jenis proses.

Detail mempertahankan ID proses, siswa/berkas, tahap/status, kendala, jumlah
percobaan/batas, waktu pembaruan dan jadwal berikutnya. **Dijadwalkan bukan
berarti selesai.** Pemantauan hanya membaca dan mengirim permintaan yang
diizinkan backend; worker yang menjalankan pekerjaan. Refresh halaman tidak
mengaktifkan worker. Jika worker berhenti, sistem perlu mendeteksi dan memberi
peringatan operasional, bukan membiarkan pekerjaan tampak berhasil.

Pada sumber menurut catatan pengguna, daftar diperiksa sekitar 15 detik dan
ringkasan 30 detik ketika halaman terlihat. Angka tersebut adalah referensi
perilaku sumber, bukan polling yang sudah berjalan di remake. Runtime worker,
antrean sumber dan kesetaraan dengan RADISTER belum diverifikasi pada pekerjaan
dokumentasi ini. Frontend sekarang masih memakai memori/dummy; backend Go,
database, worker, idempotensi dan pemulihan otomatis **belum diimplementasikan**.
Rincian rancangan teknis ada pada
[catatan backend pemulihan otomatis](../frontend/18-modul-student-files.md#rencana-backend-idempotensi-dan-pemulihan-otomatis).

## Mencari dan memeriksa kelengkapan

1. Buka **Berkas Siswa** melalui sidebar. Kolom pencarian navbar kini mencari
   nama, NISN, induk atau kelas dalam berkas siswa. Pada ponsel, tekan ikon
   kaca pembesar untuk membuka pencarian. Keluar dari halaman ini mengembalikan
   pencarian halaman biasa.
2. Gunakan jumlah tampilan, urutan, Kelas, Bagian, Tahun Ajaran dan
   **Filter keterangan**. Bagian baru bisa dipilih setelah Kelas.
   Pada layar sempit, tombol filter membuka panel; tidak ada geser horizontal
   pada area filter. Tabel tetap dapat digeser untuk membaca semua kolom.
3. Tabel menampilkan No, Induk, NISN, Nama, Kelas, Tahun Ajaran,
   Ijazah Depan/Transkip, KK, Keterangan dan Aksi. Ejaan **Transkip** pada
   header mengikuti sumber; tindakan memakai **Transkrip**.
4. Tanda centang berarti berkas tersedia; abu-abu berarti keterangan menyebut
   bagian tersebut blur. Tanda garis berarti belum ada file.
   Keterangan dipilih pengguna, bukan hasil pemeriksaan gambar otomatis.
5. Jumlah tampilan di footer sama dengan pilihan di atas. Checkbox di kiri memilih
   baris; checkbox header memilih/melepas seluruh baris pada halaman yang sedang
   terlihat. Tanda sebagian muncul bila hanya beberapa baris dipilih. Pilihan
   bertahan saat pindah halaman/filter dan hilang bila record tidak lagi aktif.
   Checkbox ditambahkan atas permintaan pengguna setelah penyesuaian sumber.
   Saat ini pilihan belum dihubungkan ke tindakan massal: ZIP/cetak/hapus kelas
   tetap memakai cakupan kelas/halaman yang dijelaskan di bawah.

## Edit dan unggah

1. Tekan titik tiga pada siswa, lalu **Edit & Upload**.
2. Periksa identitas. NISN, Induk, Nama, Kelas dan Tahun ditampilkan sebagai
   informasi tetap. Perubahan identitas dilakukan di Data Siswa; aplikasi
   sumber juga menolak perubahan identitas siswa yang sudah terhubung.
3. Pilih Keterangan, lalu salah satu mode:

   - **Lengkap (Satu file)**: satu file untuk depan dan transkrip.
   - **Hanya Depan**: mengganti bagian depan saja.
   - **Depan + Belakang**: dua file terpisah. Bila memilih file baru,
     keduanya harus diisi.
   - **Hanya Transkrip**: mengganti transkrip saja.

4. Pilih KK bila diperlukan. Format PDF/JPG/JPEG/PNG, maksimal **1 MB per file**.
   File yang tidak dipilih ulang tetap disimpan. Keterangan dapat disimpan
   tanpa memilih file baru.
5. Tekan **Simpan**. Mengganti file lama memunculkan konfirmasi **Timpa**;
   Batal mempertahankan file lama. Kesalahan ditampilkan dalam modal.

Contoh: pilih Aditya Pratama, mode Lengkap (Satu file), unggah ijazah PDF dan
KK, pilih Lengkap, lalu Simpan. Kedua kolom ijazah dan kolom KK mendapat centang.
Keterangan Lengkap tetap merupakan pernyataan pengisi.

Jika file terlalu besar, modal menyediakan **Lihat cara kompres disini**.
Panduan dua gambar memiliki navigasi dan pembesaran; tautan kompres membuka
situs eksternal. Aplikasi ini tidak mengirim file ke situs tersebut secara otomatis.

## Lihat, download dan cetak

- Aksi **Lihat Ijazah Depan / Lihat Transkrip / Lihat KK** membuka file di tab baru.
  Aksi lihat tidak tersedia bila file belum ada.
- **Download** menghasilkan ijazah PDF gabungan dan KK dalam format aslinya.
  File ijazah utuh tidak digandakan menjadi dua halaman. Bila hanya sebagian
  tersedia, bagian yang tersedia tetap diunduh disertai informasi singkat.
- Pilih satu kelas sebelum **Download ZIP**. ZIP berisi folder
  per siswa, ijazah gabungan dan KK. File kosong tidak dibuat.
- **Cetak Tabel** mencetak halaman tabel yang sedang terlihat,
  bukan seluruh halaman pagination. Pilih satu kelas dengan satu tahun yang
  jelas. Wali diambil dari penugasan kelas/tahun yang sama; hubungan wali yang
  tidak dapat diverifikasi harus diperbaiki dahulu. Cetak mengikuti kepala
  sekolah dan nama sekolah bawaan sumber, belum pengaturan identitas sekolah.
  Layout mengikuti SI-MATSAMA: judul/kop bergaris, kelas dan wali di kiri,
  tanggal di kanan, header tabel abu-abu dengan Ijazah Depan/Belakang,
  badge keterangan berwarna serta tanda tangan kepala madrasah dan wali.
  Berlaku juga untuk Cetak Tabel di Arsip Tersimpan. Checkbox dan tombol aksi
  tidak dicetak. Margin halaman 5 mm dengan ruang dalam 20 px mengikuti sumber;
  ukuran kertas checklist mengikuti pilihan dialog browser. Aktifkan cetak
  latar belakang bila printer/browser tidak menampilkan warna badge.

## Tambah dari Master Data Siswa

**Tambah Siswa** di header membuka **Tambah Siswa Baru** untuk memilih identitas
dari Master Data Siswa. Menu Berkas Siswa tidak menyediakan impor Excel;
penambahan/impor biodata dilakukan satu kali melalui Data Siswa.

1. Pilih kelas dan tahun ajaran. Kelas mengikuti filter bagian bila sudah dipilih;
   tahun mengikuti filter atau tahun aktif.
2. Pilih Nama Siswa dari daftar master pada kelas/tahun tersebut. NISN dan Induk
   otomatis mengikuti siswa yang dipilih dan tidak dapat diketik ulang.
3. Pilih Keterangan serta file ijazah/KK seperti alur edit, lalu tekan **Tambah**.
   Bila record berkas siswa sudah aktif, record yang sama diperbarui; tidak
   menggandakan identitas atau akun. Mengganti file tetap meminta konfirmasi Timpa.
4. Mengganti kelas/tahun mengosongkan pilihan siswa supaya identitas tidak tertukar.

Pratinjau baru memiliki daftar siswa kelas **tahun aktif**. Memilih tahun lain
tidak mengarang hubungan kelas historis; daftar siswa akan kosong. Tambahkan
biodata/akun baru melalui Data Siswa, lalu pilih siswa tersebut di modal ini.
Data Siswa baru tidak otomatis menjadi record berkas sebelum ditambahkan.
Record yang sudah diarsipkan/dihapus tidak dipulihkan lewat tombol Tambah.

## Arsip, kenaikan kelas dan hapus

Admin/Superuser mendapat tindakan berikut setelah memilih satu kelas:

1. Kelas 9: **Arsipkan Kelas** mengeluarkan berkas kelas/tahun tersebut dari daftar
   aktif. Induk dan NISN harus tersedia. Ulangi untuk seluruh bagian kelas 9.
2. Kelas 8: **Naikkan Kelas 8 → 9** memindahkan **seluruh tingkat 8** pada tahun
   asal, bukan hanya bagian kelas yang dipilih. Kelas 9 tahun asal harus sudah kosong.
3. Kelas 7: **Naikkan Kelas 7 → 8** memindahkan seluruh tingkat 7 setelah tingkat
   8 dan 9 tahun asal kosong. Tahun tujuan berikutnya serta kelas tujuan dengan
   bagian yang sama harus tersedia di master. Contoh 2026/2027 → 2027/2028.
4. **Hapus** per siswa memindahkan record berkas ke status Sampah.
   **Hapus Semua Data** mencakup seluruh record aktif kelas terpilih,
   termasuk saat filter tahun dipilih, mengikuti cakupan tindakan sumber.
   Selalu baca konfirmasi. Identitas dan akun pada Data Siswa tidak ikut dihapus.

Semua tindakan tersebut meminta konfirmasi dan hanya mengubah state pratinjau.
Kenaikan kelas memperbarui kelas siswa bersama; tahun masuk biodata tidak berubah.
Halaman **Arsip Tersimpan** sudah tersedia. Riwayat dan Monitor Proses
serta pemulihan record masih belum dibuat.

## Penyimpanan dan batas pemeriksaan

Navigasi internal dan logout/login internal mempertahankan state berkas pada
tab yang sama. Memuat ulang halaman menghapus seluruh perubahan/file sementara.
Jangan gunakan pratinjau ini sebagai penyimpanan arsip sebenarnya.
Pembatasan peran hanya simulasi frontend, belum perlindungan data server.

Rincian acuan sumber, penyesuaian komponen bersama dan pemeriksaan tersedia di
[modul student-files](../frontend/18-modul-student-files.md).

## Log Upload Berkas

Buka Berkas Siswa → Log Upload Berkas. Tabel/filter/toolbar selalu tampil, dengan
12 log dummy berstatus Diproses, Tersimpan, Gagal dan Terputus. Upload yang berhasil
disimpan pada daftar aktif menambah log simulasi pada store yang sama. Tanggal
ditampilkan dalam Asia/Jakarta, filter Tanggal/Bulan/Tahun memakai tanggal kalender.
Cari nama/NISN/keterangan, pilih status dan urutan nama atau tanggal dua arah.
Ekspor Excel mengunduh seluruh hasil filter, bukan hanya halaman atau checkbox.
Periksa membersihkan pilihan dan memberi informasi bahwa ini masih pratinjau.
Detail menampilkan informasi yang tersedia. **Hapus Log** memberi modal bahwa
penghapusan log belum didukung, mengikuti batas kontrak sumber. Tidak ada log yang dihapus.
Tindakan Tunggu/Unggah ulang/Hubungi admin pada dummy hanya informasi skenario,
belum tautan retry server. File/proses server tidak dikarang. Reload mengembalikan
dummy dan menghapus log simulasi. Ini belum audit trail server.

Admin/Superuser membuka Berkas Siswa → Sampah. Tabel, filter kelas/bagian,
tahun, urutan, keterangan, pagination dan toolbar selalu tampil saat kosong.
Enam data dummy berawalan TRASH disediakan untuk pratinjau, dengan PDF DUMMY
sesuai keterangan. Data yang dihapus dari daftar aktif masuk store sampah yang sama.

Centang baris lalu pilih Pulihkan Terpilih atau Hapus Permanen.
Aksi per baris juga tersedia melalui titik tiga. Keduanya meminta konfirmasi.
Pulihkan mengembalikan record/file ke Berkas Siswa aktif; hapus permanen hanya
menghapus record/file berkas, bukan biodata/akun siswa. Tanpa pilihan muncul
modal validasi. Pilih Batal untuk mempertahankan data. Setelah semua record
dipulihkan/dihapus, tabel dan toolbar tetap tersedia. Perubahan hanya memori;
reload mengembalikan fixture. Belum ada pemulihan atau penghapusan pada server.

## Arsip Tersimpan

Buka Berkas Siswa → Arsip Tersimpan. Tabel, filter dan toolbar selalu tampil,
termasuk saat arsip kosong. Pilih tahun pada filter untuk membatasi daftar.
Contoh: pilih Kelas 9, Bagian A pada daftar aktif, lalu Arsipkan Kelas dan
konfirmasi. Buka Arsip Tersimpan, pilih tahun yang sama: siswa kelas IX A
berpindah dari daftar aktif ke arsip.

Untuk melihat tampilan, tersedia **12 data dummy** pada tahun 2025/2026 dan
2024/2025, kelas IX A/IX B. Identitas fiktif memakai Induk DUMMY-001 dan seterusnya.
Data ini tidak membuat akun siswa atau memindahkan siswa aktif. PDF contoh
bertanda DUMMY dibuat lokal sesuai keterangan: Kurang KK memiliki depan/transkrip;
Kurang Ijazah Depan memiliki transkrip/KK; Kurang Ijazah Belakang memiliki
depan/KK. Belum Lengkap memakai contoh tanpa berkas. Centang hanya muncul
ketika objek PDF contoh tersedia; lihat/download memakai file contoh tersebut.
Variasi keterangan hanya contoh tampilan, bukan hasil verifikasi berkas.
Data contoh kembali saat reload; file PDF pribadi tidak disertakan.

Filter kelas/bagian, urutan, keterangan, pencarian navbar dan pagination
memakai komponen yang sama. Halaman utama dapat menyaring semua tahun; rute
arsip per tahun tetap mengunci tahun sesuai alamat yang dibuka. Aksi baris
hanya Lihat Ijazah Depan, Lihat Transkrip, Lihat KK dan Download; toolbar
menyediakan ZIP kelas serta cetak halaman terlihat. Pilih kelas sebelum ZIP/
cetak. Tidak ada tambah, edit/upload, hapus, kenaikan atau restore pada arsip,
mengikuti mode baca sumber. Arsip kosong menampilkan pesan kosong.

Snapshot identitas/kelas disimpan ketika diarsipkan, termasuk nama kelas dan
file yang tersedia. Data tetap memori frontend, bertahan navigasi internal dan
hilang setelah reload. Ini belum penyimpanan arsip permanen.

Filter Kelas/Bagian memakai komponen bersama: Bagian aktif setelah Kelas
dipilih, opsinya mengikuti kelas tersebut dan direset saat Kelas berubah.
Perubahan berlaku pula di ponsel melalui panel filter yang sama.
