"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useMasterData, useYearReferences } from "@/modules/master";
import { useSubjectTeachers, subjectAssignmentKey } from "@/modules/subject-teachers";
import { useTeachers } from "@/modules/teachers/context";
import { useStudentRecords } from "@/modules/students/context";
import { usePreviewSession } from "@/modules/auth/context";
import { teacherAssignmentUnavailableReason } from "@/utils/teacherEmployment";
import { isAdminRole } from "@/utils/previewRoles";
import { assignmentClassKey } from "@/utils/assignments";
import { emptyGradeEntry, GRADE_COLUMNS, gradeRoster, gradeTokenIssue, gradeWriteIssue, rosterStamp, scoreValue, validateGrades } from "../models/grades";
import { buildLedger, ledgerClassAllowed, ledgerCorrectionIssue, ledgerKey, ledgerLockIssue, ledgerSupportIssue } from "@/modules/ledger/models/ledger";
import { createLedgerExamples } from "@/modules/ledger/models/ledgerExamples";
import { useReportSettings } from "@/modules/report-settings/context";

const Context = createContext(null);
export function GradeSubmissionsProvider({ children }) {
  const master = useMasterData(), { assignments, subjects } = useSubjectTeachers(), { teachers } = useTeachers(), { students } = useStudentRecords(), { user } = usePreviewSession();
  const reportSettings = useReportSettings();
  const [entries, setEntries] = useState({}), entriesRef = useRef(entries);
  const [ledgers, setLedgers] = useState(() => createLedgerExamples(students, subjects)), ledgersRef = useRef(ledgers);
  useYearReferences("grades", [...Object.values(entries).map(row => row.assignment.year), ...Object.values(ledgers).map(row => row.period.year)]);
  const teacherIds = JSON.stringify([...new Set(Object.values(entries).map(row => row.assignment.teacherId))]);
  const classIds = JSON.stringify([...new Set([...Object.values(entries).map(row => row.assignment.classId), ...Object.values(ledgers).map(row => row.period.classId)])]);
  const { registerTeacherAssignmentReferences, registerClassReferences } = master;
  useEffect(() => registerTeacherAssignmentReferences("grades", JSON.parse(teacherIds)), [teacherIds, registerTeacherAssignmentReferences]);
  useEffect(() => registerClassReferences("grades", JSON.parse(classIds)), [classIds, registerClassReferences]);

  function contextFor(key) {
    const assignment = assignments.find(row => subjectAssignmentKey(row) === key);
    const entry = entriesRef.current[key] || emptyGradeEntry();
    const roster = assignment ? gradeRoster(students, assignment.classId) : [];
    const year = master.years.find(row => row.name === assignment?.year);
    const teacher = teachers.find(row => row.id === assignment?.teacherId);
    const subject = subjects.find(row => row.id === assignment?.subjectId);
    const issue = (assignment && ledgersRef.current[ledgerKey(assignment)]?.locked ? "Leger kelas ini terkunci. Hubungi Wali Kelas/Admin untuk membuka kunci sebelum mengubah atau mengirim nilai." : gradeWriteIssue({ user, assignment, teacherIssue: teacherAssignmentUnavailableReason(teacher), subject,
      classExists: master.classes.some(row => row.id === assignment?.classId), periodOpen: master.canEnterGrades(year?.id, assignment?.semester) })) || reportSettings.submissionIssue(assignment);
    return { assignment, entry, roster, issue, token: { key, revision: master.academicPeriod.revision, version: entry.version, roster: rosterStamp(roster) } };
  }

  function commit(token, operation, changes = {}) {
    const context = contextFor(token?.key), { assignment, entry, roster } = context;
    if (context.issue) return context.issue;
    const tokenIssue = gradeTokenIssue(token, context.token); if (tokenIssue) return tokenIssue;
    if (!roster.length) return "Belum ada siswa aktif pada kelas ini.";
    if (!["edit", "save", "send"].includes(operation)) return "Tindakan nilai tidak tersedia.";
    if (Object.keys(changes).some(id => !roster.some(row => row.id === id) || Object.keys(changes[id]).some(key => !GRADE_COLUMNS.some(col => col.key === key)))) return "Isian nilai tidak sesuai siswa atau kolom kelas ini.";
    let values = { ...entry.values, ...Object.fromEntries(Object.entries(changes).map(([id, value]) => [id, { ...entry.values[id], ...value }])) };
    if (operation !== "edit") {
      const issue = validateGrades(values, roster, operation === "send");
      if (issue) return issue;
      values = Object.fromEntries(roster.map(student => [student.id, Object.fromEntries(GRADE_COLUMNS.map(col => [col.key, scoreValue(values[student.id]?.[col.key]) ?? ""]))]));
    }
    const nextEntry = { ...entry, assignment: { ...assignment }, values, version: entry.version + 1,
      ...(operation !== "edit" ? { saved: structuredClone(values) } : {}),
      ...(operation === "send" ? { sent: structuredClone(values), submittedAt: new Date().toISOString(), submittedRoster: rosterStamp(roster) } : {}) };
    const next = { ...entriesRef.current, [token.key]: nextEntry };
    entriesRef.current = next; setEntries(next); return "";
  }
  function ledgerContext(period) {
    const key = ledgerKey(period), klass = master.classes.find(row => row.id === period.classId), state = ledgersRef.current[key] || { corrections: {}, locked: false, version: 0 };
    const allowed = ledgerClassAllowed(user, klass, period.year, master.assignments);
    const data = buildLedger({ students, subjects, assignments, entries: entriesRef.current, period, corrections: state.corrections, support: state.support });
    const fingerprint = JSON.stringify([data.subjects.map(row => [row.id, row.name, row.code]), data.rows.map(row => [row.id, row.nis, row.nama, row.cells, row.support]), assignments.filter(row => ledgerKey(row) === key)]);
    const active = period.year === master.activeYear?.name && period.semester === master.activeSemester;
    const teacherIssue = !isAdminRole(user?.role) ? teacherAssignmentUnavailableReason(teachers.find(row => row.id === user?.teacherId)) : "";
    const issue = !allowed ? "Leger hanya tersedia untuk Admin/Superuser atau Wali Kelas sesuai penugasan." : teacherIssue || (!active ? "Perubahan leger hanya untuk periode akademik aktif." : "");
    const wali = master.assignments.find(row => row.year === period.year && assignmentClassKey(row.className) === assignmentClassKey(klass?.name));
    return { ...data, klass, period, state, allowed, issue, waliName: teachers.find(row => row.id === wali?.teacherId)?.nama || "Belum ada wali kelas", dirty: state.savedFingerprint !== fingerprint, stale: state.locked && state.fingerprint !== fingerprint, token: { key, fingerprint, revision: master.academicPeriod.revision, version: state.version, period: { ...period } } };
  }
  function commitLedger(token, operation, changes = {}) {
    if (!token?.period || !["correct", "support", "save", "lock", "unlock"].includes(operation)) return "Tindakan leger tidak tersedia.";
    const context = ledgerContext(token.period), { state } = context;
    if (context.issue) return context.issue;
    if (JSON.stringify(context.token) !== JSON.stringify(token)) return "Periode, nilai, siswa atau mata pelajaran berubah. Tutup dialog dan coba kembali.";
    if (operation !== "unlock" && state.locked) return "Leger terkunci. Buka kunci terlebih dahulu.";
    if (operation === "unlock" && !state.locked) return "Leger sudah terbuka.";
    let nextState = { ...state, period: { ...token.period }, version: state.version + 1 };
    if (operation === "correct") {
      const issue = ledgerCorrectionIssue(changes, context); if (issue) return issue;
      const corrections = structuredClone(state.corrections);
      for (const [studentId, values] of Object.entries(changes)) {
        corrections[studentId] = { ...corrections[studentId] };
        for (const [subjectId, raw] of Object.entries(values)) {
          if (scoreValue(raw) === null) delete corrections[studentId][subjectId]; else corrections[studentId][subjectId] = scoreValue(raw);
        }
      }
      nextState.corrections = corrections;
    } else if (operation === "support") {
      const issue = ledgerSupportIssue(changes, context); if (issue) return issue;
      nextState.support = { ...state.support };
      for (const [id, fields] of Object.entries(changes)) nextState.support[id] = { ...state.support?.[id], ...fields };
    } else if (operation === "save") {
      nextState.savedFingerprint = context.token.fingerprint;
    } else {
      if (operation === "lock") { const issue = ledgerLockIssue(context); if (issue) return issue; }
      nextState = { ...nextState, locked: operation === "lock", fingerprint: context.token.fingerprint, savedFingerprint: context.token.fingerprint, at: new Date().toISOString(), by: user.username };
    }
    const next = { ...ledgersRef.current, [token.key]: nextState }; ledgersRef.current = next; setLedgers(next); return "";
  }
  return <Context.Provider value={{ entries, ledgers, contextFor, commit, ledgerContext, commitLedger, submissionDeadline: reportSettings.form.deadlineSetor }}>{children}</Context.Provider>;
}
export function useGradeSubmissions() {
  const value = useContext(Context);
  if (!value) throw Error("GradeSubmissionsProvider diperlukan.");
  return value;
}
