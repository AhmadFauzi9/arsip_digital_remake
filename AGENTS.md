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
- Gunakan token `frontend/src/styles/design-tokens.css` untuk radius UI semua
  menu baru/perubahan: kartu/container utama `--radius-card` (24px), panel
  bersarang `--radius-inset` (12px), popover `--radius-popover` (12px).
  Gunakan kelas bersama `ui-card`, `ui-container`, `ui-inset` atau token pada
  CSS modul; jangan menambah angka radius kartu tersendiri. Login asli dan
  bentuk lingkaran/pill tetap sesuai fungsi; toast memakai `--radius-toast`.
- Pertahankan tampilan login SI-MATSAMA dan perubahan yang sudah disetujui.
  Refactor struktur tidak boleh mengubah perilaku/visual tanpa permintaan.
- Fokus frontend dahulu. Backend Go, autentikasi nyata dan MySQL belum
  diimplementasikan; jangan mengaktifkannya tanpa instruksi pengguna.

## Dokumentasi dan pemeriksaan

- Panduan menu menjelaskan tujuan, langkah, contoh, hasil dan batas penyimpanan.
- Catatan teknis menyebut file, tanggung jawab, alur dependensi dan cara verifikasi.
- Jika struktur/rute berubah, perbarui tautan dokumentasi dan README yang terdampak.
- Jalankan pemeriksaan sesuai perubahan. Untuk struktur/dependensi: `pnpm --dir
  frontend lint` dan `pnpm --dir frontend build`. Untuk dokumentasi: `pnpm --dir
  documentation build` (tautan rusak harus menggagalkan build).
- Jangan menyatakan pemeriksaan berhasil jika belum dijalankan. Laporan akhir
  menyebut hasil dan batas verifikasi yang penting.
