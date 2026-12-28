"use client";
import { useRef, useState } from "react";
import { useMasterData } from "@/modules/master";
import { usePreviewSession } from "@/modules/auth/context";
import { useGradeSubmissions } from "@/modules/grade-submissions";
import { useSubjectTeachers } from "@/modules/subject-teachers";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { assignmentClassParts } from "@/utils/assignments";
import { matchingClassIds } from "@/utils/classFilters";
import { writeGradeWorkbook } from "../../grade-submissions/models/gradeWorkbook";
import { readLedgerDkn } from "../models/ledgerDkn";
import { downloadWorkbook } from "@/utils/download";
import { isAdminRole } from "@/utils/previewRoles";
import { ledgerClassAllowed, LEDGER_PAGE_SIZES } from "../models/ledger";
import { exportLedger, printStudentReports } from "./ledgerOutput";

export default function useLedgerController() {
  const master = useMasterData(), { user } = usePreviewSession(), teaching = useSubjectTeachers(), store = useGradeSubmissions(), notify = useFeedback();
  const admin = isAdminRole(user?.role), [query, setQuery] = useState(""), [status, setStatus] = useState(""), [tab, setTab] = useState("nilai");
  const period = { year: master.activeYear?.name || "", semester: master.activeSemester };
  const classes = master.classes.filter(klass => ledgerClassAllowed(user, klass, period.year, master.assignments));
  const initial = assignmentClassParts(classes[0]?.name), [filter, setFilter] = useState({ grade: initial.grade, section: initial.section });
  const ids = matchingClassIds(classes, filter), classId = filter.grade && filter.section && ids.length === 1 ? ids[0] : "";
  const context = store.ledgerContext({ ...period, classId });
  const [page, setPage] = useState(1), [pageSize, setPageSize] = useState(10), [dialog, setDialog] = useState(null);
  const [importSubject, setImportSubject] = useState(""), [imported, setImported] = useState(null), [busy, setBusy] = useState(false);
  const activeDialog = useRef(dialog); activeDialog.current = dialog;
  const rows = context.allowed ? context.rows.filter(row => `${row.nama} ${row.nis}`.toLocaleLowerCase("id-ID").includes(query.trim().toLocaleLowerCase("id-ID")) && (!status || (status === "complete" ? row.complete : status === "missing" ? !row.complete : row.below))) : [];
  const pages = Math.max(1, Math.ceil(rows.length / pageSize)), currentPage = Math.min(page, pages), start = (currentPage - 1) * pageSize, shown = rows.slice(start, start + pageSize);
  const issue = !classes.length ? "Belum ada kelas yang dapat Anda kelola pada tahun ini." : !classId ? "Pilih Kelas dan Bagian untuk membuka satu leger." : context.issue;
  function open(kind, row) {
    if (["report", "reports"].includes(kind)) {
      if (!context.allowed || !rows.length) return notify(issue || "Belum ada siswa untuk pratinjau raport.", "validation");
    } else if (issue) return notify(issue, "validation");
    if (kind === "import" && (!admin || context.state.locked)) return notify(!admin ? "Impor DKN pada leger khusus Admin/Superuser." : "Leger terkunci. Buka kunci terlebih dahulu.", "validation");
    setImported(null); setImportSubject("");
    setDialog({ kind, row, context, token: context.token, reportRows: rows });
  }
  function confirm() {
    if (dialog.kind === "import" && (!imported || busy)) return notify("Pilih dan periksa DKN terlebih dahulu.", "validation");
    const error = store.commitLedger(dialog.token, dialog.kind === "import" ? "correct" : dialog.kind, imported?.changes || {});
    if (error) return notify(error, "validation");
    setDialog(null); notify(dialog.kind === "import" ? "Nilai DKN diterapkan. Klik Simpan Leger setelah diperiksa." : dialog.kind === "lock" ? "Leger dikunci. Setor Nilai kelas ini ikut terkunci." : "Kunci leger dibuka. Nilai dapat diperbarui kembali.", "success");
  }
  function write(operation, changes) { const error = store.commitLedger(context.token, operation, changes); if (error) notify(error, "validation"); }
  function save() { if (issue) return notify(issue, "validation"); const error = store.commitLedger(context.token, "save"); notify(error || "Leger disimpan sementara.", error ? "validation" : "success"); }
  function selectedTask(subjectId = importSubject) {
    const tasks = teaching.assignments.filter(row => row.classId === classId && row.year === period.year && row.semester === period.semester && row.subjectId === subjectId);
    if (!context.subjects.some(row => row.id === subjectId)) throw Error("Pilih mata pelajaran yang tersedia.");
    return tasks.length === 1 ? tasks[0] : { ...period, classId, subjectId, teacherId: 0 };
  }
  async function template() {
    try { downloadWorkbook(await writeGradeWorkbook(selectedTask(), context.rows), "DKN_LEGER"); } catch (error) { notify(error.message, "validation"); }
  }
  async function read(file) {
    if (!file) return; const current = dialog, subjectId = importSubject; setImported(null); setBusy(true);
    try {
      const changes = await readLedgerDkn(file, current.context, subjectId);
      if (activeDialog.current === current) setImported({ changes, count: Object.keys(changes).length, subjectId });
    } catch (error) { notify(error.message || "DKN gagal dibaca.", "validation"); } finally { setBusy(false); }
  }
  async function output(kind, source, selectedIndex = null) {
    if (!context.allowed || !classId) return notify(issue || "Pilih Kelas dan Bagian terlebih dahulu.", "validation");
    if (!rows.length) return notify("Tidak ada siswa sesuai filter untuk diekspor atau dicetak.", "validation");
    try { await (kind === "report" ? printStudentReports(source, selectedIndex) : exportLedger(context, rows)); } catch (error) { notify(error.message || "Dokumen leger gagal dibuat.", "error"); }
  }
  function change(handler, value) { handler(value); setPage(1); setDialog(null); }
  return { master, admin, period, classes, filter, context, issue, rows, shown, start, currentPage, pages, pageSize, pageSizes: LEDGER_PAGE_SIZES, query, status, tab, setTab, dialog, open, confirm, output, save, busy, imported, importSubject, template, read,
    editScore: (id, subject, value) => write("correct", { [id]: { [subject]: value } }), editSupport: (id, key, value) => write("support", { [id]: { [key]: value } }),
    setImportSubject: value => { setImportSubject(value); setImported(null); },
    setPage, setPageSize: value => change(setPageSize, Number(value)), setFilter: value => change(setFilter, value), setQuery: value => change(setQuery, value), setStatus: value => change(setStatus, value),
    close: () => { if (!busy) setDialog(null); } };
}
