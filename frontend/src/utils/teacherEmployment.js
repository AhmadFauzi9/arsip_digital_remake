// Aturan murni bersama Data Guru, Wali Kelas dan Master Jabatan.
export const TEACHER_EMPLOYMENT_STATUSES = ["Aktif", "Berhenti", "Pensiun"];

export function teacherEmploymentStatus(teacher) {
  return teacher?.employmentStatus || "Aktif";
}

export function teacherAssignmentUnavailableReason(teacher) {
  if (!teacher?.active) return "Akun guru nonaktif.";
  const status = teacherEmploymentStatus(teacher);
  return status === "Aktif" ? "" : `Status kepegawaian ${status}. Ubah ke Aktif sebelum memberi tugas baru.`;
}
