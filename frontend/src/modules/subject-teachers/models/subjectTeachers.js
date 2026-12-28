import { matchesClassId } from "@/utils/classFilters";
import { ACADEMIC_SEMESTERS, DEFAULT_ACADEMIC_YEAR } from "@/utils/academicPeriod";
import { teacherCodeIssue } from "@/utils/teacherCode";
import { teacherAssignmentUnavailableReason } from "@/utils/teacherEmployment";

export const SUBJECT_SEMESTERS = ACADEMIC_SEMESTERS;
export const SUBJECT_PAGE_SIZES = [10, 25, 50, 100];
export const subjectPeriodKey = row => JSON.stringify([row.year, row.semester, row.classId, row.subjectId]);
export const subjectAssignmentKey = row => JSON.stringify([row.teacherId, subjectPeriodKey(row)]);
export const subjectAssignmentLabel = (row, classes, subjects) => `${subjects.find(item => item.id === row.subjectId)?.name || "Mapel tidak tersedia"} · ${classes.find(item => item.id === row.classId)?.name || "Kelas tidak tersedia"} · ${row.semester}`;

export function createSubjectAssignmentExamples() {
  return [
    { teacherId: 1, classId: "class-1", subjectId: "subject-8" },
    { teacherId: 1, classId: "class-2", subjectId: "subject-8" },
    { teacherId: 2, classId: "class-1", subjectId: "subject-7" },
    { teacherId: 3, classId: "class-3", subjectId: "subject-9" },
    { teacherId: 4, classId: "class-5", subjectId: "subject-11" },
  ].map(row => ({ ...row, year: DEFAULT_ACADEMIC_YEAR, semester: ACADEMIC_SEMESTERS[0] }));
}

export function planSubjectAssignments(assignments, changes, period, teachers, classes, years, subjects) {
  if (!years.some(row => row.name === period.year) || !SUBJECT_SEMESTERS.includes(period.semester)) return { issue: "Pilih tahun ajaran dan semester yang tersedia." };
  const touched = new Set(changes.map(row => Number(row.teacherId)));
  if (!changes.length || touched.size !== changes.length) return { issue: "Pilih guru yang tersedia tanpa pengulangan." };
  const incoming = [];
  for (const change of changes) {
    const teacher = teachers.find(row => row.id === Number(change.teacherId));
    if (!teacher) return { issue: "Guru tidak tersedia di Data Guru." };
    if (!Array.isArray(change.items) || change.items.length > 100) return { issue: `${teacher.nama}: maksimal 100 pasangan penugasan per guru.` };
    for (const item of change.items) {
      if (!classes.some(row => row.id === item.classId) || !subjects.some(row => row.id === item.subjectId)) return { issue: `${teacher.nama}: pilih kelas dan mapel yang tersedia.` };
      const next = { teacherId: teacher.id, year: period.year, semester: period.semester, classId: item.classId, subjectId: item.subjectId };
      const same = assignments.some(row => subjectAssignmentKey(row) === subjectAssignmentKey(next));
      const codeIssue = teacherCodeIssue(teacher.kode_guru, teachers, teacher.id);
      if (!same && codeIssue) return { issue: `${teacher.nama}: ${codeIssue} Perbaiki melalui Daftar Guru sebelum menambah tugas mapel.` };
      const subject = subjects.find(row => row.id === item.subjectId);
      if (!same && !subject.active) return { issue: subject.name + ": mapel nonaktif tidak dapat menerima penugasan baru." };
      const reason = teacherAssignmentUnavailableReason(teacher);
      if (!same && reason) return { issue: `${teacher.nama}: ${reason}` };
      incoming.push(next);
    }
  }
  const next = [...assignments.filter(row => row.year !== period.year || row.semester !== period.semester || !touched.has(row.teacherId)), ...incoming];
  const seen = new Map();
  for (const row of next) {
    const key = subjectPeriodKey(row);
    if (seen.has(key)) return { issue: `${subjectAssignmentLabel(row, classes, subjects)} sudah dipakai ${teachers.find(teacher => teacher.id === seen.get(key))?.nama || "guru lain"}. Akhiri tugas lama atau perbaiki pilihan ganda.` };
    seen.set(key, row.teacherId);
  }
  return { next };
}

export function buildSubjectTeacherRows(teachers, assignments, filters, classes, subjects) {
  const query = filters.query.trim().toLocaleLowerCase("id-ID");
  return teachers.map(teacher => ({ ...teacher, items: assignments.filter(row => row.teacherId === teacher.id && row.year === filters.year && row.semester === filters.semester) }))
    .filter(row => ((!filters.grade && !filters.section && !filters.subjectId) || row.items.some(item => matchesClassId(item.classId, classes, filters) && (!filters.subjectId || item.subjectId === filters.subjectId)))
      && (!filters.status || (filters.status === "assigned" ? row.items.length > 0 : !row.items.length))
      && [row.kode_guru, row.nama, row.nip_niy, row.username, ...row.items.map(item => subjectAssignmentLabel(item, classes, subjects))].join(" ").toLocaleLowerCase("id-ID").includes(query))
    .sort((a, b) => a.nama.localeCompare(b.nama, "id-ID"));
}
