"use client";
import { useRef, useState } from "react";
import { usePreviewSession } from "@/modules/auth/context";
import { useMasterData } from "@/modules/master";
import { useSubjectTeachers, subjectAssignmentKey } from "@/modules/subject-teachers";
import { useTeachers } from "@/modules/teachers/context";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { isAdminRole } from "@/utils/previewRoles";
import { matchesClassFilter } from "@/utils/classFilters";
import { downloadWorkbook } from "@/utils/download";
import { newWorkbook, styleWorkbookSheet } from "@/utils/workbook";
import { useGradeSubmissions } from "./GradeSubmissionsProvider";
import { GRADE_COLUMNS, GRADE_PAGE_SIZES, hasUnsavedGrades, scoreValue, submissionStatus, validateGrades } from "../models/grades";
import { readGradeWorkbook, writeGradeWorkbook } from "../models/gradeWorkbook";

export default function useGradeSubmissionsController() {
  const { user } = usePreviewSession(), master = useMasterData(), teaching = useSubjectTeachers(), { teachers } = useTeachers(), store = useGradeSubmissions(), notify = useFeedback();
  const admin = isAdminRole(user?.role), allowed = admin || ["guru", "wali_kelas"].includes(user?.role);
  const [level, setLevel] = useState(""), [section, setSection] = useState(""), [query, setQuery] = useState(""), [status, setStatus] = useState("");
  const [choice, setChoice] = useState(""), [page, setPage] = useState(1), [pageSize, setPageSize] = useState(10), [dialog, setDialog] = useState(null), [busy, setBusy] = useState(false);
  const activeDialog = useRef(dialog); activeDialog.current = dialog;
  const [quickColumn, setQuickColumn] = useState("sts"), [quickValue, setQuickValue] = useState(""), [imported, setImported] = useState(null);
  const assignments = allowed ? teaching.assignments.filter(row => row.year === master.activeYear?.name && row.semester === master.activeSemester && (admin || row.teacherId === user.teacherId)) : [];
  const rows = assignments.map(assignment => {
    const key = subjectAssignmentKey(assignment), context = store.contextFor(key), klass = master.classes.find(row => row.id === assignment.classId), subject = teaching.subjects.find(row => row.id === assignment.subjectId), teacher = teachers.find(row => row.id === assignment.teacherId);
    return { ...assignment, key, context, className: klass?.name || "—", subjectName: subject?.name || "—", teacherName: teacher?.nama || "—", teacherCode: teacher?.kode_guru || "", status: submissionStatus(context.entry, context.roster) };
  }).filter(row => matchesClassFilter(row.className, { grade: level, section }));
  const selected = rows.find(row => row.key === choice) || rows[0], context = selected?.context;
  const filtered = rows.filter(row => (!status || status === row.status) && `${row.teacherCode} ${row.teacherName} ${row.subjectName} ${row.className}`.toLocaleLowerCase("id-ID").includes(query.trim().toLocaleLowerCase("id-ID")));
  const teacherGroups = [];
  const groupMap = new Map();
  for (const row of filtered) {
    let group = groupMap.get(row.teacherId);
    if (!group) {
      group = { key: `teacher-${row.teacherId}`, teacherId: row.teacherId, teacherCode: row.teacherCode, teacherName: row.teacherName, assignments: [], context: row.context };
      groupMap.set(row.teacherId, group);
      teacherGroups.push(group);
    }
    group.assignments.push(row);
  }
  const groupedAdminRows = teacherGroups.map(group => {
    const classCount = new Set(group.assignments.map(a => a.className)).size;
    const subjectsText = [...new Set(group.assignments.map(a => a.subjectName))].join(", ");
    const sentCount = group.assignments.filter(a => a.status === "Sudah mengirim").length;
    const totalCount = group.assignments.length;
    const allSent = totalCount > 0 && sentCount === totalCount;
    return { ...group, classCount, subjectsText, allSent, status: allSent ? "Sudah mengirim" : sentCount === 0 ? "Belum mengirim" : `${sentCount}/${totalCount} terkirim` };
  });
  const data = admin ? groupedAdminRows : context?.roster || [], pages = Math.max(1, Math.ceil(data.length / pageSize)), currentPage = Math.min(page, pages), start = (currentPage - 1) * pageSize, shown = data.slice(start, start + pageSize);
  function result(issue, message) { if (issue) { notify(issue, "validation"); return false; } if (message) notify(message, "success"); return true; }
  function open(kind, row = selected) {
    if (!row) return notify("Belum ada penugasan mengajar pada periode ini.", "validation");
    if (kind !== "detail" && (admin || row.context.issue || !row.context.roster.length)) return notify(row.context.issue || "Belum ada siswa aktif pada kelas ini.", "validation");
    setImported(null); setQuickValue(""); setDialog({ kind, row, token: row.context.token });
  }
  function edit(studentId, column, value) { result(store.commit(context?.token, "edit", { [studentId]: { [column]: value } })); }
  function save() {
    if (!context) return notify("Pilih penugasan mengajar terlebih dahulu.", "validation");
    if (context.issue) return notify(context.issue, "validation");
    if (!hasUnsavedGrades(context.entry, context.roster)) return notify("Belum ada perubahan nilai untuk disimpan.", "validation");
    result(store.commit(context.token, "save"), "Draft tersimpan di memori pratinjau.");
  }
  function confirm() {
    let changes = {};
    if (dialog.kind === "quick") {
      const value = scoreValue(quickValue);
      if (value === null || Number.isNaN(value) || !GRADE_COLUMNS.some(col => col.key === quickColumn)) return notify("Pilih kolom dan isi nilai 0–100, maksimal dua angka desimal.", "validation");
      changes = Object.fromEntries(dialog.row.context.roster.map(row => [row.id, { [quickColumn]: value }]));
    }
    if (dialog.kind === "import") { if (!imported) return notify("Pilih Excel yang valid terlebih dahulu.", "validation"); changes = imported; }
    if (result(store.commit(dialog.token, dialog.kind === "send" ? "send" : "edit", changes), dialog.kind === "send" ? "Setoran tersimpan sementara dan terhubung ke Leger Nilai." : "Nilai diterapkan. Simpan draft atau kirim setoran.")) setDialog(null);
  }
  async function excel() {
    if (admin ? !filtered.length : !context?.roster.length) return notify("Belum ada data sesuai pilihan untuk diekspor.", "validation");
    if (!admin) { const issue = validateGrades(context.entry.values, context.roster); if (issue) return notify(issue, "validation"); }
    try {
      if (admin) { const book = await newWorkbook(), sheet = book.addWorksheet("Status Setoran"); sheet.addRow(["Kode Guru", "Guru", "Kelas", "Mata Pelajaran", "Tahun", "Semester", "Status"]); filtered.forEach(row => sheet.addRow([row.teacherCode, row.teacherName, row.className, row.subjectName, row.year, row.semester, row.status])); styleWorkbookSheet(sheet); downloadWorkbook(await book.xlsx.writeBuffer(), "STATUS_SETOR_NILAI"); }
      else downloadWorkbook(await writeGradeWorkbook(selected, context.roster, context.entry.values), "DKN_SETOR_NILAI");
    } catch { notify("Excel gagal dibuat.", "error"); }
  }
  async function read(file) {
    setImported(null); if (!file) return; const current = dialog; setBusy(true);
    try { const changes = await readGradeWorkbook(file, current.row, current.row.context.roster); if (activeDialog.current === current) setImported(changes); }
    catch (error) { notify(error.message || "Excel gagal dibaca.", "validation"); } finally { setBusy(false); }
  }
  return { master, admin, allowed, rows, selected, context, shown, filtered, deadline: store.submissionDeadline, filterClasses: master.classes.filter(klass => assignments.some(row => row.classId === klass.id)), level, section, query, status, pageSize, pageSizes: GRADE_PAGE_SIZES, currentPage, pages, start, total: data.length, dialog, busy, imported, quickColumn, quickValue,
    edit, save, open, confirm, excel, read, setQuickColumn, setQuickValue, close: () => { if (!busy) setDialog(null); }, setPage,
    setPageSize: value => { setPageSize(Number(value)); setPage(1); }, setClassFilter: next => { setLevel(next.grade); setSection(next.section); setChoice(""); setPage(1); },
    setChoice: value => { setChoice(value); setPage(1); }, setQuery: value => { setQuery(value); setPage(1); }, setStatus: value => { setStatus(value); setPage(1); } };
}
