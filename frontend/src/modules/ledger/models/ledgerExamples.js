import { ledgerKey, ledgerSubjectList } from "./ledger";
import { gradeRoster } from "../../grade-submissions/models/grades";
import { DEFAULT_ACADEMIC_YEAR, ACADEMIC_SEMESTERS } from "@/utils/academicPeriod";

// Deterministic preview fixture; never generates assignments/submissions or reseeds edits.
export function createLedgerExamples(students, subjects) {
  const roster = gradeRoster(students, "class-1").filter(student => student.id.startsWith("siswa-contoh-"));
  if (!roster.length) return {};
  const catalog = ledgerSubjectList(subjects), corrections = {}, support = {};
  roster.forEach((student, index) => {
    corrections[student.id] = Object.fromEntries(catalog.map((subject, subjectIndex) => {
      // High, mid and remedial profiles, with differences between subjects.
      const base = [92, 81, 64, 86, 73, 58][index % 6];
      return [subject.id, Math.max(45, Math.min(100, base + ((index * 3 + subjectIndex * 7) % 17) - 8))];
    }));
    support[student.id] = { activity: ["Pramuka", "Banjari", "Tahfiz", "Pencak Silat"][index % 4], predicate: ["A", "B", "A-", "B+"][index % 4],
      kelakuan: index % 5 === 0 ? "Sangat Baik" : "Baik", kerajinan: index % 6 === 2 ? "Cukup" : "Baik", kerapian: index % 4 === 0 ? "Sangat Baik" : "Baik",
      sakit: String(index % 4), izin: String(index % 3), alpa: String(index % 7 === 0 ? 1 : 0),
      note: index % 6 === 2 || index % 6 === 5 ? "Tingkatkan latihan dan ikuti pendampingan mapel yang belum tuntas." : "Pertahankan semangat belajar dan kedisiplinan." };
  });
  const period = { year: DEFAULT_ACADEMIC_YEAR, semester: ACADEMIC_SEMESTERS[0], classId: "class-1" };
  return { [ledgerKey(period)]: { period, corrections, support, locked: false, version: 0, example: true } };
}
