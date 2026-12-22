import { PREVIEW_INITIAL_PASSWORD, PREVIEW_RESET_PASSWORD } from "@/utils/previewCredentials";
export const STUDENT_INITIAL_PASSWORD = PREVIEW_INITIAL_PASSWORD;
export const STUDENT_RESET_PASSWORD = PREVIEW_RESET_PASSWORD;
export const studentAccountId = id => `student:${id}`;
export const studentDisplayName = student => student.nama || student.nis || student.username || "Siswa";

export function createStudentAccount(student, usernames = []) {
  const used = new Set(usernames.map(value => value.toLowerCase()));
  const base = `siswa${student.nis}`;
  let username = base, suffix = 1;
  while (used.has(username.toLowerCase())) username = `${base}_${suffix++}`;
  return { username, passwordPreview: STUDENT_INITIAL_PASSWORD, active: true };
}

export function studentLoginAccount(student) {
  return { id: studentAccountId(student.id), studentId: student.id, nama: studentDisplayName(student), username: student.username,
    password: student.passwordPreview, email: `${student.username}@example.test`, role: "siswa", active: student.active };
}
