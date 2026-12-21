---
title: 08. Pesan dan notifikasi
sidebar_position: 8
---

## Aturan tampilan

Sesuai pilihan pengguna, toast hanya dipakai untuk keberhasilan dan informasi
singkat. Pesan validasi/error membutuhkan modal yang dapat dibaca sebelum
melanjutkan. Backend tetap belum tersedia; semua pesan menyebut simulasi atau
data contoh bila tindakan hanya mengubah pratinjau.

| Jenis | Tampilan | Contoh |
| --- | --- | --- |
| `success` | Toast hijau dengan tanda centang | Simpan profil/biodata/guru, impor/ekspor, hapus atau reset contoh berhasil |
| `info` | Toast hijau dengan ikon informasi | Mode pratinjau, fitur belum tersedia, langkah berikutnya |
| `validation` | Modal **Periksa data** | Wajib isi, email/tanggal salah, NIP ganda, pilih tepat satu guru, file tidak sesuai |
| `error` | Modal **Terjadi kesalahan** | Template atau ekspor gagal dibuat |

Dialog konfirmasi hapus, reset, status akun dan logout tetap digunakan sebelum
tindakan terkait dijalankan. Validasi baris Excel yang sudah berada pada modal
impor tetap ditampilkan pada tabel pemeriksaannya.

## Toast beranimasi

Toast masuk dengan geser/pudar 240ms dan keluar 180ms, baik melalui tombol
tutup maupun timer otomatis 4 detik. Pointer di atas toast tidak menghentikan
timer. Elemen baru dihapus setelah animasi keluar selesai, dengan timer cadangan
jika event animasi tidak diterima. Maksimal tiga toast aktif; toast yang diganti
atau melebihi kapasitas juga menjalankan animasi keluar. Pesan dengan kunci sama
diganti oleh pesan baru yang memulai timer baru.

Posisi kanan bawah, warna dan token radius tetap mengikuti pengaturan aplikasi.
Wadah toast memiliki padding ruang bayangan 20px di desktop/16px di ponsel.
Posisi wadah dihitung agar kartu tetap berjarak 20px/16px dari tepi layar.
Ruang ini mencegah `overflow` wadah memotong bayangan menjadi sudut kotak.
Bayangan kartu memakai dua lapis yang lebih lembut/dekat, mengikuti radius kartu.
Preferensi perangkat **Reduce motion** menonaktifkan gerakan dan menutup toast
tanpa menunggu animasi. Toast yang sedang keluar tidak menerima klik/fokus dan
dikeluarkan dari pembacaan aksesibilitas.

## Struktur dan API

`app/layout.jsx` memasang TooltipProvider, ToastProvider lalu FeedbackProvider.
Modul fitur memakai `useFeedback` dari `components/ui/FeedbackProvider.jsx`:

```jsx
const notify = useFeedback();
notify("Profil diperbarui pada pratinjau.", "success");
notify("Fitur belum tersedia.", "info");
notify("Pilih tepat satu guru.", "validation");
notify("Ekspor belum dapat diselesaikan.", "error");
```

Tipe default adalah `info`. Jangan memanggil `useToast` langsung dari modul;
hook tersebut hanya dipakai oleh FeedbackProvider untuk mengirim jenis yang
diizinkan. Jangan menentukan saluran berdasarkan panjang atau pencocokan teks;
nyatakan jenis pesan pada controller. Pesan kosong diabaikan. Kunci opsional
pada argumen ketiga dipakai untuk penggantian toast/deduplikasi modal.

| File | Tanggung jawab |
| --- | --- |
| `components/ui/FeedbackProvider.jsx` | Kebijakan saluran, antrean/deduplikasi modal serta listener validasi native |
| `components/ui/ToastProvider.jsx`, `styles/toast.css` | Daftar/timer/fase toast dan animasi masuk/keluar |
| `components/ui/FormDialog.jsx` | Modal pesan, footer penuh, fokus/keyboard dan pemulihan fokus |
| `styles/components/feedback.css` | Ukuran/modal validasi dan error di atas form |
| `utils/validationMessage.js` | Pesan Indonesia dari label/validitas native, tanpa menyertakan nilai isian |
| `utils/scrollLock.js` | Penguncian scroll yang aman untuk modal bertumpuk |

Listener `invalid` menangkap validasi HTML seperti required, email, minLength
dan batas tanggal. Popup browser diganti satu modal untuk isian pertama yang
bermasalah pada satu submit, agar beberapa kolom kosong tidak membuka modal
beruntun. Setelah ditutup, fokus kembali ke isian itu. Validasi khusus model
tetap dijalankan oleh controller dan dikirim melalui jenis `validation`.

Modal validasi/error dapat berada di atas form yang sedang dibuka. Form dan
draft tetap tersedia; hanya modal paling atas menangani Tab/Escape. Menutup
pesan mempertahankan scroll lock form, dan scroll kembali seperti semula setelah
semua dialog ditutup. Pesan modal tidak hilang otomatis. Antrean pesan unik
ditampilkan satu per satu. Seluruh timer/listener dibersihkan saat unmount.

## Bukti pemeriksaan

[Modal validasi desktop](/evidence/feedback/validasi-desktop.png),
[modal validasi ponsel](/evidence/feedback/validasi-mobile.png), dan
[toast sukses](/evidence/feedback/sukses-desktop.png).
Pemeriksaan meliputi animasi manual/otomatis, reduce motion, validasi native/
model, kegagalan ekspor yang disimulasikan, serta fokus/scroll form di belakang
modal pesan. Rincian hasil tercatat pada riwayat perubahan.
