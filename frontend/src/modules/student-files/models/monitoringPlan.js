export const RECOVERY_PLAN = [
  { title: "Upload dan penggantian", text: "Sistem memeriksa file dan metadata sebelum menyatakan berhasil. Koneksi terputus diperiksa terlebih dahulu agar tidak memicu upload ganda." },
  { title: "Pembersihan file lama", text: "Dijalankan terpisah setelah file baru tersimpan. File hanya dihapus setelah dipastikan tidak digunakan oleh record lain." },
  { title: "Arsip dan pemindahan", text: "Sistem mencatat lokasi asal, tujuan dan tahap pekerjaan, lalu melanjutkan atau memulihkan lokasi berdasarkan hasil pemeriksaan." },
  { title: "Pemulihan dari Sampah", text: "Restore dilanjutkan menggunakan proses yang sama. Percobaan ulang tidak membuat pemulihan atau referensi file ganda." },
];
export const RECOVERY_STATES = [
  ["Gangguan sementara", "Sistem menjadwalkan percobaan ulang dengan jeda dan batas percobaan."],
  ["Hasil belum pasti", "Sistem memeriksa penyimpanan dan metadata sebelum mengulangi pekerjaan."],
  ["Upload berhasil, cleanup tertunda", "Berkas baru tetap tersimpan. Operator tidak perlu mengunggah ulang."],
  ["Konflik atau percobaan habis", "Proses ditahan dan diteruskan kepada admin dengan alasan yang jelas."],
];
