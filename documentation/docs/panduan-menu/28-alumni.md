---
title: 28. Alumni
sidebar_position: 28
---

## Tujuan

**Master Data → Data Siswa → Alumni** (`/master_siswa/alumni`) menampilkan
siswa kelas 9 yang sudah ditetapkan lulus. Alurnya mengikuti RADISTER,
dengan desain tabel, filter, toolbar dan dropdown aplikasi Arsip Digital.
Halaman dan penetapan tersedia untuk Admin/Superuser. Wali Kelas, Guru Mapel
dan Siswa tidak memperoleh menu atau akses halaman ini pada pratinjau.

Daftar awal berisi tiga alumni fiktif: Ahmad Zulfikar (IX A, 2024/2025),
Salsabila Rahma (IX B, 2025/2026), dan Muhammad Faris (IX A, 2025/2026).
NISN dan L/P terisi untuk mencoba tabel, pencarian dan filter tahun. Detail
memuat catatan DATA DUMMY; akun ketiga contoh alumni nonaktif secara bawaan.
Contoh ini juga tampil sebagai identitas yang sama di Data Siswa dan Kleper.
Gunakan siswa aktif kelas IX A/IX B di Data Siswa untuk mencoba penetapan baru;
tidak ada kelulusan otomatis saat tahun aktif berganti.

## Menetapkan alumni

1. Buka **Data Siswa**, periksa tahun aktif pada Periode Akademik.
2. Tekan toolbar **Tetapkan Alumni** (ikon topi wisuda).
3. Pilih kelas asal, misalnya **IX A**. Modal hanya menawarkan kelas 9.
   Tahun kelulusan ditampilkan sebagai informasi tetap dari tahun aktif.
4. Siswa aktif kelas tersebut dicentang otomatis. Hapus centang siswa yang
   belum lulus. Checkbox pada modal ini terpisah dari pilihan ekspor/hapus.
5. Tekan **Lanjutkan**, periksa jumlah siswa, kelas dan tahun pada konfirmasi.
   **Batal** kembali ke pilihan tanpa menyimpan; menutup modal juga tidak menyimpan.
6. Tekan **Tetapkan Alumni** pada konfirmasi. Siswa terpilih menjadi Lulus
   dan diberi badge Alumni di Data Siswa. Yang tidak dicentang tetap aktif.
7. Buka **Alumni** untuk memeriksa hasilnya.

Contoh: IX A berisi Fajar Maulana dan Bagas Firmansyah. Hilangkan centang
Bagas; hanya Fajar yang ditetapkan Alumni pada tahun aktif. Data Bagas tetap
aktif dan dapat diproses kemudian. Penetapan ulang siswa yang sudah alumni
ditolak; siswa tersebut tidak dicentang ulang.

NIS, kelas 9 dan tahun master harus jelas sebelum kelulusan, meskipun kebijakan
isian biodata mengizinkan beberapa kolom kosong. Biodata hasil perubahan tetap
divalidasi memakai aturan Master Data Siswa. Tanggal lulus/keluar yang kosong
diisi tanggal penetapan WIB, alasan keluar kosong diisi Lulus. Nilai administrasi
yang sudah terisi dipertahankan. Jika satu siswa gagal validasi, batch pratinjau
dibatalkan seluruhnya; perbaiki data lalu ulangi. Ini penyesuaian frontend,
bukan simulasi transaksi parsial server RADISTER.

## Melihat hasil

- Cari berdasarkan NIS atau nama; filter Tahun Kelulusan awalnya semua tahun.
- Tabel menampilkan No, No. Absen, NIS, NISN, Nama Siswa, L/P, Kelas Terakhir, Tahun Kelulusan,
  tanggal Ditetapkan dan Aksi. Ukuran halaman atas/bawah saling mengikuti.
  NISN dan L/P mengikuti biodata siswa yang sama; L = Laki-laki, P = Perempuan,
  dan data kosong ditampilkan —. Lebar kolom dibagi proporsional, termasuk saat kosong; Nama memakai 23%
  lebar tabel dan nama panjang dapat turun baris.
- Nama siswa atau dropdown **Detail** membuka biodata yang sama dengan Data
  Siswa. Badge tahun dan kelas terakhir menunjukkan konteks kelulusan.
- **Muat Ulang** menutup detail dan membaca state pratinjau terkini, tanpa
  memuat ulang halaman browser atau menghubungi server.
- Tabel, filter dan toolbar tetap tampil ketika hasil kosong.

## Ekspor Excel dan Print

