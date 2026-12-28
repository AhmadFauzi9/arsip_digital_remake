---
title: 34. Cetak Raport
sidebar_position: 34
---

## Tujuan

Cetak Raport menyajikan raport STS dari nilai dan data pendukung pada
[Leger Nilai](33-leger-nilai.md). Data siswa mengikuti ID pada master siswa;
menu ini tidak membuat salinan biodata atau nilai yang dapat diedit sendiri.

Admin/Superuser dapat membuka seluruh kelas. Wali Kelas hanya melihat kelas
penugasannya pada tahun aktif. Guru Mapel tanpa tugas wali dan siswa tidak
mendapatkan data raport pada halaman ini. Pembatas ini masih simulasi frontend.

## Langkah penggunaan

Siapkan [Pengaturan Raport](35-pengaturan-raport.md) terlebih dahulu untuk kop,
tanggal, tanda tangan dan ketentuan data pendukung yang wajib sebelum cetak.

1. Buka **Penilaian & Raport → Cetak Raport**.
2. Pilih **Kelas**, kemudian **Bagian** bila ingin membatasi satu rombel.
   Tanpa filter, semua kelas yang boleh diakses ditampilkan. Tahun dan semester
   mengikuti Periode Akademik aktif.
3. Cari nama, NIS atau kelas bila diperlukan. Pilihan jumlah tampilan di atas
   dan bawah tabel memakai nilai yang sama.
4. Buka dropdown **Aksi → Pratinjau** atau **Cetak / PDF** untuk satu siswa.
   Keduanya membuka pemeriksaan raport terlebih dahulu sebelum mencetak.
5. Gunakan **Cetak Raport** pada toolbar untuk seluruh hasil filter, termasuk
   siswa pada halaman tabel lain. Tombol sebelumnya/berikutnya meninjau siswa.
6. Tekan **Cetak / Simpan PDF**, lalu pilih printer atau Simpan sebagai PDF di
   dialog browser. Satu siswa memakai satu lembar A4 portrait dengan renderer
   RADISTER yang juga digunakan pada Leger Nilai.
7. **Ekspor Excel** mengunduh leger seluruh hasil filter, mencakup nilai mapel,
   jumlah, rata-rata dan peringkat. Sheet Periode mencatat tahun dan semester.

Contoh: pilih Kelas 7 dan Bagian A. Data dummy berisi 22 siswa beserta nilai
bervariasi, termasuk nilai di bawah KKM. Walaupun tabel hanya menampilkan 10
baris, Cetak Raport dan Ekspor Excel tetap mencakup 22 siswa bila pencarian kosong.
Peringkat dan jumlah siswa pada raport tetap dihitung dari seluruh rombel,
bukan dari hasil pencarian atau halaman tabel.

## Hubungan dengan leger dan arsip

Perubahan nilai, ekskul, akhlak, absensi atau memo pada Leger langsung dibaca
kembali ketika membuka menu/pratinjau ini. Jika sumber berubah setelah
pratinjau dibuka, cetak ditolak dan pengguna diminta membuka pratinjau kembali.
Tombol tetap dapat ditekan ketika hasil kosong; alasannya tampil di modal validasi.

Pratinjau dapat dibuka saat data belum lengkap. Ketika mencetak, seluruh nilai
mapel aktif wajib terisi dan bagian pendukung mengikuti Pengaturan Raport.
Nilai/absensi 0 sah. Kunci leger belum menjadi syarat cetak pratinjau. Kop,
tanggal, kepala dan tanda tangan membaca pengaturan tersimpan; yang belum diisi
tetap kosong, tanpa membuat identitas atau tanda tangan palsu.

Cetak belum menerbitkan PDF server atau menambahkan berkas otomatis ke Arsip
Raport STS. Edit/hapus identitas atau keanggotaan siswa tetap melalui Data Siswa;
menu ini tidak menyediakan mutasi siswa. Arsip PDF dan penerbitan resmi tetap
menjadi tahap berikutnya. Pemeriksaan kelengkapan serta gambar tanda tangan
berjalan lokal; ini bukan validasi tanda tangan atau publikasi server.

## Penyimpanan dan pemeriksaan

Semua data masih mengikuti provider frontend, hilang saat reload, dan tidak
terhubung autentikasi nyata, MySQL atau backend Go. Ekspor dan cetak menghasilkan
file lokal lewat browser. Pemeriksaan teknis dicatat pada
[Modul Cetak Raport](../frontend/28-modul-report-printing.md).
