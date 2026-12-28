"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { STAFF_ASSIGNMENT_EXAMPLES } from "@/data/assignment-examples";
import { upsertAssignmentRows, removeClassAssignmentRows, applyAssignmentChanges } from "@/utils/assignments";
import { compareClasses, deletionIssue, INITIAL_CLASSES, INITIAL_YEARS, normalizeMaster, validateMaster } from "../models/master";
import { transitionAssignmentTimeline } from "@/utils/assignmentTimeline";
import { usePreviewSession } from "@/modules/auth/context";

import { isAdminRole } from "@/utils/previewRoles";
import { initialAcademicPeriod, academicPeriodIssue, changeAcademicPeriod, changeGradeEntry, isGradeEntryOpen, canEnterGrades } from "@/utils/academicPeriod";

const MasterDataContext = createContext(null);

export function MasterDataProvider({ children }) {
  const [classes, setClasses] = useState(() => INITIAL_CLASSES.map(row => ({ ...row })));
  const [years, setYears] = useState(() => INITIAL_YEARS.map(row => ({ ...row })));
  const [academicPeriod, setAcademicPeriod] = useState(initialAcademicPeriod);
  const periodRef = useRef(academicPeriod);
  const activeYearId = academicPeriod.yearId, activeSemester = academicPeriod.semester;
  const [assignmentState, setAssignmentState] = useState(() => transitionAssignmentTimeline([], STAFF_ASSIGNMENT_EXAMPLES.filter(row => row.className).map(({ teacherId, year, className }) => ({ teacherId, year, className })), "wali", {}, { initial: true }));
  const { assignments, history: assignmentHistory } = assignmentState;
  const { user } = usePreviewSession();
  const [teacherAssignmentReferences, setTeacherAssignmentReferences] = useState({});
  const registerTeacherAssignmentReferences = useCallback((owner, ids) => {
    setTeacherAssignmentReferences(old => ({ ...old, [owner]: [...new Set(ids)] }));
    return () => setTeacherAssignmentReferences(old => { const next = { ...old }; delete next[owner]; return next; });
  }, []);
  function updateAssignments(update) {
    const event = { at: new Date().toISOString(), by: user?.username || "Pengguna pratinjau", reason: "Perubahan penugasan Wali Kelas" };
    setAssignmentState(current => transitionAssignmentTimeline(current.history, update(current.assignments), "wali", {}, event));
  }
  const [yearReferences, setYearReferences] = useState({});
  const [classReferences, setClassReferences] = useState({});
  const registerClassReferences = useCallback((owner, ids) => {
    setClassReferences(old => ({ ...old, [owner]: [...new Set(ids)] }));
    return () => setClassReferences(old => { const next = { ...old }; delete next[owner]; return next; });
  }, []);
  const sequence = useRef(0);
  const activeYear = years.find(row => row.id === activeYearId);
  const hasYearReference = name => Object.values(yearReferences).some(names => names.includes(name));
  const registerYearReferences = useCallback((owner, names) => {
    setYearReferences(old => ({ ...old, [owner]: [...new Set(names)] }));
    return () => setYearReferences(old => { const next = { ...old }; delete next[owner]; return next; });
  }, []);

  const canManagePeriod = isAdminRole(user?.role);
  function saveMaster(kind, draft, id) {
    if (kind === "tahun" && !canManagePeriod) return "Periode Akademik hanya dapat diatur Admin/Superuser.";
    const rows = kind === "tahun" ? years : classes;
    const previous = rows.find(row => row.id === id);
    if (id && !previous) return "Data tidak lagi tersedia. Tutup form dan coba kembali.";
    const issue = validateMaster(kind, draft, rows, previous, assignments);
    if (issue) return issue;
    const data = normalizeMaster(kind, draft);
    if (kind === "tahun" && previous && data.name !== previous.name && (hasYearReference(previous.name) || assignmentHistory.some(row => row.year === previous.name))) return "Tahun ajaran ini masih dirujuk biodata, penugasan, antrean atau arsip dan tidak dapat diganti.";
    const newId = id || `master-${++sequence.current}`;
    (kind === "tahun" ? setYears : setClasses)(old => id ? old.map(row => row.id === id ? { ...data, id } : row) : [...old, { ...data, id: newId }]);
    return "";
  }
  function deleteMaster(kind, id) {
    if (kind === "tahun" && !canManagePeriod) return "Periode Akademik hanya dapat diatur Admin/Superuser.";
    const row = (kind === "tahun" ? years : classes).find(item => item.id === id);
    if (!row) return "Data tidak lagi tersedia.";
    const issue = deletionIssue(kind, row, activeYearId, assignments);
    if (issue) return issue;
    if (kind === "tahun" && (hasYearReference(row.name) || assignmentHistory.some(item => item.year === row.name))) return "Tahun ajaran ini masih dirujuk biodata atau riwayat penugasan dan tidak dapat dihapus.";
    if (kind !== "tahun" && Object.values(classReferences).some(ids => ids.includes(id))) return "Kelas ini masih digunakan penugasan, nilai atau riwayatnya dan tidak dapat dihapus.";
    (kind === "tahun" ? setYears : setClasses)(old => old.filter(item => item.id !== id));
    return "";
  }
  function saveAcademicPeriod(draft, expectedRevision) {
    if (!canManagePeriod) return "Periode Akademik hanya dapat diatur Admin/Superuser.";
    const issue = academicPeriodIssue(periodRef.current, years, draft, expectedRevision);
    if (issue) return issue;
    const next = changeAcademicPeriod(periodRef.current, draft);
    periodRef.current = next; setAcademicPeriod(next);
    return "";
  }
  function setGradeEntryOpen(opened, expectedRevision) {
    if (!canManagePeriod) return "Periode Akademik hanya dapat diatur Admin/Superuser.";
    const current = periodRef.current;
    const issue = academicPeriodIssue(current, years, current, expectedRevision);
    if (issue) return issue;
    if (typeof opened !== "boolean") return "Pilih status pengisian nilai yang valid.";
    const next = changeGradeEntry(current, opened);
    periodRef.current = next; setAcademicPeriod(next);
    return "";
  }
  function upsertAssignment(draft) {
    updateAssignments(rows => upsertAssignmentRows(rows, draft));
  }
  const removeClassAssignment = (year, className) => updateAssignments(rows => removeClassAssignmentRows(rows, year, className));
  return <MasterDataContext.Provider value={{ classes: [...classes].sort(compareClasses), years, activeYear, activeYearId, activeSemester, academicPeriod, canManagePeriod, saveAcademicPeriod, setGradeEntryOpen,
    gradeEntryOpen: isGradeEntryOpen(academicPeriod, activeYearId, activeSemester),
    canEnterGrades: (yearId, semester) => canEnterGrades(academicPeriod, yearId, semester),
    assignments, saveMaster, deleteMaster, upsertAssignment, removeClassAssignment,
    registerClassReferences, registerYearReferences, assignmentHistory, teacherAssignmentReferences, registerTeacherAssignmentReferences,
    changeAssignments: (year, changes) => updateAssignments(rows => applyAssignmentChanges(rows, year, changes)),
    removeTeacherAssignments: id => updateAssignments(rows => rows.filter(row => row.teacherId !== id)),
  }}>{children}</MasterDataContext.Provider>;
}

export function useMasterData() {
  const value = useContext(MasterDataContext);
  if (!value) throw new Error("useMasterData harus berada di dalam MasterDataProvider.");
  return value;
}
