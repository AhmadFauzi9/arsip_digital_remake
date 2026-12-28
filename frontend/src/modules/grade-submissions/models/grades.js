export const GRADE_COLUMNS = [...Array.from({ length: 5 }, (_, index) => ({ key: `uh${index + 1}`, label: `UH ${index + 1}` })), { key: "sts", label: "Nilai STS" }];
export const GRADE_PAGE_SIZES = [10, 20, 50, 100];
export const PREVIEW_KKM = 70;
export const GRADE_HEADERS = ["No", "NIS", "Nama Siswa", "L/P", ...GRADE_COLUMNS.map(row => row.label), "Rata-rata", "Ketercapaian"];
export const gradeStudentSex = student => ({ Perempuan: "P", "Laki-laki": "L", P: "P", L: "L" }[student.jenis_kelamin] || "—");
export const emptyGradeEntry = () => ({ values: {}, saved: {}, sent: null, version: 0, submittedAt: null, submittedRoster: "" });
export const rosterStamp = students => JSON.stringify(students.map(row => [row.id, row.nis, row.nama]).sort((a, b) => String(a[0]).localeCompare(String(b[0]))));
export const gradeRoster = (students, classId) => students.filter(row => row.classId === classId && row.status === "Aktif" && !row.graduation).sort((a, b) => a.nama.localeCompare(b.nama, "id-ID"));

export function gradeWriteIssue({ user, assignment, teacherIssue, subject, classExists, periodOpen }) {
  if (!assignment) return "Penugasan mengajar tidak tersedia.";
  if (!["guru", "wali_kelas"].includes(user?.role) || user.teacherId !== assignment.teacherId) return "Pengisian nilai hanya untuk guru pemilik penugasan. Admin memantau setoran.";
  if (teacherIssue) return teacherIssue;
  if (!subject?.active || subject.removed) return "Mata pelajaran tidak aktif. Hubungi Admin.";
  if (!classExists) return "Kelas tidak tersedia.";
  return periodOpen ? "" : "Pengisian nilai periode ini ditutup atau bukan periode aktif.";
}

export function gradeTokenIssue(expected, current) {
  return !expected || expected.key !== current.key || expected.revision !== current.revision || expected.version !== current.version || expected.roster !== current.roster ? "Periode, siswa atau draft berubah. Tutup dialog dan coba kembali." : "";
}

export function scoreValue(raw) {
  if (raw == null || String(raw).trim() === "") return null;
  const text = String(raw).trim().replace(",", ".");
  if (!/^\d{1,3}(\.\d{1,2})?$/.test(text)) return NaN;
  const value = Number(text);
  return value >= 0 && value <= 100 ? value : NaN;
}

// RADISTER: STS wajib; UH kosong tidak dihitung; hasil dibulatkan.
export function gradeAverage(values = {}) {
  if (scoreValue(values.sts) === null) return null;
  const scores = GRADE_COLUMNS.map(col => scoreValue(values[col.key])).filter(value => value !== null);
  return scores.some(Number.isNaN) ? null : Math.round(scores.reduce((sum, value) => sum + value, 0) / scores.length);
}

export function validateGrades(values, students, submitting = false) {
  if (!students.length) return "Belum ada siswa aktif pada kelas ini.";
  for (const student of students) {
    for (const column of GRADE_COLUMNS) {
      if (Number.isNaN(scoreValue(values[student.id]?.[column.key]))) return `${student.nama}: ${column.label} harus 0–100, maksimal dua angka desimal.`;
    }
    if (submitting && scoreValue(values[student.id]?.sts) === null) return `${student.nama}: Nilai STS belum diisi.`;
  }
  return "";
}

const sameValues = (a, b, students) => students.every(student => GRADE_COLUMNS.every(column => scoreValue(a?.[student.id]?.[column.key]) === scoreValue(b?.[student.id]?.[column.key])));
export const hasUnsavedGrades = (entry, students) => !sameValues(entry.values, entry.saved, students);
export function submissionStatus(entry, students) {
  if (entry.sent) return sameValues(entry.values, entry.sent, students) && entry.submittedRoster === rosterStamp(students) ? "Sudah mengirim" : "Perlu dikirim ulang";
  return Object.keys(entry.saved).length ? "Draft tersimpan" : "Belum mengirim";
}

export function planGradeImport(records, students) {
  const changes = {}, seen = new Set();
  if (!records.length) throw Error("Excel tidak memiliki baris nilai.");
  for (const row of records) {
    const student = students.find(item => String(item.nis) === String(row.nis).trim());
    const prefix = `Baris ${row.line}: `;
    if (!row.nis || !student) throw Error(prefix + "NIS tidak ditemukan pada kelas ini.");
    if (seen.has(student.id)) throw Error(prefix + "NIS tercatat lebih dari sekali.");
    if (student.nama.trim().toLocaleLowerCase("id-ID") !== row.nama.trim().toLocaleLowerCase("id-ID")) throw Error(prefix + `nama tidak sesuai NIS ${row.nis}.`);
    const issue = validateGrades({ [student.id]: row.values }, [student], true);
    if (issue) throw Error(prefix + issue);
    seen.add(student.id); changes[student.id] = row.values;
  }
  return changes;
}
