# Aturan pengembangan Arsip Digital

## Acuan tetap

- Baca `README.md` dan dokumentasi yang berkaitan sebelum mengubah kode.
- Setiap perubahan fitur, UI, alur, struktur, dependensi atau konfigurasi wajib
  disertai pembaruan dokumentasi pada pekerjaan yang sama. Jangan hanya
  menjelaskan perubahan melalui chat.
- Sumber utama dokumentasi adalah `documentation/docs/` (Docusaurus).
  Perbarui halaman terkait dan catatan perubahan; jangan membuat salinan panduan
  yang sama di beberapa folder. README cukup menjadi pintu masuk.
- Tulis bahasa Indonesia yang mudah dipahami. Pisahkan kondisi yang sudah
  berjalan, pratinjau, rencana, bukti pemeriksaan dan batas verifikasi.
- Gunakan pnpm. Pertahankan Next.js 14.2.35, React/React DOM 18.3.1 dan JSX,
  kecuali pengguna meminta pergantian versi/teknologi.

## Modular, MVC dan DRY

- Fitur ditempatkan di `frontend/src/modules/<fitur>/`, dengan `models/`,
  `controllers/`, `views/` sesuai kebutuhan nyata. Jangan membuat folder kosong
  atau abstraksi tambahan tanpa pemakai.
- `src/app/` hanya untuk routing dan layout. Halaman mengimpor fitur melalui
  `@/modules/<fitur>`, yaitu `index.js` publik modul tersebut.
- Model berisi data/aturan; controller mengelola state dan interaksi; view
  menampilkan UI. Hindari pemanggilan API dan aturan bisnis di view.
- Gunakan kembali komponen di `src/components/` dan fungsi murni di `src/utils/`.
  Kode bersama tidak boleh bergantung ke modul fitur atau routing.
- Jangan menyalin komponen, handler, konfigurasi, data/pesan atau style untuk
  kebutuhan yang sama. Ekstrak pemakaian bersama ketika benar-benar dibutuhkan;
  DRY bukan alasan membuat abstraksi tanpa kebutuhan.
- Toolbar aksi memakai `components/ui/ActionToolbar.jsx` dengan acuan desain
  Data Guru: grup hijau, ikon solid, tooltip dan hover per aksi. Urutan wajib
  Edit → Impor → Ekspor → aksi khusus → Hapus, diatur terpusat oleh
  ActionToolbar melalui id edit/delete/import/export. Tambah memakai
  PageAddButton bersama di kanan header halaman, bukan toolbar. Aksi yang tidak ada
  dilewati; jangan menambah tombol hanya untuk melengkapi urutan. Isi aksi tetap
  milik fitur; jangan menyalin CSS toolbar ke modul. Panduan teknis ada di
  `documentation/docs/frontend/11-toolbar-bersama.md`.
- Responsivitas mengikuti lebar container: filter tidak bergulir horizontal,
  kontrol dipadatkan dan dibuka melalui ikon/panel DataToolbar pada ponsel;
  pencarian tabel sejajar di antara filter dan kebab pada ponsel, serta baris
  kedua hanya ketika lebar filter/aksi menyisakan kurang dari 180px untuk
  pencarian. Gunakan pengukuran DataToolbar bersama. ActionToolbar berubah menjadi
  kebab saat ruang sempit melalui RowActionMenu bersama dengan urutan/callback
  yang sama. Sidebar ponsel harus tampil di atas navbar, dapat ditutup, dan
  mengunci fokus/scroll konten belakang. Acuan:
  `documentation/docs/frontend/15-responsivitas.md`.
- Tombol toolbar tetap aktif saat syarat data/pilihan belum terpenuhi. Periksa
  syarat di controller saat diklik dan tampilkan modal validasi via useFeedback;
  jangan memakai disabled untuk kondisi tersebut.
