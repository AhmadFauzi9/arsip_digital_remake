---
title: 07. Tooltip bersama
sidebar_position: 7
---

## Perilaku

Keterangan tombol tampil sebagai tooltip hijau tua dengan teks putih, radius
menu dan ukuran teks 10px, termasuk tooltip sidebar. Tooltip muncul setelah pointer berhenti sekitar
350 ms, atau langsung ketika kontrol menerima fokus keyboard yang terlihat.
Padding tooltip bersama dan sidebar adalah 5px vertikal serta 8px horizontal
agar latar lebih ringkas tanpa mengecilkan teks.
Klik/tap, Escape, keluar dari kontrol, blur, scroll, resize dan perpindahan
visibilitas tab menutup tooltip. Interaksi sentuh tidak memicu tooltip hover.
Pemulihan fokus setelah klik/Escape menutup modal tidak langsung membuka ulang
tooltip. Fokus keyboard berikutnya tetap dapat menampilkannya. Kontrol di
belakang modal aktif tidak menjadi sumber tooltip.

Tooltip dirender melalui portal di atas modal dan tidak memotong layout/overflow
tabel. Posisi mengikuti kontrol, dibatasi 12px dari sisi layar, dan berpindah
ke atas jika tidak cukup ruang di bawah. Tooltip sidebar mode mengecil yang
sudah ada tetap ditangani controller sidebar agar tidak tampil dua kali.

## Struktur dan penggunaan

`components/ui/TooltipProvider.jsx` dipasang sekali di `app/layout.jsx`.
Listener terdelegasi mendukung kontrol yang muncul kemudian, termasuk dialog
dan baris tabel, tanpa memasang handler di setiap fitur. Style berada di
`styles/components/tooltip.css`. Seluruh listener dan timer dibersihkan saat unmount.

Urutan sumber teks:

1. `data-ui-tooltip` pada kontrol jika ingin keterangan khusus.
2. `aria-label` pada tombol atau tautan.
3. `alt` gambar yang tidak kosong ketika gambar tersebut tidak berada dalam
   kontrol berlabel; gambar dekoratif dengan `alt=""` tidak memunculkan tooltip.

Contoh untuk menu berikutnya:

```jsx
<button aria-label="Impor Data Siswa" data-ui-tooltip="Impor Excel">
  <Icon name="upload" />
</button>
```

Gunakan `data-ui-tooltip` sebagai pengganti atribut HTML `title` untuk keterangan
hover, agar tooltip native tidak ikut muncul. Properti `title` milik komponen
heading/dialog tetap dipakai sebagai judul dan bukan target penggantian.
Kontrol berlabel `aria-label` tidak perlu menambahkan atribut tooltip jika
teksnya sudah sesuai. Semua `alt` gambar dan `aria-label` tetap dipertahankan
untuk aksesibilitas. Tooltip memakai `role="tooltip"` dan menghubungkan
`aria-describedby` sementara, kemudian menghapus ID miliknya saat ditutup
tanpa menghilangkan deskripsi lain pada kontrol.

Penerapan mencakup toolbar/reset sandi Data Guru, toggle navbar, refresh
dashboard, tombol mata akun, serta kontrol berlabel/gambar pada halaman lain.
Komponen bersama tidak mengimpor modul fitur atau routing.

Bukti tampilan: [toolbar dengan pilihan dan tooltip](/evidence/teachers/tooltip-toolbar-desktop.png).
