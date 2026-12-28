---
title: 22. Log upload arsip bersama
sidebar_position: 22
---

## Pengguna dan dependensi

Log Upload Ijazah dan Log Upload SKL memakai implementasi bersama dengan state
masing-masing; tidak saling mengimpor modul fitur.

| File bersama | Tanggung jawab |
| --- | --- |
| `utils/archiveDateTime.js` | Format waktu dan bagian kalender WIB |
| `utils/archiveUploadLogs.js` | Ringkasan/status/tone, fixture dan filter/sort murni |
| `hooks/useArchiveUploadLogs.js` | Filter, pagination, seleksi, detail, ekspor dan konfirmasi hapus |
| `components/ui/ArchiveUploadLogsPage.jsx` | Tabel, toolbar, detail file dan konfirmasi |
| `styles/components/archive-upload-logs.css` | Kolom pas isi, pembungkusan ID dan lebar detail |

Wrapper fitur memasukkan logs, setLogs, allowed, judul, label dan nama ekspor.
Pemeriksaan role tetap milik fitur; hook/page bersama tidak bergantung modul
auth/SKL/diplomas. Model lama diplomas mengekspor ulang fungsi bersama sebagai
jembatan pemakai existing. Riwayat Ijazah memakai formatter waktu bersama
dengan nama ekspor lamanya.

## Ringkasan dan perubahan

createArchiveUploadLog menghitung jumlah file, sukses, gagal, dilewati dan
diproses. Dilewati tidak dihitung sukses/gagal. Semua dilewati menghasilkan
status skipped; sukses+skipped tanpa gagal menghasilkan success. Fixture
partial/processing tidak menjalankan worker. File skipped memakai badge netral
dan alasan eksplisit.

Detail diturunkan dari ID sehingga penghapusan catatan file langsung terlihat.
Hapus rincian tidak menghitung ulang ringkasan historis. Hapus batch tidak
mengubah arsip. Ekspor mempertahankan ringkasan untuk batch tanpa rincian.

## Pemeriksaan

Perubahan bersama diuji pada kedua halaman: filter kalender/pencarian nested,
pagination/checkbox, status/badge, modal detail, konfirmasi hapus, ekspor Excel,
keadaan kosong dan lebar ponsel. Uji upload dari Arsip SKL dan Ijazah untuk
memastikan data/log terpisah. Jalankan lint/build frontend dan build dokumentasi;
hasil nyata dicatat di riwayat perubahan.

Panduan: [Log Upload SKL](../panduan-menu/26-log-upload-skl.md),
[Log Upload Ijazah](../panduan-menu/24-log-upload-ijazah.md).
