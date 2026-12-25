# Arsip Digital

Repository: [arsip_digital_remake](https://github.com/AhmadFauzi9/arsip_digital_remake).

Pemantauan Berkas (`/berkas_siswa/proses`) berisi catatan rancangan pemulihan otomatis.
Menu Log Upload Berkas tersedia di `/berkas_siswa/riwayat`, dengan log dummy,
filter kalender/status dan ekspor metadata. Semua masih pratinjau frontend.

Pembuatan ulang SI-MATSAMA dengan frontend Next.js, JSX, dan Tailwind CSS.
Backend direncanakan memakai Go dengan MySQL. Saat ini tersedia frontend login,
dashboard, Data Guru, Data Siswa (biodata Buku Induk), Berkas Siswa, Wali Kelas, Master Jabatan, Master Kelas/Tahun Ajaran, Hak Akses Pengguna, Profil Saya (termasuk biodata guru), aktivitas dan keamanan akun pratinjau, serta dokumentasi
Docusaurus; backend belum dibuat.

Tambah Guru dan impor mendukung penugasan awal opsional. Detail Guru menampilkan
penugasan tahun aktif; menu Riwayat Penugasan menampilkan lintas tahun. Perubahan
penugasan tetap dikelola melalui Wali Kelas/Master Jabatan. Dari Riwayat Penugasan,
pilih guru pada satu tahun lama lalu gunakan Salin ke Tahun Aktif untuk
melanjutkan penugasan melalui pratinjau dan pemeriksaan konflik.

Sampah Berkas menyediakan pulihkan/hapus permanen pratinjau dan enam data dummy.
Arsip Tersimpan Berkas Siswa menampilkan tabel, filter tahun dan toolbar meskipun kosong.
Berkas Siswa memakai pemilihan Master Data Siswa sebagai sumber identitas;
impor Excel hanya dilakukan di Data Siswa. Data/file masih di memori browser.
Raport Semester menyediakan antrean pratinjau upload PDF batch; OCR dan
pencocokan identitas belum berjalan karena backend Go/MySQL belum dibuat.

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
Pratinjau pekerjaan akun saat ini memakai port 3100.

## Dokumentasi

Jalankan dari akar proyek `E:\xampp\htdocs\arsip_digital`:

```powershell
pnpm --dir documentation install --frozen-lockfile
pnpm --dir documentation start
```

Buka http://localhost:3003. Dokumentasi utama berada di `documentation/docs/`:

- [Mulai di sini](documentation/docs/01-mulai-di-sini.md)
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
  [Master Tahun Ajaran](documentation/docs/panduan-menu/09-master-tahun-ajaran.md)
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
