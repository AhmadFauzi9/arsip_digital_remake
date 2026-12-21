"use client";

import { createContext, useContext, useRef, useState } from "react";
import { useMasterData } from "@/modules/master";
import { upsertAssignmentRows, removeClassAssignmentRows } from "@/utils/assignments";
import { syncAssignmentJobs, validateAssignment, planAssignmentChanges } from "../models/teacherAssignment";
import { createTeacherExamples, normalizeTeacher, planTeacherEdits, validateTeacher } from "../models/teachers";

const TeachersContext = createContext(null);

export function TeachersProvider({ children }) {
  const [teachers, setTeachers] = useState(createTeacherExamples);
  const master = useMasterData();
  const { assignments, upsertAssignment, removeClassAssignment, removeTeacherAssignments } = master;
  const sequence = useRef(teachers.length);
  function newTeacher(draft, id) {
    return { ...normalizeTeacher(draft), id, username: `guru${String(id).padStart(2, "0")}`, active: true, passwordPreview: "contoh123" };
  }
  function saveTeacher(draft, id) {
    const data = normalizeTeacher(draft);
    if (assignments.some(row => row.teacherId === id)) data.jabatans = [...new Set([...data.jabatans, "Wali Kelas"])];
    if (id) setTeachers(rows => rows.map(row => row.id === id ? { ...row, ...data } : row));
  }
  const patchTeacher = (id, patch) => setTeachers(rows => rows.map(row => row.id === id ? { ...row, ...patch } : row));
  function editTeachers(drafts) {
    const plan = planTeacherEdits(drafts, teachers);
    if (plan.issue) return plan;
    setTeachers(syncAssignmentJobs(plan.candidates, assignments));
    return {};
  }
  function prepareCreation(drafts) {
    const created = [], seen = [...teachers];
    if (!drafts.length) return { issue: "Belum ada guru yang akan ditambahkan." };
    for (const [index, draft] of drafts.entries()) {
      const issue = validateTeacher(draft, seen);
      if (issue) return { issue };
      const teacher = newTeacher(draft, sequence.current + index + 1);
      created.push(teacher); seen.push(teacher);
    }
    return { created };
  }
  function commitCreation(created, initialWali) {
    sequence.current = Math.max(sequence.current, ...created.map(row => row.id));
    initialWali.forEach(upsertAssignment);
    setTeachers(rows => syncAssignmentJobs([...rows, ...created], [...assignments, ...initialWali]));
  }
  function saveAssignment(draft, options) {
    const issue = validateAssignment(draft, teachers, assignments, master, options);
    if (issue) return issue;
    const next = upsertAssignmentRows(assignments, draft);
    upsertAssignment(draft);
    setTeachers(rows => syncAssignmentJobs(rows, next));
    return "";
  }
  function deleteAssignment(year, className) {
    if (!assignments.some(row => row.year === year && row.className === className)) return "Penugasan tidak lagi tersedia.";
    const next = removeClassAssignmentRows(assignments, year, className);
    removeClassAssignment(year, className);
    setTeachers(rows => syncAssignmentJobs(rows, next));
    return "";
  }
  function deleteTeacher(id) {
    setTeachers(rows => rows.filter(row => row.id !== id));
    removeTeacherAssignments(id);
  }
  function changeAssignments(year, changes) {
    const plan = planAssignmentChanges(year, changes, teachers, assignments, master);
    if (plan.issue) return plan.issue;
    master.changeAssignments(year, changes);
    setTeachers(rows => syncAssignmentJobs(rows, plan.next));
    return "";
  }
  return <TeachersContext.Provider value={{ teachers, assignments, saveTeacher, editTeachers, patchTeacher, deleteTeacher, prepareCreation, commitCreation, saveAssignment, deleteAssignment, changeAssignments }}>{children}</TeachersContext.Provider>;
}

export function useTeachers() {
  const value = useContext(TeachersContext);
  if (!value) throw new Error("useTeachers harus berada di dalam TeachersProvider.");
  return value;
}
