"use client";
import { useState } from "react";
import { usePreviewSession } from "@/modules/auth/context";
import { isAdminRole } from "@/utils/previewRoles";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useSubjects } from "./SubjectsProvider";
import { emptySubject, visibleSubjects } from "../models/subjects";
export default function useSubjectsController() {
  const store = useSubjects(), { user } = usePreviewSession(), notify = useFeedback(), allowed = isAdminRole(user?.role);
  const [dialog, setDialog] = useState(null), [draft, setDraft] = useState(emptySubject);
  const rows = visibleSubjects(store.subjects);
  function open(kind, row) {
    if (!allowed) return notify("Mata Pelajaran khusus Admin/Superuser.", "validation");
    setDraft(row ? { ...row } : emptySubject()); setDialog({ kind, row, expected: row ? JSON.stringify(row) : "" });
  }
  function save(event) {
    event?.preventDefault(); if (!dialog) return;
    const issue = dialog.kind === "delete" ? store.remove(dialog.row.id, dialog.expected) : store.save(draft, dialog.row?.id, dialog.expected);
    if (issue) return notify(issue, "validation");
    setDialog(null); notify(dialog.kind === "delete" ? "Mata pelajaran dihapus dari daftar. Referensi lama tetap tersimpan." : "Mata pelajaran disimpan.", "success");
  }
  function action(issue, message) { if (issue) return notify(issue, "validation"); notify(message, "success"); }
  return { allowed, rows, activeCount: rows.filter(row => row.active).length, dialog, draft, open, save, close: () => setDialog(null),
    hasChildren: rows.some(row => row.parentId === dialog?.row?.id),
    parentOptions: rows.filter(row => row.id !== dialog?.row?.id && !row.parentId),
    toggle: (row, active) => action(store.toggle(row.id, active), "Status mata pelajaran diperbarui."),
    move: (row, direction) => action(store.move(row.id, direction), "Urutan mata pelajaran diperbarui."),
    change: (key, value) => setDraft(old => ({ ...old, [key]: value })),
  };
}
