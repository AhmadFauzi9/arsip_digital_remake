"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { STAFF_ASSIGNMENT_EXAMPLES } from "@/data/assignment-examples";
import { upsertAssignmentRows, removeClassAssignmentRows, applyAssignmentChanges } from "@/utils/assignments";
import { compareClasses, deletionIssue, INITIAL_CLASSES, INITIAL_YEARS, normalizeMaster, validateMaster } from "../models/master";

const MasterDataContext = createContext(null);

export function MasterDataProvider({ children }) {
  const [classes, setClasses] = useState(() => INITIAL_CLASSES.map(row => ({ ...row })));
  const [years, setYears] = useState(() => INITIAL_YEARS.map(row => ({ ...row })));
  const [activeYearId, setActiveYearId] = useState("year-2026");
  const [assignments, setAssignments] = useState(() => STAFF_ASSIGNMENT_EXAMPLES.filter(row => row.className).map(({ teacherId, year, className }) => ({ teacherId, year, className })));
  const [yearReferences, setYearReferences] = useState({});
  const sequence = useRef(0);
  const activeYear = years.find(row => row.id === activeYearId);
  const hasYearReference = name => Object.values(yearReferences).some(names => names.includes(name));
  const registerYearReferences = useCallback((owner, names) => {
    setYearReferences(old => ({ ...old, [owner]: [...new Set(names)] }));
    return () => setYearReferences(old => { const next = { ...old }; delete next[owner]; return next; });
  }, []);

  function saveMaster(kind, draft, id) {
    const rows = kind === "tahun" ? years : classes;
    const previous = rows.find(row => row.id === id);
    if (id && !previous) return "Data tidak lagi tersedia. Tutup form dan coba kembali.";
    const issue = validateMaster(kind, draft, rows, previous, assignments);
    if (issue) return issue;
    const data = normalizeMaster(kind, draft);
    if (kind === "tahun" && previous && data.name !== previous.name && hasYearReference(previous.name)) return "Tahun ajaran ini sedang dipakai penugasan atau biodata siswa. Hapus atau pindahkan data terkait terlebih dahulu.";
    const newId = id || `master-${++sequence.current}`;
    (kind === "tahun" ? setYears : setClasses)(old => id ? old.map(row => row.id === id ? { ...data, id } : row) : [...old, { ...data, id: newId }]);
    return "";
  }
  function deleteMaster(kind, id) {
    const row = (kind === "tahun" ? years : classes).find(item => item.id === id);
    if (!row) return "Data tidak lagi tersedia.";
    const issue = deletionIssue(kind, row, activeYearId, assignments);
    if (issue) return issue;
    if (kind === "tahun" && hasYearReference(row.name)) return "Tahun ajaran ini sedang dipakai penugasan atau biodata siswa. Hapus atau pindahkan data terkait terlebih dahulu.";
    (kind === "tahun" ? setYears : setClasses)(old => old.filter(item => item.id !== id));
    return "";
  }
  function activateYear(id) {
    if (!years.some(row => row.id === id)) return "Tahun ajaran tidak tersedia.";
    setActiveYearId(id);
    return "";
  }
  function upsertAssignment(draft) {
    setAssignments(rows => upsertAssignmentRows(rows, draft));
  }
  const removeClassAssignment = (year, className) => setAssignments(rows => removeClassAssignmentRows(rows, year, className));
  return <MasterDataContext.Provider value={{ classes: [...classes].sort(compareClasses), years, activeYear, activeYearId, assignments, saveMaster, deleteMaster, activateYear, upsertAssignment, removeClassAssignment,
    registerYearReferences,
    changeAssignments: (year, changes) => setAssignments(rows => applyAssignmentChanges(rows, year, changes)),
    removeTeacherAssignments: id => setAssignments(rows => rows.filter(row => row.teacherId !== id)),
  }}>{children}</MasterDataContext.Provider>;
}

export function useMasterData() {
  const value = useContext(MasterDataContext);
  if (!value) throw new Error("useMasterData harus berada di dalam MasterDataProvider.");
  return value;
}
