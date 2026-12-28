"use client";
import { useState } from "react";
import { useMasterData } from "@/modules/master";
import { usePreviewSession } from "@/modules/auth/context";
import { useGradeSubmissions } from "@/modules/grade-submissions";
import { ledgerClassAllowed, LEDGER_PAGE_SIZES, printStudentReports } from "@/modules/ledger";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { matchingClassIds } from "@/utils/classFilters";
import { reportEntries, reportSnapshotIssue } from "../models/reports";
import { exportReports } from "./reportOutput";

export default function useReportPrinting() {
  const master = useMasterData(), { user } = usePreviewSession(), store = useGradeSubmissions(), notify = useFeedback();
  const period = { year: master.activeYear?.name || "", semester: master.activeSemester };
  const classes = master.classes.filter(klass => ledgerClassAllowed(user, klass, period.year, master.assignments));
  const [filter, setFilter] = useState({ grade: "", section: "" }), [query, setQuery] = useState(""), [pageSize, setPageSize] = useState(10), [page, setPage] = useState(1), [dialog, setDialog] = useState(null), [busy, setBusy] = useState(false);
  const ids = matchingClassIds(classes, filter), contexts = ids.map(classId => store.ledgerContext({ ...period, classId }));
  const rows = reportEntries(contexts, query), pages = Math.max(1, Math.ceil(rows.length / pageSize)), currentPage = Math.min(page, pages), start = (currentPage - 1) * pageSize;
  const issue = !classes.length ? "Belum ada kelas yang dapat Anda kelola pada tahun aktif." : contexts.find(context => context.issue)?.issue || "";
  function validate(entries) { const error = issue || reportSnapshotIssue(entries, store.ledgerContext); if (error) notify(error, "validation"); return !error; }
  function open(entry) { const entries = entry ? [entry] : rows; if (validate(entries)) setDialog({ entries, single: Boolean(entry) }); }
  async function output(kind, source, index) {
    if (busy) return;
    const entries = kind === "print" ? dialog?.entries || [] : rows;
    if (!validate(entries)) return;
    setBusy(true);
    try { if (kind === "print") await printStudentReports(source, index); else await exportReports(entries, period); }
    catch (error) { notify(error.message || "Dokumen gagal disiapkan.", "error"); }
    finally { setBusy(false); }
  }
  function change(setter, value) { setter(value); setPage(1); setDialog(null); }
  return { period, classes, filter, query, pageSize, pageSizes: LEDGER_PAGE_SIZES, currentPage, pages, rows, start, shown: rows.slice(start, start + pageSize), issue, dialog, busy, open, output,
    close: () => { if (!busy) setDialog(null); }, setPage,
    setFilter: value => change(setFilter, value), setQuery: value => change(setQuery, value), setPageSize: value => change(setPageSize, Number(value)) };
}
