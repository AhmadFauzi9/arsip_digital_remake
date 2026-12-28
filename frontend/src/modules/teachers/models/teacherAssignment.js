import { applyAssignmentChanges } from "@/utils/assignments";
import { teacherAssignmentUnavailableReason } from "@/utils/teacherEmployment";

export function planAssignmentChanges(year, changes, teachers, assignments, { years, classes }) {
  if (!years.some(row => row.name === year)) return { issue: "Pilih tahun ajaran yang tersedia." };
  if (!changes.length) return { issue: "Pilih kelas terlebih dahulu." };
  const seen = new Set();
  for (const row of changes) {
    if (!classes.some(item => item.name === row.className) || seen.has(row.className)) return { issue: "Kelas tidak tersedia atau ditulis lebih dari sekali." };
    seen.add(row.className);
    if (!row.teacherId) continue;
    const teacher = teachers.find(item => item.id === Number(row.teacherId));
    if (!teacher) return { issue: `Guru untuk kelas ${row.className} tidak tersedia.` };
    const unavailable = teacherAssignmentUnavailableReason(teacher);
    if (unavailable && !assignments.some(item => item.year === year && item.className === row.className && item.teacherId === teacher.id)) return { issue: `${teacher.nama}: ${unavailable}` };
  }
  const next = applyAssignmentChanges(assignments, year, changes), used = new Map();
  for (const row of next.filter(item => item.year === year)) {
    if (used.has(row.teacherId)) return { issue: `${teachers.find(item => item.id === row.teacherId)?.nama || "Guru"} tidak dapat menjadi wali ${used.get(row.teacherId)} dan ${row.className} pada tahun yang sama.` };
    used.set(row.teacherId, row.className);
  }
  return { next, issue: "" };
}

export function validateAssignment(draft, teachers, assignments, { years, classes }, { replaceClass, allowMove = true } = {}) {
  const teacher = teachers.find(item => item.id === Number(draft.teacherId));
  if (!teacher) return "Pilih guru terlebih dahulu.";
  if (!years.some(row => row.name === draft.year) || !classes.some(row => row.name === draft.className)) return "Pilih tahun ajaran dan kelas yang tersedia.";
  const current = assignments.find(row => row.year === draft.year && row.teacherId === teacher.id);
  const unavailable = teacherAssignmentUnavailableReason(teacher);
  if (unavailable && current?.className !== draft.className) return unavailable;
  if (!allowMove && current && current.className !== draft.className) return `${teacher.nama} sudah menjadi wali ${current.className} pada tahun ${draft.year}.`;
  const existing = assignments.find(row => row.year === draft.year && row.className === draft.className && row.teacherId !== Number(draft.teacherId));
  if (existing && replaceClass !== draft.className) return `Kelas ${draft.className} sudah memiliki wali pada tahun ${draft.year}.`;
  return "";
}

export function syncAssignmentJobs(teachers, assignments) {
  const assigned = new Set(assignments.map(row => row.teacherId));
  return teachers.map(teacher => {
    if (assigned.has(teacher.id) && !teacher.jabatans.includes("Wali Kelas")) return { ...teacher, jabatans: [...teacher.jabatans, "Wali Kelas"], assignmentWaliRole: true };
    if (!assigned.has(teacher.id) && teacher.assignmentWaliRole) return { ...teacher, jabatans: teacher.jabatans.filter(job => job !== "Wali Kelas"), assignmentWaliRole: false };
    return teacher;
  });
}
