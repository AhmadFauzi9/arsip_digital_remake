---
title: 03. Token desain bersama
sidebar_position: 3
---

## Radius kartu dan container

`frontend/src/styles/design-tokens.css` adalah sumber tunggal radius.
File diimpor pada root layout agar berlaku pada semua menu dan portal dialog.

| Elemen | Token | Nilai |
| --- | --- | --- |
| Kartu/container utama | `--radius-card`, `--radius-container` | 24px |
| Panel di dalam kartu | `--radius-inset` | 16px |
| Dropdown/popover | `--radius-popover` | 12px |
| Tombol/kontrol lainnya | `--radius-control` | 12px |
| Input, textarea, select, pencarian | `--radius-input` | 12px |
| Baris navigasi | `--radius-menu` | 10px |
| Toast | `--radius-toast` | 18px |

Untuk membedakan sudut menu akun (**Profil Saya**, **Riwayat Akun**, **Keamanan
Akun**, dan **Biodata**) dari modul aplikasi lainnya, tersedia token khusus:

| Elemen menu akun | Token | Nilai awal |
| --- | --- | --- |
| Kartu utama akun | `--account-radius-card` | 24px |
| Panel di dalam kartu akun | `--account-radius-inset` | 16px |
| Tombol/kontrol akun | `--account-radius-control` | 12px |
| Input/select akun | `--account-radius-input` | 12px |

`.account-page` memetakan token `--radius-*` di dalam ruang lingkupnya ke
`--account-radius-*`, sehingga seluruh modul aplikasi lain tetap mengikuti nilai
`:root` tanpa terpengaruh perubahan pada menu akun.

Kartu dashboard, banner, kartu profil, aktivitas dan keamanan memakai radius
utama yang sama pada desktop maupun ponsel. Cover profil, area foto dan metode
pemulihan memakai token inset. Panel modal dan dropdown juga mengambil token.
Avatar, donut, badge pill dan grafik tetap sesuai bentuk/fungsinya. Login
tetap mempertahankan geometri desain sumber SI-MATSAMA.

## Radius form input dan modal

Ubah **`--radius-input`** pada blok `:root` di design-tokens.css untuk mengatur
seluruh form dari satu tempat. Token terpisah dari radius tombol dan kartu.
Contoh: `--radius-input: 14px;` mengubah sudut isian tanpa mengubah kartu.

Input Profil, Keamanan, Lupa Password, Master Kelas/Tahun Ajaran, filter dan
form/modal Data Guru/Wali Kelas, pencarian navbar, Aktivitas, Hak Akses, serta
pembungkus input login memakai token ini. Login tetap 12px pada nilai awal.
Form yang dirender ke portal juga mengikuti token root, tanpa bergantung pada
container halaman. Pilihan file memakai radius ini pada permukaan pemilihnya.

Aturan dasar `:where(...)` pada file token memberi radius untuk input/select/
textarea baru. CSS fitur yang mengatur permukaan kontrol juga wajib memakai
`var(--radius-input)`. Pada pencarian/login dengan ikon dan tombol silang,
radius diterapkan ke pembungkus yang memiliki border/background; input bagian
dalam yang transparan boleh tetap tanpa radius. Jangan menambahkan border atau
kotak fokus kedua pada input tersebut. Checkbox, radio, range, color, input
hidden dan tombol mengikuti bentuk masing-masing.

## Menu berikutnya

Label input pada halaman dan modal memakai **`--font-size-label: 11px`** pada
design-tokens.css, sedikit lebih kecil dari ukuran sebelumnya 12px. Gunakan
`font-size: var(--font-size-label)` atau kelas `ui-field-label` untuk label
baru. Profil/Keamanan, Lupa Password, Master, form Guru/Wali dan label pemilih
file mengikuti token ini. Aturan tema modal khusus label mempertahankan ukuran
teks nilai input, placeholder, judul dan tombol. Pembungkus login tidak memiliki
teks label terpisah, sehingga tampilan login tetap sama.

Jarak kiri teks label diatur melalui **`--label-inset: 6px`**. Label yang
membungkus input/select/textarea memakai text-indent; anak kontrol direset
ke nol agar posisi, lebar dan teks isian tidak bergeser. Aturan bersama juga
mencakup ClearableInput dan pembungkus password di halaman maupun modal.
Checkbox/radio mempertahankan susunan label masing-masing.

Jarak vertikal label ke input diatur melalui **`--label-gap: 4px`**, diperkecil
dari jarak sebelumnya 5–6px pada form umum. Token dipakai juga pada form modal,
form master dan pemilih file Wali Kelas. Jarak antarfield dan kolom form tetap
diatur oleh grid form, terpisah dari jarak label ke kontrol.

## Warna tabel bersama

