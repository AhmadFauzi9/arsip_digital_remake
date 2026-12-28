"use client";
import { useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { graduationCandidates, graduationClasses, planGraduation } from "../models/studentAlumni";

export default function useStudentGraduation(state) {
  const notify = useFeedback();
  const [draft, setDraft] = useState(null), [confirming, setConfirming] = useState(false);
  const classes = graduationClasses(state.master);
  const candidates = draft ? graduationCandidates(state.students, draft.classId) : [];
  const ready = candidates.filter(row => row.status === "Aktif" && !row.graduation);
  function chooseClass(classId) {
    const ids = graduationCandidates(state.students, classId).filter(row => row.status === "Aktif" && !row.graduation).map(row => row.id);
    setDraft(old => ({ ...old, classId, ids }));
  }
  function open() {
    if (!state.allowed) { notify("Penetapan alumni khusus Admin/Superuser.", "validation"); return; }
    const classId = classes.some(row => row.id === state.classFilter) ? state.classFilter : "";
    setDraft({ classId, year: state.master.activeYear?.name || "", ids: graduationCandidates(state.students, classId).filter(row => row.status === "Aktif" && !row.graduation).map(row => row.id) });
    setConfirming(false);
  }
  function review() {
    const result = planGraduation(state.students, { ...state.master, fieldRules: state.fieldRules }, draft, "Pratinjau");
    if (result.issue) { notify(result.issue, "validation"); return; }
    setConfirming(true);
  }
  function save() {
    const issue = state.graduate(draft);
    if (issue) { setConfirming(false); notify(issue, "validation"); return; }
    setDraft(null); setConfirming(false);
    notify(`${draft.ids.length} siswa ditetapkan sebagai Alumni ${draft.year}.`, "success");
  }
  return { draft, confirming, classes, candidates, ready, open, chooseClass, review, save,
    close: () => { setDraft(null); setConfirming(false); }, back: () => setConfirming(false),
    select: (id, checked) => setDraft(old => ({ ...old, ids: checked ? [...new Set([...old.ids, id])] : old.ids.filter(value => value !== id) })),
    selectAll: checked => setDraft(old => ({ ...old, ids: checked ? ready.map(row => row.id) : [] })),
  };
}
