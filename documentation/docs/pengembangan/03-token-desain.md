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
| Panel di dalam kartu | `--radius-inset` | 12px |
| Dropdown/popover | `--radius-popover` | 12px |
| Kontrol form | `--radius-control` | 10px |
| Baris navigasi | `--radius-menu` | 8px |
| Toast | `--radius-toast` | 18px |

Kartu dashboard, banner, kartu profil, aktivitas dan keamanan memakai radius
utama yang sama pada desktop maupun ponsel. Cover profil, area foto dan metode
pemulihan memakai token inset. Panel modal dan dropdown juga mengambil token.
Avatar, donut, badge pill dan grafik tetap sesuai bentuk/fungsinya. Login
tetap mempertahankan geometri desain sumber SI-MATSAMA.

## Menu berikutnya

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
