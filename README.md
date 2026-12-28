# Arsip Digital

[Periode Akademik](documentation/docs/panduan-menu/09-master-tahun-ajaran.md)
menyatukan tahun dan semester aktif sebagai pilihan awal modul terkait. Status
buka/tutup nilai mengatur [Setor Nilai](documentation/docs/panduan-menu/32-setor-nilai.md)
sebagai pratinjau frontend. [Leger Nilai](documentation/docs/panduan-menu/33-leger-nilai.md)
membaca setoran guru, menyediakan editor tabel nilai/data pendukung, ranking,
impor DKN, simpan, kunci, ekspor dan pratinjau/cetak raport browser.
Backend dan penerbitan raport RADISTER belum dihubungkan.

Siapkan [Pengaturan Raport](documentation/docs/panduan-menu/35-pengaturan-raport.md)
terlebih dahulu: kop lembaga, tanggal, tenggat pengiriman, aturan kelengkapan dan
tanda tangan dipakai bersama oleh Leger serta Cetak Raport. Tahun/semester tetap
mengikuti Periode Akademik; pilihan Tahun Pelajaran/Semester pada form raport
mengaktifkan periode bersama saat Simpan Pengaturan. Pengaturan masih sementara
selama sesi frontend.

Nilai awal [Pengaturan Raport](documentation/docs/panduan-menu/35-pengaturan-raport.md#data-awal-dari-radister)
memakai data lembaga dan logo RADISTER sesuai permintaan pengguna. Periode awal
bersama 2027/2028 Ganjil; tanggal/tenggat mengikuti gambar. Tanda tangan kosong.

[Cetak Raport](documentation/docs/panduan-menu/34-cetak-raport.md) menyediakan
daftar siswa, filter Kelas/Bagian, ekspor leger dan pratinjau/cetak PDF dari
nilai yang sama dengan Leger. Layout kertas RADISTER dipakai bersama;
penyimpanan ke Arsip Raport server belum dihubungkan.

[Kode Guru](documentation/docs/panduan-menu/07-data-guru.md#kode-guru-mengikuti-radister)
memakai kode kurikulum manual 1–16 digit unik, terpisah dari ID/username,
dan dipakai bersama pada tabel serta impor/ekspor penugasan.

Repository: [arsip_digital_remake](https://github.com/AhmadFauzi9/arsip_digital_remake).

[Guru Nonaktif](documentation/docs/panduan-menu/29-guru-nonaktif.md) mengelola
status akun guru contoh dengan tanggal/alasan dan aktivasi identitas yang sama.
Wali Kelas/Master Jabatan/Guru Mapel kini mempertahankan tugas berakhir pada
[Riwayat Penugasan](documentation/docs/panduan-menu/13-riwayat-penugasan.md)
selama sesi frontend. Integrasi backend RADISTER belum dilakukan.

[Status Kepegawaian](documentation/docs/panduan-menu/07-data-guru.md#status-kepegawaian)
di Data Guru menyediakan Aktif/Berhenti/Pensiun dengan tanggal, catatan dan
riwayat, terpisah dari status akun serta penugasan. Semua masih pratinjau frontend.

[Kleper](documentation/docs/panduan-menu/27-kleper.md) menyusun indeks A–Z dari
Master Data Siswa, dengan ekspor Excel dan Print seluruh hasil filter.

[Alumni](documentation/docs/panduan-menu/28-alumni.md) berada di bawah Data Siswa.
Penetapan siswa kelas 9 mengikuti workflow RADISTER sebagai pratinjau frontend;
biodata dan arsip tetap merujuk identitas yang sama.

[Arsip SKL](documentation/docs/panduan-menu/25-arsip-skl.md) tersedia dengan
upload satuan/batch Excel+ZIP, edit pilihan dan unduhan PDF dummy pratinjau.
[Log Upload SKL](documentation/docs/panduan-menu/26-log-upload-skl.md) mencatat
hasil upload dan duplikat NISN yang dilewati, dengan detail/ekspor/hapus log.

[Arsip Ijazah](documentation/docs/panduan-menu/21-arsip-ijazah.md) tersedia
dengan upload satuan/batch Excel + ZIP, edit pilihan dan unduhan lokal pratinjau.
[Trash Ijazah](documentation/docs/panduan-menu/22-trash-ijazah.md) menyediakan
pulihkan/hapus permanen. Arsip dan trash berisi data serta PDF dummy.
[Riwayat Ijazah](documentation/docs/panduan-menu/23-riwayat-ijazah.md) menyediakan
perbandingan metadata sebelum/sesudah, ekspor dan hapus log pratinjau.
[Log Upload Ijazah](documentation/docs/panduan-menu/24-log-upload-ijazah.md)
menampilkan ringkasan batch, rincian file, ekspor dan log upload pratinjau.

[Raport STS](documentation/docs/panduan-menu/20-arsip-raport-sts.md) menggantikan
MID, memakai alur Semester dan antrean terpisah untuk PDF per siswa dari RADISTER.

Pemantauan Berkas (`/berkas_siswa/proses`) berisi catatan rancangan pemulihan otomatis.
Menu Log Upload Berkas tersedia di `/berkas_siswa/riwayat`, dengan log dummy,
filter kalender/status dan ekspor metadata. Semua masih pratinjau frontend.

Pembuatan ulang SI-MATSAMA dengan frontend Next.js, JSX, dan Tailwind CSS.
Backend direncanakan memakai Go dengan MySQL. Saat ini tersedia frontend login,
dashboard, Data Guru, Data Siswa (biodata Buku Induk), Berkas Siswa, Wali Kelas, Master Jabatan, Master Kelas/Periode Akademik, Hak Akses Pengguna, Profil Saya (termasuk biodata guru), aktivitas dan keamanan akun pratinjau, serta dokumentasi
Docusaurus; backend belum dibuat.

Tambah Guru dan impor mendukung penugasan awal opsional. Detail Guru menampilkan
penugasan tahun aktif; menu Riwayat Penugasan menampilkan lintas tahun. Perubahan
penugasan berikutnya dikelola melalui Wali Kelas/Master Jabatan/Guru Mapel. Dari Riwayat Penugasan,
pilih guru pada satu tahun lama lalu gunakan Salin ke Tahun Aktif untuk
melanjutkan penugasan melalui pratinjau dan pemeriksaan konflik.

Sampah Berkas menyediakan pulihkan/hapus permanen pratinjau dan enam data dummy.
Arsip Tersimpan Berkas Siswa menampilkan tabel, filter tahun dan toolbar meskipun kosong.
Berkas Siswa memakai pemilihan Master Data Siswa sebagai sumber identitas;
impor Excel hanya dilakukan di Data Siswa. Data/file masih di memori browser.
Raport Semester menyediakan antrean pratinjau upload PDF batch; OCR dan
pencocokan identitas belum berjalan karena backend Go/MySQL belum dibuat.

Navigasi guru dibagi menjadi **Data Guru** (Daftar Guru, Guru Nonaktif) dan
**Penugasan Guru** (Guru Mapel, Wali Kelas, Master Jabatan, Riwayat Penugasan).
URL dan ID guru tetap sama; rincian ada di [panduan navigasi](documentation/docs/frontend/04-shell-navigasi.md#pemisahan-data-guru-dan-penugasan-guru).

[Mata Pelajaran](documentation/docs/panduan-menu/31-master-mata-pelajaran.md)
tersedia pada Pengaturan dan menjadi sumber pilihan/Excel Guru Mapel. Perubahan
masih memori frontend; mapel nonaktif tetap tersimpan pada tugas lama.

## Menjalankan frontend

Gunakan Node.js 20.9 atau lebih baru dan pnpm 12.23.0:

```powershell
cd E:\xampp\htdocs\arsip_digital\frontend
pnpm install
pnpm dev
```

Buka http://localhost:3000/login. Halaman utama `/` mengarah ke `/login`.
Masuk memakai username `superuser`, `admin`, `wali`, `guru` atau `siswa` dengan
sandi dummy `contoh123`. Identitas dan menu mengikuti peran akun. Halaman portal
memerlukan sesi demo; ini belum autentikasi atau otorisasi server.
Superuser memiliki menu **Daftar Akun Admin** untuk mengelola akun admin contoh.
Jalankan `pnpm build` untuk build produksi dan `pnpm lint` untuk pemeriksaan kode.
Frontend berjalan melalui Next.js, bukan langsung melalui Apache XAMPP.

Jika port 3000 dipakai SI-MATSAMA sumber, jalankan proyek baru dengan
`pnpm dev --hostname 127.0.0.1 --port 3100` lalu buka http://127.0.0.1:3100.
Port 3100 dapat dipakai untuk server pemeriksaan terpisah; pastikan layanan yang berjalan memang proyek ini.

## Dokumentasi

Jalankan dari akar proyek `E:\xampp\htdocs\arsip_digital`:

```powershell
pnpm --dir documentation install --frozen-lockfile
pnpm --dir documentation start
```

Buka http://localhost:3003. Dokumentasi utama berada di `documentation/docs/`:

- [Mulai di sini](documentation/docs/01-mulai-di-sini.md)
- [Audit kelengkapan dokumentasi](documentation/docs/catatan/02-audit-dokumentasi.md)
- [Menjalankan proyek](documentation/docs/02-menjalankan-proyek.md)
- [Panduan login](documentation/docs/panduan-menu/01-login.md)
- [Daftar Akun Admin](documentation/docs/panduan-menu/14-daftar-akun-admin.md)
- [Sesi demo dan pengelolaan admin](documentation/docs/frontend/16-akun-demo-dan-admin.md)
- [Panduan dashboard](documentation/docs/panduan-menu/02-dashboard.md)
- [Data Siswa dan biodata Buku Induk](documentation/docs/panduan-menu/15-data-siswa.md)
- [Akun Siswa dan login terkait biodata](documentation/docs/panduan-menu/16-akun-siswa.md)
- [Master Data Siswa: isian wajib/opsional](documentation/docs/panduan-menu/17-master-data-siswa.md)
- [Arsip Berkas Siswa](documentation/docs/panduan-menu/18-arsip-berkas-siswa.md)
- [Modul student-files dan pemetaan SI-MATSAMA](documentation/docs/frontend/18-modul-student-files.md)
- [Arsip Raport Semester](documentation/docs/panduan-menu/19-arsip-raport-semester.md)
- [Modul student-reports dan rencana OCR backend](documentation/docs/frontend/19-modul-student-reports.md)
- [Rencana biodata mandiri dan koordinasi Buku Induk](documentation/docs/pengembangan/04-rencana-biodata-mandiri.md)
- [Modul students](documentation/docs/frontend/17-modul-students.md)
- [Data Guru](documentation/docs/panduan-menu/07-data-guru.md) dan
  [Wali Kelas](documentation/docs/panduan-menu/11-wali-kelas.md) dan
  [Master Jabatan](documentation/docs/panduan-menu/12-koordinator.md)
- [Hak Akses Pengguna](documentation/docs/panduan-menu/10-hak-akses-pengguna.md)
- [Master Kelas](documentation/docs/panduan-menu/08-master-kelas.md) dan
  [Periode Akademik](documentation/docs/panduan-menu/09-master-tahun-ajaran.md)
- [Profil Saya dan Biodata](documentation/docs/panduan-menu/03-profil.md),
  [Aktivitas Akun](documentation/docs/panduan-menu/04-aktivitas-akun.md),
  [Keamanan Akun dan Logout](documentation/docs/panduan-menu/05-keamanan-akun-dan-logout.md)
- [Modular, MVC dan DRY](documentation/docs/pengembangan/01-arsitektur-modular.md)
- [Standar toolbar aksi](documentation/docs/frontend/11-toolbar-bersama.md)
- [Responsivitas aplikasi](documentation/docs/frontend/15-responsivitas.md)
- [Aturan dokumentasi](documentation/docs/pengembangan/02-pola-dokumentasi.md)
- [Pesan, validasi dan notifikasi](documentation/docs/frontend/08-pesan-dan-notifikasi.md)
- [Riwayat perubahan](documentation/docs/catatan/01-riwayat-perubahan.md)

Setiap perubahan wajib memperbarui dokumentasi terkait pada pekerjaan yang sama.
Aturan tetap pengembangan dicatat di [AGENTS.md](AGENTS.md).

## Struktur modular dengan MVC

```text
frontend/
  public/              Logo, ilustrasi, ikon, font lokal
  src/
    app/               Routing dan layout Next.js
    modules/auth/      Modul login: models, controllers, views dan index publik
    modules/dashboard/ Isi dashboard dan data contoh
    modules/shell/     Layout, sidebar, navbar dan interaksi navigasi
    modules/account/   Profil, aktivitas, keamanan simulasi dan state akun bersama
    modules/access/    Pengguna dan izin fitur pratinjau; MVC dan state bersama
    modules/master/    Kelas, tahun aktif dan referensi penugasan sementara
    modules/teachers/  Data Guru, Wali Kelas dan alur akun contoh; MVC dengan provider sementara
    modules/coordinators/ Katalog jabatan dari Excel dan penugasan beberapa guru per tahun
    modules/subjects/    Kode/induk/nama/urutan/status mapel dan registry identitas lama
    modules/subject-teachers/ Penugasan kelas-mapel per guru/tahun/semester dan riwayat
    modules/students/  Biodata, akun, kewajiban isian dan alumni dari master siswa
    modules/student-reports/ Raport Semester dan STS dengan antrean PDF pratinjau
    modules/diplomas/  Arsip, trash, riwayat dan log ijazah
    modules/skl/       Arsip dan log SKL
    modules/kleper/    Indeks siswa, Excel dan cetak portrait
    modules/student-files/ Berkas siswa lokal, unggah, lihat, PDF/ZIP, cetak dan alur arsip/kenaikan pratinjau
    components/ui/     Komponen UI bersama
    styles/            CSS sumber yang mempertahankan tampilan
    utils/             Pemetaan ikon lokal
    hooks/             Hook bersama, termasuk pengelolaan URL foto sementara
documentation/         Docusaurus: panduan, catatan teknis, bukti dan riwayat
backend/               Disediakan untuk tahap Go berikutnya
```

## Acuan teknis

Konfigurasi Next.js 14 mengikuti [panduan resmi versi 14](https://nextjs.org/docs/pages/guides/upgrading/version-14).
Next.js **14.2.35** dan React/React DOM **18.3.1** disamakan dengan versi terpasang
dan lockfile RADISTER di `E:\xampp\htdocs\radister\frontend`.
Dependensi dikelola dengan pnpm dan dikunci di `frontend/pnpm-lock.yaml`.

Panduan tambahan: [Guru Mapel](documentation/docs/panduan-menu/30-guru-mapel.md) dan [struktur modulnya](documentation/docs/frontend/24-modul-subject-teachers.md).