Toolbar menyediakan **Ekspor Excel → Print → Muat Ulang**. Ekspor dan Print
mengambil seluruh hasil pencarian/filter tahun, termasuk halaman lain. Tanpa
filter, seluruh alumni diproses. Hasil kosong menampilkan modal validasi;
tombol tetap aktif. Output memuat No, No. Absen, NIS, NISN, Nama Siswa, L/P, Kelas Terakhir,
Tahun Kelulusan dan Ditetapkan, tanpa Aksi, akun atau password.

Excel berisi lembar Alumni dengan judul dan ringkasan filter. NIS/NISN disimpan
sebagai teks agar nol awal terjaga. Print membuka dialog browser pada A4 portrait
dengan kop sekolah dan tabel bergaris mengikuti gaya cetak SI-MATSAMA bersama.
Ini cetak daftar, bukan cetak biodata/Buku Induk. Periksa pratinjau dan pengaturan
printer sebelum mencetak. Tidak ada perubahan pada data siswa.

Tidak ada Tambah, Edit, Hapus atau Pulihkan pada daftar Alumni, sesuai fungsi
daftar baca di RADISTER. Perbaikan biodata tetap melalui Data Siswa; status,
kelas saat ini dan kelas/tahun keluar alumni menjadi teks tetap saat Edit.
Alumni tidak dapat dihapus melalui Data Siswa untuk menjaga rujukan biodata
dan arsip. Koreksi/pembatalan kelulusan belum disediakan.

Untuk pencatatan kelulusan lama secara manual/impor, status Lulus harus disertai
NIS, kelas keluar tingkat 9 dan Tahun Ajaran Keluar yang tersedia di master.
Tanggal/kewajiban biodata lainnya tetap mengikuti Master Data Siswa. Record
tersebut langsung menjadi Alumni; waktu Ditetapkan adalah waktu pencatatan,
bukan tanggal historis lulus. Impor tetap menambah identitas baru dan tidak
dapat memakai NIS/NISN yang telah dipakai alumni.

## Batas pratinjau dan rencana backend

Identitas, foto, akun dan dokumen tetap merujuk ID siswa yang sama. Penetapan
tidak menggandakan biodata, tidak menyalin nilai/raport, tidak memindahkan berkas
ke arsip/trash, tidak membuat kelas/tahun berikutnya dan tidak mengganti tahun
aktif. Akun siswa yang sudah ada dipertahankan; tidak dibuat peran/portal Alumni
baru. Admin tetap dapat mengatur status akun melalui Data Siswa.

Data kelulusan berada pada state root siswa: navigasi dan logout/login internal
mempertahankannya, reload mengembalikan contoh awal. Belum ada API Go/MySQL,
keanggotaan siswa per tahun/semester, nilai, transaksi, pemulihan/idempotensi
lintas perangkat, maupun Cetak Biodata/Buku Induk. Tombol Cetak Biodata pada
RADISTER belum diadopsi karena templat cetak Data Siswa aplikasi ini belum dibuat.
Kenaikan kelas 7/8 bukan bagian pekerjaan menu Alumni ini.

Backend kelak harus memeriksa kembali peran, identitas, kelas/periode asal dan
keanggotaan aktif setelah tahun kelulusan, menyimpan satu hasil tahunan secara
transaksional/idempoten, menjaga arsip lama, serta menolak pendaftaran baru
pada tahun kelulusan atau sesudahnya bagi identitas alumni. Jangan menganggap
pembatas frontend sebagai otorisasi server.

Teknis: [Modul students](../frontend/17-modul-students.md).

## No. Absen

Kolom **No. Absen** sesudah No membaca record siswa yang sama dengan Data Siswa.
Daftar awal diurutkan menurut nomor absen secara numerik dari kecil ke besar;
nomor kosong tampil — dan berada di akhir. Jika sama, nama/NIS/ID menjadi pembeda.
Ini menggantikan urutan awal berdasarkan tahun/nama; filter tahun tetap tersedia.

Nomor absen tetap dibawa saat penetapan alumni dan tidak diubah oleh pencarian,
filter tahun atau pagination. Untuk koreksi, edit record yang sama pada Data
Siswa → Penerimaan; Detail Alumni tetap baca saja. Nomor bukan hasil menghitung
posisi baris, serta belum merupakan histori keanggotaan kelas per tahun.

Ekspor Excel dan Print mengikuti urutan hasil yang sama dan menyertakan No. Absen.
Tidak ada penomoran ulang otomatis atau perubahan ID/akun siswa.
