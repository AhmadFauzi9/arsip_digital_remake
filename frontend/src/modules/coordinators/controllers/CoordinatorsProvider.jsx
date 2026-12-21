"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useMasterData } from "@/modules/master";
import { useTeachers } from "@/modules/teachers/context";
import { createCoordinatorAssignmentExamples, createCoordinatorRoles, normalizeCoordinatorRole, planCoordinatorChanges, validateCoordinatorRole } from "../models/coordinators";

const CoordinatorsContext = createContext(null);
export function CoordinatorsProvider({ children }) {
  const [roles, setRoles] = useState(createCoordinatorRoles);
  const [assignments, setAssignments] = useState(() => createCoordinatorAssignmentExamples(roles));
  const roleSequence = useRef(0);
  const { teachers } = useTeachers();
  const { years, activeYear, registerYearReferences } = useMasterData();
  useEffect(() => registerYearReferences("coordinators", assignments.map(row => row.year)), [registerYearReferences, assignments]);
  useEffect(() => {
    const available = new Set(teachers.map(teacher => teacher.id));
    setAssignments(old => { const next = old.filter(row => available.has(row.teacherId)); return next.length === old.length ? old : next; });
  }, [teachers]);
  function addRole(name) {
    const issue = validateCoordinatorRole(name, roles);
    if (issue) return issue;
    const role = { id: "coordinator-custom-" + (++roleSequence.current), jabatan: normalizeCoordinatorRole(name), sourceRows: [] };
    setRoles(old => [...old, role]); return "";
  }
  function saveAssignments(year, changes) {
    const plan = planCoordinatorChanges(year, changes, roles, assignments, teachers, years);
    if (plan.issue) return plan.issue;
    setRoles(plan.roles); setAssignments(plan.next); return "";
  }
  function removeAssignments(year, roleIds) {
    if (!roleIds.length || !assignments.some(row => row.year === year && roleIds.includes(row.roleId))) return "Jabatan terpilih belum memiliki penugasan pada tahun ini.";
    return saveAssignments(year, roleIds.map(roleId => ({ roleId, teacherIds: [] })));
  }
  function importAssignments(year, records) {
    const plan = prepareAppendAssignments(records.map(row => ({ ...row, year })), teachers);
    if (plan.issue) return plan.issue;
    setAssignments(plan.next); return "";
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
  return <CoordinatorsContext.Provider value={{ roles, assignments, teachers, years, activeYear, addRole, saveAssignments, removeAssignments, importAssignments,
    prepareInitialAssignments: (records, created) => prepareAppendAssignments(records, [...teachers, ...created]), commitInitialAssignments: next => setAssignments(next),
  }}>{children}</CoordinatorsContext.Provider>;
}
export function useCoordinators() {
  const value = useContext(CoordinatorsContext);
  if (!value) throw new Error("useCoordinators harus berada di dalam CoordinatorsProvider.");
  return value;
}