- Semua aksi per baris tabel wajib memakai dropdown `RowActionMenu` bersama,
  mengikuti Data Guru: pemicu titik tiga, ikon, label singkat, dan Hapus terakhir.
  Berlaku untuk menu saat ini dan menu baru. Pertahankan aksi sesuai fitur;
  jangan menambah aksi yang tidak diperlukan. Simpan/Batal saat mengisi form
  atau editor tetap menjadi kontrol form langsung, bukan item dropdown.
  Pengecualian atas permintaan pengguna: Master Kelas dan Master Tahun Ajaran
  memakai tombol ikon langsung melalui MasterRowActions, bukan dropdown.
- Seluruh select tunggal memakai indikator panah bersama pada design-tokens.css:
  --select-arrow-inset/size/space. Jangan menambah panah/padding terpisah di modul.
  Select multiple/listbox tetap native tanpa panah dropdown tunggal.
- Filter kelas/rombel pada menu sekarang dan berikutnya wajib memakai
  `components/ui/ClassSectionFilters.jsx`: dua pilihan Kelas dan Bagian dari
  sumber kelas modul/master, bukan satu daftar rombel atau markup pasangan
  terpisah. Bagian mengikuti Kelas, nonaktif sebelum Kelas dipilih, dan dikosongkan
  saat Kelas berubah. Pakai `utils/classFilters.js` untuk pencocokan ID/nama kelas;
  form penugasan/biodata tetap memilih ID kelas yang sebenarnya. Detail kontrak
  dan contoh ada di `documentation/docs/frontend/15-responsivitas.md`.
- Fokus input/select/textarea memakai token --input-focus-border/halo/width/shadow
  pada design-tokens.css: border hijau tipis dan halo lembut. Jangan menambah
  outline/box-shadow fokus field tersendiri di CSS fitur. Pencarian/login/upload
  yang bordernya dimiliki pembungkus memakai ui-focus-shell, agar input di dalam
  tidak membuat garis kedua. Fokus tombol tetap jelas; disabled tidak menerima
  fokus dan aria-invalid tetap merah.
- Tabel berhalaman dengan pilihan jumlah baris di atas juga menampilkan pilihan
  identik di footer. Gunakan PageSizeSelect dan Pagination bersama dengan daftar
  opsi, state dan handler yang sama agar pilihan atas/bawah selalu sinkron.
- Warna tabel memakai --table-* pada design-tokens.css dan table-theme.css
  bersama: header, zebra, hover dan baris terpilih. Jangan menulis palet tabel
  tersendiri pada fitur. Pakai data-table/ui-table untuk tabel baru. Pemisah
  header dan baris terpilih harus jelas; warna status/error tetap semantik.
- Gunakan token `frontend/src/styles/design-tokens.css` untuk radius UI semua
  menu baru/perubahan: kartu/container utama `--radius-card` (20px), panel
  bersarang `--radius-inset` (12px), popover `--radius-popover` (12px).
  Gunakan kelas bersama `ui-card`, `ui-container`, `ui-inset` atau token pada
  CSS modul; jangan menambah angka radius kartu tersendiri. Login asli dan
  bentuk lingkaran/pill tetap sesuai fungsi; toast memakai `--radius-toast`.
- Pertahankan tampilan login SI-MATSAMA dan perubahan yang sudah disetujui.
  Radius input, textarea, select dan pembungkus pencarian memakai
  `--radius-input` di design-tokens.css, termasuk form dalam modal/portal.
  Jangan menulis angka radius input tersendiri atau memakai radius tombol.
  Refactor struktur tidak boleh mengubah perilaku/visual tanpa permintaan.
- Setiap modal Edit Terpilih yang memakai input file native wajib menggunakan
  kelas bersama `ui-archive-edit-file` pada input tersebut. Aturan ada di
  `styles/master-data.css`: padding luar 2px pada seluruh sisi, tinggi mengikuti
  isi, tombol Choose File tetap utuh di dalam border. Jangan menyalin atau
  menimpa padding ini di CSS fitur. Berlaku untuk menu sekarang dan berikutnya;
  pemilih file kustom yang transparan/overlay mengikuti pembungkusnya sendiri.
