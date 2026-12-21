"use client";

import { useEffect, useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useMasterData } from "./MasterDataProvider";
import { compareClasses, emptyMaster, MASTER_PAGES } from "../models/master";

export default function useMasterController(kind) {
  const store = useMasterData(), config = MASTER_PAGES[kind], notify = useFeedback();
  const [dialog, setDialog] = useState(null), [draft, setDraft] = useState(() => emptyMaster(kind));
  const [editingId, setEditingId] = useState(null);
  const [createDraft, setCreateDraft] = useState(() => kind === "kelas" ? { name: "VII A", level: "VII", section: "A" } : emptyMaster(kind));
  const rows = kind === "tahun" ? store.years : store.classes;
  const sortedRows = [...rows].sort((a, b) => kind === "tahun" ? b.start - a.start : compareClasses(a, b));
  useEffect(() => { notify("Mode pratinjau: perubahan master hanya sementara.", "info", "master-preview"); }, [notify]);
  function openForm(row) {
    setDraft({ ...row, start: row.start === undefined ? "" : String(row.start) });
    if (kind === "tahun") setEditingId(row.id);
    else setDialog({ kind: "edit", row });
  }
  function complete(issue, message) {
    if (issue) { notify(issue, "validation"); return false; }
    setDialog(null); notify(message, "success"); return true;
  }
  function add(event) {
    event.preventDefault();
    if (complete(store.saveMaster(kind, createDraft), `${config.singular} berhasil ditambahkan.`)) {
      if (kind === "tahun") setCreateDraft(emptyMaster(kind));
    }
  }
  function save(event) {
    event.preventDefault();
    const issue = store.saveMaster(kind, draft, kind === "tahun" ? editingId : dialog.row.id);
    if (complete(issue, `${config.singular} berhasil diperbarui.`)) setEditingId(null);
  }
  function confirm() {
    const issue = dialog.kind === "activate" ? store.activateYear(dialog.row.id) : store.deleteMaster(kind, dialog.row.id);
    complete(issue, dialog.kind === "activate" ? `Tahun ajaran ${dialog.row.name} diaktifkan.` : `${config.singular} berhasil dihapus.`);
  }
  function changeCreate(key, value) {
    setCreateDraft(old => {
      const next = { ...old, [key]: value };
      if (kind === "kelas") next.name = `${next.level} ${next.section}`;
      return next;
    });
  }
  return { kind, config, ...store, sortedRows, dialog, draft, createDraft, editingId, add, save, confirm, openForm, changeCreate,
    cancelEdit: () => { setEditingId(null); setDraft(emptyMaster(kind)); },
    closeDialog: () => setDialog(null), openDialog: (action, row) => setDialog({ kind: action, row }),
    change: (key, value) => setDraft(old => ({ ...old, [key]: value })),
  };
}
