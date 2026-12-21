"use client";

import { useState } from "react";
import { useMasterData } from "@/modules/master";

export default function useTeacherAssignmentController(state, teacher) {
  const { years, classes, activeYear } = useMasterData();
  const yearOptions = [...years].sort((a, b) => b.start - a.start).map(row => row.name);
  const classOptions = classes.map(row => row.name);
  function forTeacher(teacherId, year) {
    const current = state.assignments.find(row => row.teacherId === Number(teacherId) && row.year === year);
    return { teacherId: String(teacherId || ""), year, className: current?.className || "" };
  }
  const [draft, setDraft] = useState(() => forTeacher(teacher?.id, activeYear?.name || yearOptions[0] || ""));
  const currentAssignments = state.assignments.filter(row => row.year === draft.year).map(row => ({ ...row, nama: state.teachers.find(item => item.id === row.teacherId)?.nama || "" }));
  return {
    draft, currentAssignments, yearOptions, classOptions,
    changeTeacher: teacherId => setDraft(forTeacher(teacherId, draft.year)),
    changeYear: year => setDraft(forTeacher(draft.teacherId, year)),
    changeClass: className => setDraft(old => ({ ...old, className })),
    save: event => { event.preventDefault(); state.applyAssignment(draft); },
  };
}