Seluruh tabel halaman dan modal memakai `styles/components/table-theme.css`,
diimpor sekali pada layout root. Warna hanya diubah pada token design-tokens.css:

| Token | Kegunaan |
| --- | --- |
| --table-header-bg / text / border | Latar, teks dan pemisah header kolom |
| --table-row-bg / alt-bg | Baris biasa dan zebra |
| --table-row-hover-bg | Hover baris biasa |
| --table-row-selected-bg / selected-hover-bg | Sorotan pilihan, dibedakan dari header |
| --table-row-selected-divider | Garis inset antarbaris terpilih tanpa mengubah tinggi |

Data Guru, Wali Kelas, Master Jabatan, Riwayat Penugasan, Master Kelas/Tahun, aktivitas/
sesi akun dan pratinjau/editor tabel modal mengikuti token yang sama. CSS fitur
hanya mengatur kolom, ukuran, typography dan semantik khusus. Jangan menambahkan
warna header/hover/seleksi khusus per halaman. Tabel baru memakai data-table atau
ui-table. Header baris di tbody bukan header kolom; warna status/validasi error
tetap mengikuti fungsinya.

Header dibuat lebih tegas, sedangkan pilihan lebih terang dengan pemisah tipis.
Mengubah satu token mengubah seluruh pemakainya, tanpa menyalin nilai warna.

## Fokus form bersama

Seluruh isian aktif memakai border hijau tipis dan halo lembut seperti referensi
pencarian Data Guru. Atur di design-tokens.css melalui --input-focus-border
(#89c9aa), --input-focus-halo (#0b8b5710), --input-focus-width (3px) dan
--input-focus-shadow. Aturan global mencakup input teks/password/tanggal/angka/
file, select, textarea, form halaman, filter, jumlah baris dan portal modal.
Nilai field yang sudah terisi saja tidak membuat halo; efek mengikuti fokus.

Jika border/ikon dimiliki pembungkus (pencarian, login, unggah), tambahkan
ui-focus-shell pada pembungkus itu. Halo mengikuti focus-within; input di dalam
tidak mendapat outline/shadow kedua. Jangan menandai wrapper tanpa border milik
sendiri. Input biasa/password akun cukup memakai aturan native global.

Aturan fokus lama pada modul dihapus; fokus tombol tetap memakai gaya keyboard
yang ada. Checkbox/radio tetap dengan bentuk native dan indikator fokus lembut.
Disabled/readonly tidak diberi fokus aktif. aria-invalid tetap merah, dan
forced-colors menggunakan outline sistem agar fokus tetap terlihat. Jangan
menulis warna atau box-shadow fokus field terpisah pada menu berikutnya.

## Panah dropdown bersama

Select tunggal memakai panah SVG lokal `/icons/select-chevron.svg` melalui
design-tokens.css. `--select-arrow-inset` mengatur jarak kanan (12px),
`--select-arrow-size` ukuran ikon (12px), dan `--select-arrow-space` ruang teks
di kanan (34px). Aturan berlaku global, termasuk filter/jumlah baris, form akun,
master, penugasan dan portal modal. Indikator native disembunyikan melalui
appearance, sedangkan interaksi pilihan dan keyboard tetap native.

Properti background panah/padding kanan diprioritaskan terhadap shorthand style
modul agar jarak konsisten; warna permukaan/border/radius tidak diganti. Jangan
menyalin panah atau menambah padding sendiri di fitur. Select multiple/listbox
tidak mendapat panah ini. Pada forced-colors, indikator native dipakai kembali.

## Pemakaian radius

Gunakan kelas `ui-card` atau `ui-container` pada permukaan utama, dan `ui-inset`
untuk panel di dalamnya. Kelas ini hanya memberi radius; spacing, warna dan
layout tetap milik komponen. Contoh:

```jsx
<section className="ui-card bg-white p-4">
  <div className="ui-inset bg-slate-50 p-3">Isi panel</div>
</section>
```

Jika komponen mempunyai CSS khusus, gunakan `border-radius: var(--radius-card)`
atau `var(--radius-inset)` sesuai tingkatnya. Jangan menyalin angka radius baru
ke tiap menu atau menimpa token melalui breakpoint ponsel. Aturan ini juga
tercatat di `AGENTS.md`.

## Perbedaan acuan yang belum diubah

Pada audit dokumentasi 27 Desember 2026, CSS aktual masih menetapkan kartu
24px dan inset 16px seperti tabel di atas, sedangkan AGENTS.md menyebut kartu
20px dan inset 12px. Audit ini mencatat perbedaan tersebut tanpa mengganti CSS
atau instruksi proyek. Jangan menganggap keduanya sudah selaras; keputusan
ukuran berikutnya harus menyelaraskan acuan dan implementasi dalam satu pekerjaan.
