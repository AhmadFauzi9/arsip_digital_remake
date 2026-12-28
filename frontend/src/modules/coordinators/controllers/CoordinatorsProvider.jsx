"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useMasterData } from "@/modules/master";
import { useTeachers } from "@/modules/teachers/context";
import { createCoordinatorAssignmentExamples, createCoordinatorRoles, normalizeCoordinatorRole, planCoordinatorChanges, validateCoordinatorRole } from "../models/coordinators";
import { transitionAssignmentTimeline } from "@/utils/assignmentTimeline";
import { usePreviewSession } from "@/modules/auth/context";

const CoordinatorsContext = createContext(null);
export function CoordinatorsProvider({ children }) {
  const [roles, setRoles] = useState(createCoordinatorRoles);
  const [assignmentState, setAssignmentState] = useState(() => transitionAssignmentTimeline([], createCoordinatorAssignmentExamples(roles), "coordinator", Object.fromEntries(roles.map(row => [row.id, row.jabatan])), { initial: true }));
  const { assignments, history: assignmentHistory } = assignmentState;
  const roleSequence = useRef(0);
  const { teachers } = useTeachers();
  const { years, activeYear, registerYearReferences, registerTeacherAssignmentReferences } = useMasterData();
  const { user } = usePreviewSession();
  useEffect(() => registerYearReferences("coordinators", assignmentHistory.map(row => row.year)), [registerYearReferences, assignmentHistory]);
  useEffect(() => registerTeacherAssignmentReferences("coordinators", assignmentHistory.map(row => row.teacherId)), [registerTeacherAssignmentReferences, assignmentHistory]);
  function updateAssignments(next, nextRoles = roles) {
    const labels = Object.fromEntries(nextRoles.map(row => [row.id, row.jabatan]));
    const event = { at: new Date().toISOString(), by: user?.username || "Pengguna pratinjau", reason: "Perubahan penugasan atau nama Master Jabatan" };
    setAssignmentState(current => transitionAssignmentTimeline(current.history, next, "coordinator", labels, event));
  }
  function addRole(name) {
    const issue = validateCoordinatorRole(name, roles);
    if (issue) return issue;
    const role = { id: "coordinator-custom-" + (++roleSequence.current), jabatan: normalizeCoordinatorRole(name), sourceRows: [] };
    setRoles(old => [...old, role]); return "";
  }
  function saveAssignments(year, changes) {
    const plan = planCoordinatorChanges(year, changes, roles, assignments, teachers, years);
    if (plan.issue) return plan.issue;
    setRoles(plan.roles); updateAssignments(plan.next, plan.roles); return "";
  }
  function removeAssignments(year, roleIds) {
    if (!roleIds.length || !assignments.some(row => row.year === year && roleIds.includes(row.roleId))) return "Jabatan terpilih belum memiliki penugasan pada tahun ini.";
    return saveAssignments(year, roleIds.map(roleId => ({ roleId, teacherIds: [] })));
  }
  function importAssignments(year, records) {
    const plan = prepareAppendAssignments(records.map(row => ({ ...row, year })), teachers);
    if (plan.issue) return plan.issue;
    updateAssignments(plan.next); return "";
  }
  function prepareAppendAssignments(records, candidates) {
    let next = assignments;
    for (const year of new Set(records.map(row => row.year))) {
      const grouped = new Map();
      for (const row of records.filter(item => item.year === year)) {
        if (!grouped.has(row.roleId)) grouped.set(row.roleId, next.filter(item => item.year === year && item.roleId === row.roleId).map(item => item.teacherId));
        const ids = grouped.get(row.roleId);
        if (ids.includes(row.teacherId)) return { issue: "Guru yang sama sudah ditugaskan pada jabatan tersebut. Gunakan Edit." };
        ids.push(row.teacherId);
      }
      const plan = planCoordinatorChanges(year, [...grouped].map(([roleId, teacherIds]) => ({ roleId, teacherIds })), roles, next, candidates, years);
      if (plan.issue) return plan;
      next = plan.next;
    }
    return { next };
  }
  return <CoordinatorsContext.Provider value={{ roles, assignments, assignmentHistory, teachers, years, activeYear, addRole, saveAssignments, removeAssignments, importAssignments,
    prepareInitialAssignments: (records, created) => prepareAppendAssignments(records, [...teachers, ...created]), commitInitialAssignments: next => updateAssignments(next),
  }}>{children}</CoordinatorsContext.Provider>;
}
export function useCoordinators() {
  const value = useContext(CoordinatorsContext);
  if (!value) throw new Error("useCoordinators harus berada di dalam CoordinatorsProvider.");
  return value;
}
