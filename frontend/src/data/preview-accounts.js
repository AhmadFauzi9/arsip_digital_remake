import { PREVIEW_INITIAL_PASSWORD } from "@/utils/previewCredentials";
// Kredensial dummy publik untuk demonstrasi frontend, bukan akun produksi.
export const PREVIEW_ACCOUNTS = [
  { id: "demo-superuser", nama: "Superuser", username: "superuser", password: PREVIEW_INITIAL_PASSWORD, email: "superuser@example.test", role: "superuser", active: true },
  { id: "demo-admin", nama: "Admin Madrasah", username: "admin", password: PREVIEW_INITIAL_PASSWORD, email: "admin@example.test", role: "admin", active: true },
  { id: "demo-admin-operator", nama: "Admin Operator", username: "admin2", password: PREVIEW_INITIAL_PASSWORD, email: "admin2@example.test", role: "admin", active: true },
  { id: "demo-wali", nama: "Siti Aminah", username: "wali", password: PREVIEW_INITIAL_PASSWORD, email: "wali@example.test", role: "wali_kelas", active: true, teacherId: 2 },
  { id: "demo-guru", nama: "Muhammad Yusuf", username: "guru", password: PREVIEW_INITIAL_PASSWORD, email: "guru@example.test", role: "guru", active: true, teacherId: 3 },
  { id: "student:siswa-contoh-1", studentId: "siswa-contoh-1", nama: "Aditya Pratama", username: "siswa", password: PREVIEW_INITIAL_PASSWORD, email: "siswa@example.test", role: "siswa", active: true },
];
