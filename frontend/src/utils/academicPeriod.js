export const ACADEMIC_SEMESTERS = ["Ganjil", "Genap"];

export const academicPeriodKey = (yearId, semester) => JSON.stringify([yearId, semester]);

export function initialAcademicPeriod() {
  return { yearId: "year-2026", semester: ACADEMIC_SEMESTERS[0], open: { [academicPeriodKey("year-2026", ACADEMIC_SEMESTERS[0])]: true }, revision: 0 };
}

// A missing status is closed: adding or activating a period never opens grade entry.
export const isGradeEntryOpen = (state, yearId, semester) => Boolean(state.open[academicPeriodKey(yearId, semester)]);

export const canEnterGrades = (state, yearId, semester) => state.yearId === yearId && state.semester === semester && isGradeEntryOpen(state, yearId, semester);

export function academicPeriodIssue(state, years, draft, expectedRevision) {
  if (expectedRevision !== undefined && expectedRevision !== state.revision) return "Periode berubah. Tutup lalu buka kembali pengaturan periode.";
  if (!years.some(row => row.id === draft.yearId)) return "Tahun ajaran tidak tersedia.";
  if (!ACADEMIC_SEMESTERS.includes(draft.semester)) return "Pilih semester Ganjil atau Genap.";
  return "";
}

export function changeAcademicPeriod(state, draft) {
  return { ...state, yearId: draft.yearId, semester: draft.semester, revision: state.revision + 1 };
}

export function changeGradeEntry(state, opened) {
  return { ...state, open: { ...state.open, [academicPeriodKey(state.yearId, state.semester)]: opened }, revision: state.revision + 1 };
}
