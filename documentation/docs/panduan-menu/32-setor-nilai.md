---
title: 32. Setor Nilai
sidebar_position: 32
---

## Batas pengiriman

Admin dapat menentukan tenggat di [Pengaturan Raport](35-pengaturan-raport.md).
Pengisian, simpan, impor serta kirim diperbolehkan sampai akhir tanggal tersebut
dalam WIB, selama periode masih dibuka dan leger tidak dikunci. Setelah tenggat,
mutasi ditolak melalui validasi. Tenggat kosong berarti tidak ada batas tanggal;
status periode dan kunci tetap berlaku. Pengaturan masih sementara di frontend.

## Tujuan dan kondisi saat ini

Menu **Penilaian → Penilaian & Raport → Setor Nilai** berada di `/setor-nilai`.
Alurnya mengadopsi RADISTER: guru mengisi nilai sumber UH 1–5 dan STS; Admin
memantau status setoran. Desain memakai komponen, tabel, filter dan toolbar remake.
Nilai awal kosong; siswa, guru, kelas, mapel dan tugas membaca master yang sama.

Seluruhnya **pratinjau frontend**. Simpan Draft dan Kirim Nilai menyimpan data
dalam memori portal. Snapshot yang dikirim dibaca oleh [Leger Nilai](33-leger-nilai.md)
dalam sesi yang sama. Kunci leger menolak edit/simpan/kirim nilai kelas dan periode
yang sesuai. Belum ada backend, database atau pengiriman nilai nyata.
Navigasi internal mempertahankan nilai, tetapi reload/logout/pergantian akun
mengembalikan contoh awal. Karena itu setoran guru tidak bertahan untuk kemudian
dibaca setelah login sebagai Admin. Sinkronisasi antar pengguna adalah tahap backend.

## Mencoba sebagai guru

1. Login `guru` dengan sandi contoh `contoh123` (Muhammad Yusuf, ID guru 3).
2. Buka Setor Nilai. Pada periode awal 2027/2028 Ganjil tersedia IPA kelas VIII A.
   Login `wali` dengan sandi yang sama memiliki tugas Bahasa Indonesia VII A.
   Wali yang tidak mendapat tugas mapel tidak otomatis mendapat akses isi semua mapel.
3. Pilih Kelas, Bagian dan Penugasan bila memiliki lebih dari satu tugas.
   Kelas dan mapel yang dipakai editor adalah yang tertulis pada ringkasan penugasan.
4. Isi UH dan STS. Tombol silang mengosongkan isian. Nilai menerima 0–100,
   maksimal dua angka desimal; nol merupakan nilai sah.
5. Klik **Simpan Draft** untuk menyimpan perubahan sementara. Draft boleh belum
   lengkap. Status belum berubah menjadi Sudah mengirim.
6. Klik **Kirim Nilai**, periksa periode/kelas/mapel dan konfirmasi. Semua siswa
   aktif pada kelas itu harus memiliki STS valid, termasuk siswa di halaman lain.
   Pengiriman juga menyimpan draft dan snapshot setoran sementara.

Siswa berasal dari ID Master Data Siswa, status Aktif dan kelas yang sesuai.
Alumni tidak masuk daftar. NIS/nama tidak dicocokkan dengan urutan baris.
Jika belum ada tugas atau siswa, tabel/filter/toolbar tetap terlihat dan aksi
menjelaskan syarat yang kurang melalui modal validasi.

## Perhitungan dan status

Nilai akhir adalah rata-rata STS dan UH yang terisi, dibulatkan ke bilangan bulat.
STS wajib untuk menghitung hasil. UH kosong tidak dihitung, sedangkan UH nol
tetap dihitung. Contoh STS 80, UH 1 sebesar 70, UH lain kosong menghasilkan 75.

KKM sementara **70**, mengikuti data contoh RADISTER. Ketercapaian Tuntas bila
rata-rata minimal 70. KKM belum merupakan konfigurasi sekolah/mapel nyata;
hal ini juga dijelaskan pada ikon informasi di judul halaman.

| Status | Arti |
| --- | --- |
| Belum mengirim | Belum ada draft tersimpan atau setoran |
| Draft tersimpan | Draft sudah disimpan dalam memori, belum dikirim |
| Perubahan belum disimpan | Ada perbedaan antara isian dan draft tersimpan |
| Sudah mengirim | Snapshot setoran sama dengan nilai dan daftar siswa saat ini |
| Perlu dikirim ulang | Nilai atau daftar siswa berubah setelah pengiriman |

