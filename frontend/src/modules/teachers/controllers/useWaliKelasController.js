"use client";

import { useEffect, useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useMasterData } from "@/modules/master";
import { useTeachers } from "./TeachersProvider";
import { buildWaliRows, filterWaliRows } from "../models/waliKelas";
import useTeacherAccountActions from "./useTeacherAccountActions";
import { teacherAssignmentUnavailableReason } from "@/utils/teacherEmployment";

export default function useWaliKelasController() {
  const master = useMasterData(), store = useTeachers(), notify = useFeedback();
  const accountActions = useTeacherAccountActions();
  const years = [...master.years].sort((a, b) => b.start - a.start);
  const [year, setYear] = useState(() => master.activeYear?.name || years[0]?.name || "");
  const [query, setQuery] = useState(""), [level, setLevel] = useState(""), [section, setSection] = useState("");
  const [sort, setSort] = useState(""), [selected, setSelected] = useState([]);
  const [bulkDraft, setBulkDraft] = useState([]);
  const [page, setPage] = useState(1), [pageSize, setPageSize] = useState(10);
  const [dialog, setDialog] = useState(null), [draft, setDraft] = useState({ className: "", teacherId: "" });
  const rows = buildWaliRows(master.classes, store.teachers, store.assignments, year);
  const filtered = filterWaliRows(rows, { query, level, section, sort });
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize)), currentPage = Math.min(page, pages);
  const start = (currentPage - 1) * pageSize, shown = filtered.slice(start, start + pageSize);
  const selectedRows = rows.filter(row => selected.includes(row.id));
  const allSelected = shown.length > 0 && shown.every(row => selected.includes(row.id));
  const partlySelected = !allSelected && shown.some(row => selected.includes(row.id));
  const draftTeacher = store.teachers.find(teacher => teacher.id === Number(draft.teacherId));
  const currentTeacherId = dialog?.row?.assignment?.teacherId;
  const teacherOptions = store.teachers.map(teacher => {
    const current = store.assignments.find(row => row.year === year && row.teacherId === teacher.id);
    return { ...teacher, occupied: current && current.className !== draft.className ? current.className : "",
      unavailable: teacherAssignmentUnavailableReason(teacher),
      disabled: Boolean((current && current.className !== draft.className) || (teacherAssignmentUnavailableReason(teacher) && teacher.id !== currentTeacherId)) };
  });
  useEffect(() => { notify("Mode pratinjau: penugasan wali kelas hanya sementara.", "info", "wali-preview"); }, [notify]);
  function openForm(row) {
    if (!row) { notify("Pilih kelas yang ingin diatur.", "validation"); return; }
    setDraft({ className: row.className, teacherId: String(row.assignment?.teacherId || "") });
    setDialog({ kind: "edit", row });
  }
  function save(event) {
    event.preventDefault();
    const className = dialog?.row?.className;
    if (!className) { notify("Pilih kelas yang ingin diatur.", "validation"); return; }
    const issue = store.saveAssignment({ ...draft, className, year }, { replaceClass: className, allowMove: false });
    if (issue) { notify(issue, "validation"); return; }
    setDialog(null); notify(`Wali kelas ${className} berhasil disimpan.`, "success");
  }
  function remove() {
    const issue = store.deleteAssignment(year, dialog.row.className);
    if (issue) { notify(issue, "validation"); return; }
    setDialog(null); notify("Penugasan wali kelas diakhiri; catatan tetap tersimpan di riwayat.", "success");
  }
  function openBulk(kind) {
    if (!selectedRows.length) {
      notify(kind === "bulk-remove" ? "Pilih minimal satu kelas untuk diakhiri penugasannya." : "Pilih minimal satu kelas yang ingin diedit.", "validation");
      return;
    }
    const targets = kind === "bulk-remove" ? selectedRows.filter(row => row.assignment) : selectedRows;
    if (!targets.length) {
      notify("Kelas terpilih belum memiliki penugasan wali kelas.", "validation");
      return;
    }
    setBulkDraft(targets.map(row => ({ className: row.className, teacherId: String(row.assignment?.teacherId || "") })));
    setDialog({ kind, targets });
  }
  function requireYear() {
    if (master.years.some(item => item.name === year)) return true;
    notify("Pilih tahun ajaran terlebih dahulu.", "validation"); return false;
  }
  function openRowAction(kind, row) {
    if (!requireYear()) return;
    if (kind === "edit") { openForm(row); return; }
    if (!row.assignment) { notify(`Kelas ${row.className} belum memiliki penugasan wali kelas.`, "validation"); return; }
    setDialog({ kind: "remove", row });
  }
  function openToolbarAction(kind) {
    if (!requireYear()) return;
    if (kind === "bulk-edit" || kind === "bulk-remove") { openBulk(kind); return; }
    if (kind === "import" && !rows.length) { notify("Tambahkan kelas melalui Master Kelas sebelum mengimpor penugasan.", "validation"); return; }
    if (kind === "export" && !(selectedRows.length || filtered.length)) { notify("Tidak ada kelas untuk diekspor. Ubah filter atau pilih kelas terlebih dahulu.", "validation"); return; }
    setDialog({ kind });
  }
  function saveBulk(event) {
    event?.preventDefault();
    const changes = dialog.kind === "bulk-remove" ? bulkDraft.map(row => ({ ...row, teacherId: null })) : bulkDraft;
    const issue = store.changeAssignments(year, changes);
    if (issue) { notify(issue, "validation"); return; }
    setSelected([]); setDialog(null);
    notify(dialog.kind === "bulk-remove" ? "Penugasan terpilih diakhiri; catatan tetap tersimpan di riwayat." : "Penugasan terpilih disimpan.", "success");
  }
  function toggleRow(id) { setSelected(old => old.includes(id) ? old.filter(value => value !== id) : [...old, id]); }
  function togglePage() { setSelected(old => allSelected ? old.filter(id => !shown.some(row => row.id === id)) : [...new Set([...old, ...shown.map(row => row.id)])]); }
  function update(setter, value) { setter(value); setPage(1); }
  return { ...store, ...accountActions, years, year, activeYear: master.activeYear, rows, filtered, shown, start, pages, currentPage, pageSize, query, level, section, sort, selectedRows, allSelected, partlySelected, toggleRow, togglePage, bulkDraft, openBulk, saveBulk,
    openToolbarAction, openRowAction, changeBulk: (className, teacherId) => setBulkDraft(old => old.map(row => row.className === className ? { ...row, teacherId } : row)),
    dialog, draft, draftTeacher, teacherOptions, openForm, save, remove,
    setPage, setPageSize: value => update(setPageSize, Number(value)), setYear: value => { update(setYear, value); setSelected([]); setDialog(null); },
    setQuery: value => update(setQuery, value), setClassFilter: next => { setLevel(next.grade); setSection(next.section); setPage(1); }, filterClasses: master.classes, setSort: value => update(setSort, value),
    resetFilters: () => { setQuery(""); setLevel(""); setSection(""); setSort(""); setPage(1); },
    change: (key, value) => setDraft(old => ({ ...old, [key]: value })),
    closeDialog: () => setDialog(null), openDialog: (kind, row) => setDialog({ kind, row }),
    isSelected: id => selected.includes(id), clearSelection: () => setSelected([]),
    openAccountDialog: (kind, row) => setDialog({ kind, row, teacher: row.teacher }),
    confirmAccount: draft => { if (accountActions.confirmAccountAction(dialog.kind, dialog.teacher, draft)) setDialog(null); },
  };
}
