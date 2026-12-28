"use client";
import { createContext, useContext, useRef, useState } from "react";
import { usePreviewSession } from "@/modules/auth/context";
import { isAdminRole } from "@/utils/previewRoles";
import { createSubjectExamples, normalizeSubject, validateSubject, setSubjectActive, reorderSubjects, removeSubject } from "../models/subjects";
const Context = createContext(null);
export function SubjectsProvider({ children }) {
  const [subjects, setSubjects] = useState(createSubjectExamples), sequence = useRef(0);
  const { user } = usePreviewSession();
  function mutationIssue(id, expected) {
    if (!isAdminRole(user?.role)) return "Mata Pelajaran khusus Admin/Superuser.";
    if (id && !subjects.some(row => row.id === id && !row.removed)) return "Mata pelajaran tidak lagi tersedia.";
    if (id && expected !== undefined && expected !== JSON.stringify(subjects.find(row => row.id === id))) return "Data mapel berubah. Tutup dan buka ulang modal.";
    return "";
  }
  function save(draft, id, expected) {
    const issue = mutationIssue(id, expected) || validateSubject(draft, subjects, id);
    if (issue) return issue;
    const row = { ...normalizeSubject(draft), id: id || "subject-new-" + (++sequence.current), removed: false };
    setSubjects(old => {
      const next = id ? old.map(item => item.id === id ? row : item) : [...old, row];
      return row.active ? setSubjectActive(next, row.id, true) : next;
    }); return "";
  }
  function remove(id, expected) {
    const issue = mutationIssue(id, expected); if (issue) return issue;
    setSubjects(old => removeSubject(old, id)); return "";
  }
  function toggle(id, active) {
    const issue = mutationIssue(id); if (issue) return issue;
    setSubjects(old => setSubjectActive(old, id, active)); return "";
  }
  function move(id, direction) {
    if (!isAdminRole(user?.role)) return "Mata Pelajaran khusus Admin/Superuser.";
    if (!subjects.some(row => row.id === id && !row.removed)) return "Mata pelajaran tidak lagi tersedia.";
    setSubjects(old => reorderSubjects(old, id, direction)); return "";
  }
  return <Context.Provider value={{ subjects, save, remove, toggle, move }}>{children}</Context.Provider>;
}
export function useSubjects() {
  const value = useContext(Context); if (!value) throw Error("useSubjects memerlukan SubjectsProvider."); return value;
}
