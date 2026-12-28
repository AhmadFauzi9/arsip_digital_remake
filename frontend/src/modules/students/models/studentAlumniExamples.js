import { emptyStudent } from "./students";

// Identitas fiktif; masuk ke store siswa yang sama agar detail tidak menjadi salinan.
export function createAlumniExamples() {
  return [
    { nama: "Ahmad Zulfikar", nis: "220901", nisn: "8800000001", jenis_kelamin: "Laki-laki", classId: "class-5", className: "IX A", entryYear: "2024/2025", year: "2024/2025", date: "2025-06-14" },
    { nama: "Salsabila Rahma", nis: "230902", nisn: "8800000002", jenis_kelamin: "Perempuan", classId: "class-6", className: "IX B", entryYear: "2024/2025", year: "2025/2026", date: "2026-06-13" },
    { nama: "Muhammad Faris", nis: "230903", nisn: "8800000003", jenis_kelamin: "Laki-laki", classId: "class-5", className: "IX A", entryYear: "2024/2025", year: "2025/2026", date: "2026-06-13" },
  ].map((example, index) => ({
    ...emptyStudent(example.entryYear), id: `alumni-contoh-${index + 1}`, no_absen: String(index + 1),
    nama: example.nama, nis: example.nis, nisn: example.nisn, jenis_kelamin: example.jenis_kelamin,
    tempat_lahir: "Kota Contoh", tanggal_lahir: index === 0 ? "2010-03-12" : "2011-05-18",
    classId: example.classId, kelas_diterima: "VII A", tanggal_masuk: `${example.entryYear.slice(0, 4)}-07-15`,
    status: "Lulus", kelas_keluar_id: example.classId, tahun_keluar: example.year,
    tanggal_keluar: example.date, tanggal_lulus: example.date, alasan_keluar: "Lulus",
    catatan: "DATA DUMMY — identitas fiktif untuk pratinjau Alumni.",
    graduation: { classId: example.classId, className: example.className, year: example.year, at: `${example.date}T03:00:00.000Z`, by: "Admin Contoh" },
  }));
}
