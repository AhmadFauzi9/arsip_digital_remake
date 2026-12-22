---
title: 15. Data Siswa dan Biodata Buku Induk
sidebar_position: 15
---

## Tujuan dan acuan

Menu **Master Data → Data Siswa** (`/master_siswa`) mengumpulkan biodata yang
akan digunakan Buku Induk. Masuk sebagai Admin atau Superuser untuk mencoba.
Form mengacu pada label dokumen **BIODATA INDUK SISWA 2021 - Copy.docx** yang
diberikan pengguna: Siswa, Orang Tua/Wali, Masuk Madrasah, dan Meninggalkan
Madrasah. Identitas pribadi dalam dokumen tidak disalin ke data contoh.

Tersedia 12 siswa fiktif. Halaman ini belum mencetak Buku Induk, mengolah leger,
nilai raport, atau menyimpan data ke server.

Setiap siswa kini mempunyai [akun login pratinjau](16-akun-siswa.md), dibuat
otomatis saat tambah/impor. Pengisian biodata mandiri dan koordinasi Wali Kelas/Admin
masih mengikuti [rencana pengembangan](../pengembangan/04-rencana-biodata-mandiri.md).

## Bagian biodata

| Bagian | Isi |
| --- | --- |
| Identitas | NIS, NISN, nama, NIK, KK, jenis kelamin, tempat/tanggal lahir, agama, kewarganegaraan, bahasa, anak ke, jumlah saudara, status keluarga |
| Alamat & Kontak | Alamat siswa, RT/RW, desa, kecamatan, kabupaten/kota, provinsi, kode pos, HP, email, tinggal bersama |
| Orang Tua | Nama, NIK, pendidikan, pekerjaan, agama, HP ayah/ibu dan alamat orang tua |
| Wali Siswa | Nama, NIK, pendidikan, pekerjaan, agama, HP, hubungan dan alamat wali |
| Penerimaan | Tahun ajaran masuk, kelas saat ini, kelas ketika diterima, tanggal masuk, asal/alamat sekolah, NIS asal, tanggal pindah dari sekolah asal, nomor/tahun/nilai ijazah sebelumnya |
| Data Tambahan | Golongan darah, tinggi/berat, kesehatan, beasiswa, catatan Buku Induk |
| Status & Keluar | Aktif/Lulus/Pindah/Keluar/Meninggal, tanggal/alasan meninggalkan madrasah, tujuan pindah, nomor ijazah kelulusan dan tanggal lulus |
| Foto | Satu foto siswa dengan bingkai rasio 3:4 |

NIK/KK, kontak terperinci, kesehatan dan administrasi kelulusan merupakan tambahan
untuk melengkapi kebutuhan pengelolaan; bukan klaim bahwa semua tercetak pada
dokumen acuan. Kelas saat ini terhubung ke Master Kelas. **Diterima di Kelas**
merupakan catatan historis tersendiri dan tidak berubah saat kelas saat ini diedit.

## Menambah dan melengkapi

Beberapa posisi foto pada dokumen cetak merupakan alternatif penempatan **foto
siswa yang sama**, untuk meratakan ketebalan saat buku dijilid. Itu bukan foto
orang tua/wali atau beberapa unggahan. Form hanya menyimpan satu foto siswa;
pengaturan posisi pada hasil cetak belum diimplementasikan. Nama Panggilan
tidak digunakan karena tidak ada pada dokumen acuan.

1. Tekan **Tambah Siswa** di kanan header.
2. Isi NIS, Nama Lengkap, Jenis Kelamin dan Tanggal Lahir pada Identitas.
3. Buka **Penerimaan**, pilih Tahun Ajaran Masuk dan Kelas Saat Ini.
   Tahun masuk awal mengikuti tahun aktif. Pada aturan bawaan, siswa Aktif wajib memiliki kelas.
4. Isi bagian orang tua, wali, alamat dan bagian lain sesuai kebutuhan.
   Wali boleh kosong bila tidak diperlukan. Tanda * menunjukkan isian wajib.