- Informasi tetap pada form edit ditampilkan sebagai teks melalui StaticField,
  bukan input disabled (contoh kelas/tahun penugasan dan identitas guru otomatis).
  Disabled dipakai untuk kontrol yang sementara tidak tersedia.
- Isian yang terkunci memakai disabled agar tidak menerima fokus klik/Tab atau
  menampilkan kursor teks. ClearableInput readOnly menerapkan disabled otomatis;
  jangan menambah kontrol readonly yang masih bisa difokuskan. Nilai form
  terkunci dibaca dari state controller, bukan FormData (disabled tidak disertakan).
- Fokus frontend dahulu. Backend Go, autentikasi nyata dan MySQL belum
  diimplementasikan; jangan mengaktifkannya tanpa instruksi pengguna.
  Login dummy memakai PreviewSessionProvider dan fixture publik lima peran;
  pembatas menu/halaman hanya simulasi frontend. Daftar Akun Admin khusus
  superuser/superadmin, dengan pemeriksaan peran juga pada mutasi controller.
  Hak akses Superuser selalu penuh/terkunci. Hak akses Admin dapat diatur hanya
  oleh Superuser; Admin tidak mengubah dirinya sendiri atau Admin lain. Aturan
  model access dipakai bersama pada UI dan pemeriksaan simpan provider.
- Data Guru hanya mengubah biodata saat Edit. Tambah/impor boleh mengisi
  penugasan awal opsional dengan validasi seluruh batch sebelum mutasi. Detail
  membaca hubungan wali/koordinator yang sama, bukan salinan pada record guru.
  Perubahan penugasan berikutnya melalui menu Wali Kelas/Master Jabatan.
  Detail Guru hanya menampilkan tahun aktif tanpa editor/filter penugasan;
  tampilan lintas tahun berada pada menu Riwayat Penugasan.
- Pesan fitur memakai `useFeedback`: `success` dan informasi singkat `info`
  menjadi toast; `validation` dan `error` menjadi modal. Jangan memanggil
  `useToast` langsung dari modul. Validasi native form juga ditangani bersama.

- Data Siswa tidak memiliki Edit Terpilih; edit biodata per baris. Akun siswa
  otomatis dibuat saat tambah/impor dan terhubung ke StudentRecordsProvider
  di root. Perubahan username/password oleh siswa berlaku pada login dummy
  dan tabel Admin. PasswordField/AccountPasswordCell bersama dipakai guru dan
  siswa. Data siswa/akun bertahan saat logout/login internal, direset saat reload.

- Kewajiban biodata siswa diatur melalui Master Data Siswa. fieldRules root
  adalah satu sumber untuk tanda wajib, aria-required, validasi simpan/impor
  dan informasi template. Pakai helper model students; jangan menambah daftar
  wajib atau validasi kosong tersendiri pada view/controller. Opsional tetap
  memeriksa format bila diisi; kondisi status mengikuti metadata requiredWhen.

## Dokumentasi dan pemeriksaan

- Panduan menu menjelaskan tujuan, langkah, contoh, hasil dan batas penyimpanan.
- Catatan teknis menyebut file, tanggung jawab, alur dependensi dan cara verifikasi.
- Jika struktur/rute berubah, perbarui tautan dokumentasi dan README yang terdampak.
- Jalankan pemeriksaan sesuai perubahan. Untuk struktur/dependensi: `pnpm --dir
  frontend lint` dan `pnpm --dir frontend build`. Untuk dokumentasi: `pnpm --dir
  documentation build` (tautan rusak harus menggagalkan build).
- Jangan menyatakan pemeriksaan berhasil jika belum dijalankan. Laporan akhir
  menyebut hasil dan batas verifikasi yang penting.
