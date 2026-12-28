"use client";

import { useEffect, useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useMasterData } from "./MasterDataProvider";
import { compareClasses, emptyMaster, MASTER_PAGES } from "../models/master";

export default function useMasterController(kind) {
  const store = useMasterData(), config = MASTER_PAGES[kind], notify = useFeedback();
  const [dialog, setDialog] = useState(null), [draft, setDraft] = useState(() => emptyMaster(kind));
  const [periodDialog, setPeriodDialog] = useState(null), [periodDraft, setPeriodDraft] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [createDraft, setCreateDraft] = useState(() => kind === "kelas" ? { name: "VII A", level: "VII", section: "A" } : emptyMaster(kind));
  const rows = kind === "tahun" ? store.years : store.classes;
  const sortedRows = [...rows].sort((a, b) => kind === "tahun" ? b.start - a.start : compareClasses(a, b));
  useEffect(() => { notify("Mode pratinjau: perubahan master hanya sementara.", "info", "master-preview"); }, [notify]);
  function openPeriod(kind = "period", row) {
    if (!store.canManagePeriod) return notify("Periode Akademik hanya dapat diatur Admin/Superuser.", "validation");
    setPeriodDraft({ yearId: row?.id || store.activeYearId, semester: store.activeSemester });
    setPeriodDialog({ kind, revision: store.academicPeriod.revision, opened: !store.gradeEntryOpen });
  }
  function savePeriod() {
    const issue = periodDialog.kind === "period" ? store.saveAcademicPeriod(periodDraft, periodDialog.revision) : store.setGradeEntryOpen(periodDialog.opened, periodDialog.revision);
    if (issue) return notify(issue, "validation");
    setPeriodDialog(null); notify(periodDialog.kind === "period" ? "Periode aktif diperbarui." : "Status pengisian nilai diperbarui.", "success");
  }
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
    const issue = store.deleteMaster(kind, dialog.row.id);
    complete(issue, `${config.singular} berhasil dihapus.`);
  }
  function changeCreate(key, value) {
    setCreateDraft(old => {
      const next = { ...old, [key]: value };
      if (kind === "kelas") next.name = `${next.level} ${next.section}`;
      return next;
    });
  }
  return { kind, config, ...store, sortedRows, dialog, draft, createDraft, editingId, periodDialog, periodDraft, openPeriod, savePeriod, closePeriodDialog: () => setPeriodDialog(null), changePeriodDraft: (key, value) => setPeriodDraft(old => ({ ...old, [key]: value })), add, save, confirm, openForm, changeCreate,
    cancelEdit: () => { setEditingId(null); setDraft(emptyMaster(kind)); },
    closeDialog: () => setDialog(null), openDialog: (action, row) => action === "activate" ? openPeriod("period", row) : setDialog({ kind: action, row }),
    change: (key, value) => setDraft(old => ({ ...old, [key]: value })),
  };
}
