---
title: 24. Log Upload Ijazah
sidebar_position: 24
---

## Tujuan dan kondisi

Buka **Ijazah → Log Upload Ijazah** sebagai Admin/Superuser. Menu mencatat
hasil upload satuan/batch, berbeda dari Riwayat Ijazah yang membandingkan edit
metadata. Tersedia 12 data dummy, termasuk Sukses (hijau), Parsial (jingga),
Gagal (merah) dan Diproses (netral). Status dummy tidak menjalankan worker.

Tabel menampilkan Batch ID, nama file, status, jumlah file, diproses, sukses,
gagal, keterangan, tanggal upload WIB dan uploader. Tabel/filter/toolbar tetap
tampil meski kosong. Jumlah tampilan atas/bawah tersinkron.

## Mencari dan memeriksa

1. Cari batch, nama file, keterangan atau uploader pada pencarian tabel.
   Pencarian juga membaca nama/alasan file di rincian batch.
2. Filter Tanggal/Bulan/Tahun memakai kalender upload WIB, bukan tahun ajaran.
3. Filter Alasan mencari keterangan batch maupun file. Urutkan tanggal ↑/↓
   atau Nama File A–Z/Z–A.
4. Buka titik tiga → Detail untuk melihat ringkasan dan hasil setiap file.

Contoh: cari `DUMMY_BATCH_2.zip` untuk melihat batch parsial. Detail menunjukkan
satu PDF gagal dibaca dan dua PDF sukses. Alasan ini data dummy, bukan hasil
pemeriksaan dokumen nyata. Pada ponsel filter dibuka lewat ikon bersama dan
toolbar menjadi kebab; tabel bergulir di container.

## Catatan dari upload pratinjau

Upload Ijazah satuan yang berhasil dan upload batch Excel+ZIP yang berhasil
menambah catatan, dengan nama pengguna dari sesi dummy. Kegagalan pembacaan PDF
satuan atau validasi/pembacaan batch setelah kedua file dipilih juga dicatat.
Validasi form yang belum lengkap tidak membuat log. Mengganti PDF melalui edit
belum masuk log upload ini.

Batch remake divalidasi seluruhnya sebelum menyimpan. Bila gagal, tidak ada
arsip baru dari batch tersebut yang disimpan. Karena jumlah PDF yang sah belum
tentu diketahui, log kegagalan mencatat **satu pemeriksaan berkas Excel/batch**,
bukan mengarang jumlah PDF gagal. Status Parsial hanya contoh untuk rencana
hasil worker backend; alur batch frontend sekarang tidak menyimpan sebagian.

## Ekspor dan hapus

Centang batch lalu **Ekspor Excel**. Workbook berisi satu baris per rincian
file dengan ringkasan batch diulang; batch tanpa rincian tetap diekspor satu
baris. Tanpa pilihan, toolbar menampilkan modal validasi.

**Hapus Log** pada toolbar/dropdown menghapus batch beserta catatan file setelah
konfirmasi. Di dalam Detail, dropdown setiap file dapat menghapus catatannya
saja setelah konfirmasi. Ringkasan jumlah/status batch tetap hasil proses
semula, tidak dihitung ulang karena catatan file dihapus. Membatalkan konfirmasi
mempertahankan catatan. Menghapus log tidak menghapus arsip/PDF atau mengulang
upload. Tidak ada tombol retry atau pemulihan file pada halaman ini.

## Penyimpanan dan rencana backend

Log/arsip berada pada provider memori yang sama; navigasi mempertahankan data,
reload/reset portal mengembalikan fixture. Belum ada API, cloud, worker atau
audit permanen. Peran/actor hanya simulasi frontend.

Backend perlu menetapkan ID batch, identitas uploader, waktu, status proses
dan hasil per file secara tepercaya; gunakan idempotensi agar retry tidak
membuat upload/log ganda. Tetapkan kebijakan retensi serta izin hapus log agar
catatan untuk pemeriksaan/recovery tidak hilang sembarangan. Hapus catatan
pratinjau tidak boleh dianggap implementasi kebijakan produksi.
