import { scoreValue, PREVIEW_KKM } from "../../grade-submissions/models/grades";

// Compatibility contract for the locally adopted RADISTER renderer.
export const MATA_PELAJARAN = [];
export function subjectGrade(grades, key) {
  const value = scoreValue(grades?.[key]); return value === null || Number.isNaN(value) ? "" : Math.round(value);
}
export function hitungStatistikSiswa(grades, subjects) {
  const values = subjects.map(subject => subjectGrade(grades, subject.key)).filter(value => value !== "");
  const total = values.reduce((sum, value) => sum + value, 0);
  return { total, avg: values.length && subjects.length ? Math.round(total / subjects.length) : 0, countFilled: values.length };
}
export const predikatPengembanganDiri = value => String(value ?? "").trim().toUpperCase().match(/^([A-Z][+-]?)(?=$|\s|\()/)?.[1] ?? "";
export function formatAkhlakRaport(mark) {
  const note = String(mark?.ket ?? "").trim(), predicate = { "sangat baik": "A", baik: "B", cukup: "C", kurang: "D" }[note.toLowerCase().replace(/\s+/g, " ")];
  return predicate ? `${predicate} — ${note}` : note || "–";
}
export const getWaliReportSettings = (settings, klass) => settings[klass?.id];
export const belowReportKKM = value => value !== "" && value != null && Number(value) < PREVIEW_KKM;