5. Pada Foto, pilih JPG/PNG/WebP maksimal 2 MB per foto. Ganti/Hapus Foto hanya
   mengubah draft sampai **Simpan** ditekan.
6. Tekan **Simpan**. Kolom kosong/format salah membuka modal, lalu form berpindah
   ke bagian yang perlu diperbaiki. Isian bagian lain tetap tersimpan pada draft.

Contoh: NIS `260099`, nama `Siswa Uji`, jenis kelamin `Laki-laki`, lahir
`2013-01-15`, tahun masuk `2026/2027`, kelas `VII A`, status `Aktif`.
Kewajiban semua isian mengikuti [Master Data Siswa](17-master-data-siswa.md).
NIS yang diisi harus unik. NISN opsional secara bawaan, tetapi bila diisi harus 10 digit dan unik.
NIK 16 digit dan unik bila diisi; KK 16 digit boleh sama untuk saudara.
Gunakan teks untuk nomor identitas agar nol awal tetap terjaga.

## Melihat, mencari dan mengedit

- Nama siswa atau menu titik tiga **Detail** membuka seluruh bagian biodata
  sebagai teks. **Edit** membuka form siswa tersebut.
- Cari nama/NIS/NISN/username; gunakan filter kelas, status dan urutan. Di ponsel,
  filter dibuka melalui ikon dan toolbar menjadi kebab. Tabel bergulir di dalam
  kartu bila ruang tidak cukup; filter tidak bergulir horizontal.
- Pilihan jumlah baris di atas/bawah tabel saling mengikuti.
- Edit Terpilih tidak tersedia. Edit dilakukan per siswa melalui titik tiga.
  Checkbox digunakan untuk ekspor dan Hapus Terpilih.
- **Hapus** per baris atau **Hapus Terpilih** meminta konfirmasi. Tanpa pilihan,
  toolbar Hapus menampilkan modal validasi.

Untuk siswa yang meninggalkan madrasah, ubah status pada **Status & Keluar**,
isi tanggal dan alasan sesuai aturan wajib yang disimpan. Tanggal keluar tidak boleh sebelum tanggal masuk.
Siswa tetap tersimpan sebagai biodata dengan status tersebut; bukan dipindahkan
otomatis ke arsip atau riwayat lain.

## Impor dan ekspor

1. Buka **Impor Excel → Unduh Template**. Template berisi semua kolom biodata,
   referensi kelas/tahun, Aturan Isian dan petunjuk pilihan. Foto tidak dibawa oleh Excel.
2. Isi lembar **Data Siswa**, maksimal 100 baris. Pertahankan semua header.
   Tanggal memakai `YYYY-MM-DD`; nomor identitas memakai sel teks.
3. Pilih file `.xlsx` maksimal 2 MB. Nama file/jumlah baris muncul setelah dibaca.
4. Tekan **Impor**. Data harus lolos validasi seluruh batch. NIS/NISN duplikat,
   kelas/tahun tidak tersedia atau data salah membatalkan seluruh impor.
5. Impor menambah siswa baru, tidak menimpa data lama.
6. **Ekspor Excel** mengambil seluruh hasil filter bila tidak ada checkbox,
   atau siswa terpilih yang masih sesuai filter. Modal menjelaskan jumlahnya.
   Klik **Unduh Excel** untuk mendapatkan seluruh kolom biodata tanpa foto.

## Hasil dan batas penyimpanan

Biodata/foto/akun siswa berada di memori root StudentRecordsProvider dan bertahan
saat navigasi serta logout/login internal. Reload mengembalikan contoh; tidak ada
penyimpanan permanen, API atau MySQL. Foto tidak diunggah ke server.
Tahun yang dipakai siswa didaftarkan sebagai referensi Master Tahun Ajaran.
Penjagaan penghapusan Master Kelas terhadap data siswa dan perhitungan ulang
jumlah siswa Wali Kelas belum dihubungkan. Jangan hapus kelas yang sedang dipakai;
pindahkan kelas siswa terlebih dahulu. Izin per fitur masih pratinjau; halaman
dan mutasi Data Siswa saat ini khusus Admin/Superuser.
