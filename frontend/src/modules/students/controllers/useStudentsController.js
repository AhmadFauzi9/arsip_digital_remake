"use client";
import { matchesClassId, matchingClassIds } from "@/utils/classFilters";
import { sortStudentRows } from "../models/studentAttendance";
import { useRef, useState } from "react";
import useRowSelection from "@/hooks/useRowSelection";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useMasterData } from "@/modules/master";
import { usePreviewSession } from "@/modules/auth/context";
import { isAdminRole } from "@/utils/previewRoles";
import { downloadWorkbook } from "@/utils/download";
import { useStudents } from "./StudentsProvider";
import { emptyStudent, STUDENT_PHOTOS, STUDENT_SECTIONS, validateStudentPhoto } from "../models/students";
import { readStudentWorkbook, writeStudentWorkbook } from "../models/studentWorkbook";

export default function useStudentsController() {
  const store = useStudents(), master = useMasterData(), notify = useFeedback(), { user } = usePreviewSession();
  const [query, setQuery] = useState(""), [classFilters, setClassFilters] = useState({ grade: "", section: "" }), [status, setStatus] = useState(""), [sort, setSort] = useState("absen");
  const [pageSize, setSize] = useState(10), [page, setPage] = useState(1);
  const { selected, setSelected, select, selectPage } = useRowSelection(store.students);
  const [dialog, setDialog] = useState(null), [draft, setDraft] = useState(null), [section, setSection] = useState("identitas");
  const [busy, setBusy] = useState(false), locked = useRef(false), [importRows, setImportRows] = useState([]), [fileName, setFileName] = useState("");
  const [visiblePasswords, setVisiblePasswords] = useState([]);
  const classIds = matchingClassIds(master.classes, classFilters), classFilter = classFilters.grade && classIds.length === 1 ? classIds[0] : "";
  const filtered = sortStudentRows(store.students.filter(row => matchesClassId(row.classId, master.classes, classFilters) && (!status || row.status === status) && `${row.nama} ${row.nis} ${row.nisn} ${row.username}`.toLocaleLowerCase("id-ID").includes(query.trim().toLocaleLowerCase("id-ID"))), sort);
  const size = pageSize === "all" ? Math.max(1, filtered.length) : Number(pageSize), pages = Math.max(1, Math.ceil(filtered.length / size)), currentPage = Math.min(page, pages), start = (currentPage - 1) * size, shown = filtered.slice(start, start + size);
  const targets = store.students.filter(row => selected.includes(row.id));
  function openForm(rows) {
    if (rows?.length > 1) return;
    setDraft(rows?.length ? { ...rows[0] } : emptyStudent(master.activeYear?.name)); setSection("identitas"); setDialog({ kind: "edit", adding: !rows?.length });
  }
  function open(kind, row) {
    if (kind === "edit") { openForm([row]); return; }
    setDialog({ kind, row, ids: row ? [row.id] : targets.map(item => item.id) }); setSection("identitas"); setImportRows([]); setFileName("");
  }
  function selectedAction(kind) {
    if (!targets.length) { notify("Pilih minimal satu siswa terlebih dahulu.", "validation"); return; }
    if (kind === "delete") open(kind);
  }
  function showIssue(issue) {
    const group = STUDENT_SECTIONS.find(item => item.fields.some(field => field.key === issue.key));
    if (group) setSection(group.id);
    else if (STUDENT_PHOTOS.some(item => item.key === issue.key)) setSection("foto");
    notify(issue.message, "validation");
  }
  function save(event) {
    event.preventDefault();
    const issue = store.saveBatch([draft]);
    if (issue) return showIssue(issue);
    setDialog(null); notify("Data siswa berhasil disimpan sementara. Akun dibuat otomatis untuk siswa baru.", "success");
  }
  function remove() {
    const issue = store.remove(dialog.ids);
    if (issue) { notify(issue, "validation"); return; }
    setSelected(ids => ids.filter(id => !dialog.ids.includes(id))); setDialog(null); notify("Data siswa dihapus dari pratinjau.", "success");
  }
  function confirmAccount() {
    const issue = store.manageAccount(dialog.row.id, dialog.kind);
    if (issue) { notify(issue, "validation"); return; }
    setVisiblePasswords(ids => ids.filter(id => id !== dialog.row.id)); setDialog(null);
    notify(dialog.kind === "password" ? "Sandi akun siswa direset pada pratinjau." : "Status akun siswa diperbarui.", "success");
  }
  async function task(operation) {
    if (locked.current) return;
    locked.current = true; setBusy(true);
    try { await operation(); } catch (error) { notify(error.message || "Proses Excel gagal.", "error"); }
    finally { locked.current = false; setBusy(false); }
  }
  const exportRows = selected.length ? filtered.filter(row => selected.includes(row.id)) : filtered;
  function exportExcel(template = false) {
    if (!template && !exportRows.length) { notify("Tidak ada siswa untuk diekspor pada pilihan/filter ini.", "validation"); return; }
    task(async () => {
      downloadWorkbook(await writeStudentWorkbook(template ? [] : exportRows, { ...master, fieldRules: store.fieldRules }, template), template ? "TEMPLATE_DATA_SISWA" : "DATA_SISWA_BUKU_INDUK");
      notify(template ? "Template Data Siswa diunduh." : `${exportRows.length} siswa diekspor. Foto tidak disertakan.`, "success");
    });
  }
  function readExcel(file) {
    setImportRows([]); setFileName("");
    if (file) task(async () => { const rows = await readStudentWorkbook(file, master); setImportRows(rows); setFileName(file.name); });
  }
  function commitImport() {
    if (!importRows.length) { notify("Pilih file Excel berisi data siswa terlebih dahulu.", "validation"); return; }
    const issue = store.saveBatch(importRows);
    if (issue) { notify(`Impor dibatalkan. ${issue.index !== undefined ? `Baris ${issue.index + 2}: ` : ""}${issue.message} Tidak ada data yang disimpan.`, "validation"); return; }
    setDialog(null); notify(`${importRows.length} siswa ditambahkan dari Excel.`, "success");
  }
  return { ...store, master, allowed: isAdminRole(user?.role), query, classFilter, classFilters, status, sort, pageSize, currentPage, pages, start, shown, filtered, selected, targets, dialog, draft, section, busy, importRows, fileName, exportRows,
    setSection, setPage, open, openForm, save, remove, selectedAction, exportExcel, readExcel, commitImport, confirmAccount,
    isPasswordVisible: id => visiblePasswords.includes(id),
    togglePassword: id => setVisiblePasswords(ids => ids.includes(id) ? ids.filter(value => value !== id) : [...ids, id]),
    close: () => { if (!locked.current) setDialog(null); },
    change: (key, value) => {
      const issue = STUDENT_PHOTOS.some(item => item.key === key) ? validateStudentPhoto(value) : "";
      if (issue) { notify(issue, "validation"); return; }
      setDraft(row => ({ ...row, [key]: value }));
    },
    select, selectPage: checked => selectPage(shown, checked),
    setQuery: value => { setQuery(value); setPage(1); }, setClassFilter: next => { setClassFilters(next); setPage(1); }, setStatus: value => { setStatus(value); setPage(1); }, setSort: value => { setSort(value); setPage(1); }, setPageSize: value => { setSize(value); setPage(1); },
    reset: () => { setQuery(""); setClassFilters({ grade: "", section: "" }); setStatus(""); setSort("absen"); setPage(1); },
  };
}
