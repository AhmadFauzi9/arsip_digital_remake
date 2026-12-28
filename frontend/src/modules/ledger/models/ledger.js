import { gradeAverage, gradeRoster, gradeStudentSex, rosterStamp, scoreValue, PREVIEW_KKM } from "../../grade-submissions/models/grades";
import { assignmentClassKey } from "@/utils/assignments";
import { isAdminRole } from "@/utils/previewRoles";

export const LEDGER_PAGE_SIZES = [10, 20, 50, 100];
export const ledgerKey = ({ year, semester, classId }) => JSON.stringify([year, semester, classId]);
export const ledgerSubjectList = subjects => subjects.filter(row => row.active && !row.removed);
export const LEDGER_CONDUCT = ["Sangat Baik", "Baik", "Cukup", "Kurang"];
export const LEDGER_SUPPORT = [
  { key: "activity", label: "Jenis", type: "text", maxLength: 120, width: 130 },
  { key: "predicate", label: "Nilai", type: "predicate", maxLength: 2, width: 44 },
  ...["Kelakuan", "Kerajinan", "Kerapian"].map(label => ({ key: label.toLowerCase(), label, type: "conduct", width: 116 })),
  ...["Sakit", "Izin", "Alpa"].map(label => ({ key: label.toLowerCase(), label, type: "days", maxLength: 3, width: 44 })),
  { key: "note", label: "Memo untuk Orang Tua", type: "text", maxLength: 500, width: 180 },
];
export function ledgerSupportIssue(changes, data) {
  for (const [id, fields] of Object.entries(changes)) {
    const student = data.rows.find(row => row.id === id); if (!student) return "Siswa tidak tersedia pada kelas ini.";
    for (const [key, value] of Object.entries(fields)) {
      const field = LEDGER_SUPPORT.find(row => row.key === key), text = String(value ?? "");
      if (!field) return "Kolom pendukung tidak tersedia.";
      if (field.type === "days" && text !== "" && !/^\d{1,3}$/.test(text)) return `${student.nama}: ${field.label} harus bilangan bulat 0–999 hari.`;
      if (field.type === "conduct" && text && !LEDGER_CONDUCT.includes(text)) return `${student.nama}: pilih keterangan ${field.label} yang tersedia.`;
      if (field.type === "predicate" && text && !/^[A-Z][+-]?$/.test(text)) return `${student.nama}: predikat kegiatan memakai huruf A–Z, boleh diikuti + atau -.`;
      if (field.maxLength && text.length > field.maxLength) return `${student.nama}: ${field.label} maksimal ${field.maxLength} karakter.`;
    }
  }
  return "";
}
export function ledgerClassAllowed(user, klass, year, homerooms) {
  return Boolean(klass && (isAdminRole(user?.role) || (["wali_kelas", "guru"].includes(user?.role) && homerooms.some(row => row.teacherId === user.teacherId && row.year === year && assignmentClassKey(row.className) === assignmentClassKey(klass.name)))));
}

// Only submitted snapshots enter the ledger; current drafts never replace them.
export function buildLedger({ students, subjects, assignments, entries, period, corrections = {}, support = {} }) {
  const roster = gradeRoster(students, period.classId), stamp = rosterStamp(roster), catalog = ledgerSubjectList(subjects);
  const sources = Object.fromEntries(catalog.map(subject => {
    const tasks = assignments.filter(row => row.classId === period.classId && row.year === period.year && row.semester === period.semester && row.subjectId === subject.id);
    const entry = tasks.length === 1 ? Object.values(entries).find(row => row.assignment?.teacherId === tasks[0].teacherId && row.assignment?.subjectId === subject.id && row.assignment?.classId === period.classId && row.assignment?.year === period.year && row.assignment?.semester === period.semester) : null;
    return [subject.id, entry?.sent && entry.submittedRoster === stamp ? entry : null];
  }));
  const rows = roster.map(student => {
    const cells = Object.fromEntries(catalog.map(subject => {
      const correction = corrections[student.id]?.[subject.id];
      const manual = correction != null && scoreValue(correction) !== null && !Number.isNaN(scoreValue(correction));
      return [subject.id, { value: manual ? Math.round(scoreValue(correction)) : gradeAverage(sources[subject.id]?.sent?.[student.id]), manual }];
    }));
    const values = Object.values(cells).map(cell => cell.value), filled = values.filter(value => value !== null), complete = catalog.length > 0 && filled.length === catalog.length;
    const total = filled.reduce((sum, value) => sum + value, 0);
    return { ...student, cells, support: support[student.id] || {}, filled: filled.length, complete, total: filled.length ? total : null, below: filled.some(value => value < PREVIEW_KKM), average: filled.length ? Math.round(total / catalog.length) : null };
  });
  // RADISTER ranks by total then average, keeps roster order for equal scores.
  [...rows].sort((a, b) => (b.total ?? -1) - (a.total ?? -1) || (b.average ?? -1) - (a.average ?? -1)).forEach((row, index) => { row.ranking = row.filled ? index + 1 : null; });
  return { rows, subjects: catalog, complete: rows.filter(row => row.complete).length, missing: rows.reduce((count, row) => count + catalog.length - row.filled, 0) };
}

export function ledgerLockIssue(data) {
  if (!data.subjects.length) return "Belum ada mata pelajaran aktif di leger.";
  if (!data.rows.length) return "Belum ada siswa aktif pada kelas ini.";
  const first = data.rows.find(row => !row.complete);
  return first ? `${first.nama}: ${data.subjects.length - first.filled} nilai mata pelajaran belum lengkap. Lengkapi seluruh siswa sebelum mengunci leger.` : "";
}

export function ledgerCorrectionIssue(changes, data) {
  if (!Object.keys(changes).length) return "Belum ada perubahan nilai.";
  for (const [studentId, values] of Object.entries(changes)) {
    const student = data.rows.find(row => row.id === studentId);
    if (!student || !Object.keys(values).length) return "Siswa tidak tersedia pada kelas ini.";
    for (const [subjectId, raw] of Object.entries(values)) {
      if (!data.subjects.some(row => row.id === subjectId)) return "Mata pelajaran tidak lagi aktif.";
      if (Number.isNaN(scoreValue(raw))) return `${student.nama}: nilai harus 0–100, maksimal dua angka desimal.`;
    }
  }
  return "";
}

export function ledgerReport(data, rows = data.rows) {
  return { headers: ["No", "NIS", "Nama Siswa", "L/P", "Kelas", ...data.subjects.map(row => row.name), "Jumlah", "Rata-rata", "Rank"],
    rows: rows.map((row, index) => [index + 1, row.nis, row.nama, gradeStudentSex(row), data.klass?.name || "—", ...data.subjects.map(subject => row.cells[subject.id].value ?? "—"), row.total ?? "—", row.average ?? "—", row.ranking ?? "—"]) };
}
