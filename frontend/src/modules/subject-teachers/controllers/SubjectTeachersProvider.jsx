"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { useSubjects } from "@/modules/subjects/context";
import { useMasterData } from "@/modules/master";
import { useTeachers } from "@/modules/teachers/context";
import { usePreviewSession } from "@/modules/auth/context";
import { isAdminRole } from "@/utils/previewRoles";
import { transitionAssignmentTimeline } from "@/utils/assignmentTimeline";
import { createSubjectAssignmentExamples, planSubjectAssignments, subjectAssignmentKey, subjectAssignmentLabel } from "../models/subjectTeachers";

const Context = createContext(null);
export function SubjectTeachersProvider({ children }) {
  const master = useMasterData(), { teachers } = useTeachers(), { user } = usePreviewSession();
  const { subjects } = useSubjects();
  const adapt = rows => rows.map(row => ({ ...row, roleId: subjectAssignmentKey(row) }));
  const labelsFor = (rows, history = []) => Object.fromEntries(rows.map(row => [subjectAssignmentKey(row), history.find(record => !record.endedAt && record.targetId === subjectAssignmentKey(row))?.label || subjectAssignmentLabel(row, master.classes, subjects)]));
  const [state, setState] = useState(() => { const examples = createSubjectAssignmentExamples(); return transitionAssignmentTimeline([], adapt(examples), "mapel", labelsFor(examples), { initial: true }); });
  const { registerYearReferences, registerTeacherAssignmentReferences, registerClassReferences } = master;
  useEffect(() => registerYearReferences("subject-teachers", state.history.map(row => row.year)), [registerYearReferences, state.history]);
  useEffect(() => registerTeacherAssignmentReferences("subject-teachers", state.history.map(row => row.teacherId)), [registerTeacherAssignmentReferences, state.history]);
  useEffect(() => registerClassReferences("subject-teachers", state.history.map(row => row.classId)), [registerClassReferences, state.history]);
  function save(changes, period, expected) {
    if (!isAdminRole(user?.role)) return "Penugasan mapel khusus Admin/Superuser.";
    if (expected !== JSON.stringify(state.assignments)) return "Penugasan berubah. Tutup modal dan buka ulang sebelum menyimpan.";
    const plan = planSubjectAssignments(state.assignments, changes, period, teachers, master.classes, master.years, subjects);
    if (plan.issue) return plan.issue;
    const next = adapt(plan.next), event = { at: new Date().toISOString(), by: user.username, reason: "Perubahan penugasan Guru Mapel" };
    setState(current => transitionAssignmentTimeline(current.history, next, "mapel", labelsFor(next, current.history), event));
    return "";
  }
  return <Context.Provider value={{ subjects, assignments: state.assignments, assignmentHistory: state.history, save }}>{children}</Context.Provider>;
}
export function useSubjectTeachers() {
  const value = useContext(Context);
  if (!value) throw Error("useSubjectTeachers memerlukan SubjectTeachersProvider.");
  return value;
}
