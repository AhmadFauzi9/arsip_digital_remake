"use client";
import { useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { filterTeachers } from "@/modules/teachers";
import { useCoordinators } from "./CoordinatorsProvider";
import { buildCoordinatorRows, filterCoordinators } from "../models/coordinators";
import { teacherAssignmentUnavailableReason } from "@/utils/teacherEmployment";

export default function useCoordinatorsController() {
  const store = useCoordinators(), notify = useFeedback();
  const [year, setYear] = useState(() => store.activeYear?.name || store.years[0]?.name || "");
  const [query, setQuery] = useState(""), [status, setStatus] = useState(""), [sort, setSort] = useState("");
  const [pageSize, setPageSize] = useState(10), [page, setPage] = useState(1), [selected, setSelected] = useState([]);
  const [dialog, setDialog] = useState(null), [draft, setDraft] = useState({ roleId: "", teacherIds: [] }), [teacherQuery, setTeacherQuery] = useState("");
  const [roleName, setRoleName] = useState("");
  const [bulkDrafts, setBulkDrafts] = useState([]);
  const rows = buildCoordinatorRows(store.roles, store.assignments, store.teachers, year);
  const filtered = filterCoordinators(rows, { query, status, sort });
  const perPage = pageSize === "all" ? Math.max(1, filtered.length) : pageSize;
  const pages = Math.max(1, Math.ceil(filtered.length / perPage)), currentPage = Math.min(page, pages);
  const start = (currentPage - 1) * perPage, shown = filtered.slice(start, start + perPage);
  const selectedRows = rows.filter(row => selected.includes(row.id));
  const checkedPage = shown.length > 0 && shown.every(row => selected.includes(row.id));
  const years = [...store.years].sort((a, b) => b.start - a.start), draftRole = rows.find(row => row.id === draft.roleId);
  const teacherOptions = filterTeachers(store.teachers, teacherQuery, "name").map(teacher => ({ ...teacher,
    unavailable: teacherAssignmentUnavailableReason(teacher),
    disabled: Boolean(teacherAssignmentUnavailableReason(teacher) && !draftRole?.teacherIds.includes(teacher.id)) }));
  function requireYear() {
    if (years.some(item => item.name === year)) return true;
    notify("Pilih tahun ajaran yang tersedia terlebih dahulu.", "validation"); return false;
  }
  function openForm(row) {
    if (!requireYear()) return;
    if (!store.teachers.length) { notify("Tambahkan guru melalui Data Guru terlebih dahulu.", "validation"); return; }
    const target = row || rows.find(item => !item.assigned) || rows[0];
    if (!target) { notify("Belum ada jabatan yang tersedia.", "validation"); return; }
    setDraft({ roleId: target.id, jabatan: target.jabatan, teacherIds: [...target.teacherIds] }); setTeacherQuery(""); setDialog({ kind: "assign", row });
  }
  function saveBulk(event) {
    event.preventDefault();
    const issue = store.saveAssignments(year, bulkDrafts);
    if (issue) { notify(issue, "validation"); return; }
    setSelected([]); setDialog(null);
    notify(`${bulkDrafts.length} penugasan jabatan berhasil diperbarui.`, "success");
  }
  function openRemove(targets) {
    if (!requireYear()) return;
    const assigned = targets.filter(row => row.assigned);
    if (!assigned.length) { notify("Pilih jabatan yang sudah memiliki guru pada tahun ini.", "validation"); return; }
    setDialog({ kind: "remove", targets: assigned });
  }
  function toolbar(action) {
    if (action === "add") { setRoleName(""); setDialog({ kind: "create-role" }); return; }
    if (!requireYear()) return;
    if (action === "edit") {
      if (!selectedRows.length) { notify("Pilih minimal satu jabatan yang ingin diatur.", "validation"); return; }
      if (selectedRows.length === 1) { openForm(selectedRows[0]); return; }
      if (!store.teachers.length) { notify("Tambahkan guru melalui Data Guru terlebih dahulu.", "validation"); return; }
      setBulkDrafts(selectedRows.map(row => ({ roleId: row.id, teacherIds: [...row.teacherIds] })));
      setDialog({ kind: "bulk-edit" }); return;
    }
    if (action === "delete") { openRemove(selectedRows); return; }
    if (action === "export" && !(selectedRows.length || filtered.length)) { notify("Tidak ada jabatan untuk diekspor. Ubah filter terlebih dahulu.", "validation"); return; }
    setDialog({ kind: action });
  }
  function resetFilters() { setQuery(""); setStatus(""); setSort(""); setSelected([]); setPage(1); }
  function addRole(event) {
    event.preventDefault();
    const issue = store.addRole(roleName);
    if (issue) { notify(issue, "validation"); return; }
    resetFilters();
    setPage(pageSize === "all" ? 1 : Math.ceil((store.roles.length + 1) / pageSize));
    setDialog(null); notify("Jabatan berhasil ditambahkan.", "success");
  }
  function save(event) {
    event.preventDefault();
    const issue = store.saveAssignments(year, [draft]);
    if (issue) { notify(issue, "validation"); return; }
    setSelected([]); setDialog(null); notify("Penugasan jabatan berhasil disimpan.", "success");
  }
  function remove() {
    const issue = store.removeAssignments(year, dialog.targets.map(row => row.id));
    if (issue) { notify(issue, "validation"); return; }
    setSelected([]); setDialog(null); notify("Penugasan diakhiri dan tetap tercatat di riwayat. Jabatan tetap tersedia.", "success");
  }
  function update(setter, value) { setter(value); setSelected([]); setPage(1); }
  return { ...store, rows, years, year, query, status, sort, pageSize, pages, currentPage, start, shown, filtered, selected, selectedRows, checkedPage, dialog, draft, draftRole, teacherQuery, teacherOptions, toolbar, openForm, openRemove, save, remove, resetFilters,
    roleName, setRoleName, addRole,
    bulkDrafts, saveBulk,
    changeBulkTeachers: (roleId, teacherIds) => setBulkDrafts(old => old.map(row => row.roleId === roleId ? { ...row, teacherIds } : row)),
    setQuery: value => update(setQuery, value), setStatus: value => update(setStatus, value), setSort: value => update(setSort, value), setTeacherQuery,
    setYear: value => update(setYear, value), setPageSize: value => update(setPageSize, value === "all" ? value : Number(value)), setPage,
    toggle: id => setSelected(old => old.includes(id) ? old.filter(value => value !== id) : [...old, id]),
    togglePage: () => setSelected(old => checkedPage ? old.filter(id => !shown.some(row => row.id === id)) : [...new Set([...old, ...shown.map(row => row.id)])]),
    changeRoleName: jabatan => setDraft(old => ({ ...old, jabatan })),
    toggleTeacher: id => setDraft(old => ({ ...old, teacherIds: old.teacherIds.includes(id) ? old.teacherIds.filter(value => value !== id) : [...old.teacherIds, id] })),
    openMembers: row => setDialog({ kind: "members", roleId: row.id }),
    closeDialog: () => setDialog(null), imported: () => { resetFilters(); setDialog(null); },
  };
}