Mengedit nilai setelah kirim tidak menimpa snapshot setoran sebelumnya.
Simpan draft lalu kirim ulang bila ingin memperbarui setoran.

## Isi cepat dan Excel

- **Isi Cepat:** pilih kolom UH/STS dan nilai, lalu Terapkan. Mengganti kolom
  tersebut untuk seluruh siswa kelas, termasuk halaman lain; kolom lain tetap.
- **Template DKN:** mengunduh Excel dengan NIS/nama siswa kelas terpilih dan isian
  saat ini. File berisi lembar DKN serta Periode. Rata-rata/ketercapaian memakai
  formula Excel; sumber yang diimpor tetap UH/STS, bukan hasil formula tersebut.
- **Impor DKN:** pilih `.xlsx` dari template halaman ini. Jangan menghapus lembar
  Periode atau mengganti ID guru/kelas/mapel, tahun dan semester. NIS harus unik,
  ada di kelas, dan sesuai nama. UH/STS harus angka sumber, bukan formula.
  STS wajib untuk setiap baris yang diimpor. Boleh mengimpor sebagian siswa;
  siswa lain tetap. Baris siswa yang diimpor mengganti UH/STS siswa tersebut.
  Seluruh file diperiksa dahulu; satu baris salah menolak seluruh penerapan.

Setelah file dinyatakan valid, klik **Terapkan**, kemudian Simpan Draft atau
Kirim Nilai. Import bukan pengiriman otomatis. Format DKN bebas/legacy RADISTER
belum didukung; gunakan template remake ini. Nilai yang salah ditunjukkan melalui
modal dengan identitas/baris, bukan toast. Sukses dan informasi singkat memakai toast.

## Tampilan Admin

Admin dan Superuser melihat status tiap pasangan guru–kelas–mapel pada periode
aktif. Filter Kelas, Bagian, Status serta pencarian guru/kelas/mapel tersedia.
Toolbar **Ekspor Excel** mengikuti seluruh hasil filter, bukan hanya halaman saat ini.
**Aksi → Detail** menampilkan siswa dan nilai sebagai teks, tanpa menyamar sebagai guru
atau menyediakan input nilai Admin. Koreksi Admin tersedia melalui
[Leger Nilai](33-leger-nilai.md), terpisah dari UH/STS sumber.

Pilihan jumlah baris atas/bawah selalu sinkron. Toolbar menjadi kebab dan filter
menjadi panel pada layar sempit. Tabel nilai yang lebar digulir di dalam kartu.
Area filter tidak digulir horizontal.

## Periode dan pembatasan

Tahun/semester mengikuti [Periode Akademik](09-master-tahun-ajaran.md), bukan
pilihan periode pribadi pada editor. Saat nilai ditutup, input menjadi disabled;
tombol toolbar tetap aktif untuk menampilkan validasi. Akun guru nonaktif,
kepegawaian tidak Aktif, mapel nonaktif/dihapus atau tugas yang sudah dilepas
juga tidak dapat menulis nilai. Pemeriksaan dilakukan ulang pada mutasi provider.

Draft dipisahkan menurut ID guru, ID kelas, ID mapel, tahun dan semester.
Dialog impor/isi cepat/kirim memegang versi draft, periode dan identitas daftar
siswa; perubahan konteks sebelum konfirmasi meminta membuka ulang dialog.
Mengakhiri tugas atau mengganti periode tidak menghapus record nilai dari memori,
tetapi halaman ini hanya menampilkan tugas operasional periode aktif. Riwayat nilai
lintas periode belum berupa snapshot historis. Leger membaca setoran yang sesuai
dan memblokir penulisan kelas/periode ketika dikunci.

Tidak ada kunci Leger nyata, retry jaringan, idempotensi server atau audit database.
Rencana teknis tersedia pada [modul Setor Nilai](../frontend/26-modul-grade-submissions.md).

Pemantauan Admin menampilkan Kode Guru dari master dan mendukung pencarian kode.
Perubahan kode tidak mengganti key nilai yang tetap berdasarkan ID guru/kelas/
mapel dan periode; template DKN tetap mengikat ID internal yang sama.

Filter Kelas/Bagian memakai komponen bersama: Bagian aktif setelah Kelas
dipilih, opsinya mengikuti kelas tersebut dan direset saat Kelas berubah.
Perubahan berlaku pula di ponsel melalui panel filter yang sama.
