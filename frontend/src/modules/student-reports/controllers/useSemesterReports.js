"use client";
import { useEffect, useMemo, useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useMasterData } from "@/modules/master";
import { useStudents } from "@/modules/students";
import { useSemesterReportsStore } from "./SemesterReportsStore";
import useRowSelection from "@/hooks/useRowSelection";
import { newWorkbook } from "@/utils/workbook";
import { downloadWorkbook } from "@/utils/download";
import { matchingClassIds } from "@/utils/classFilters";
import { REPORT_SORTS, REPORT_PAGE_SIZES, REPORT_TERMS, filterSemesterReports, makeReportRecord, validateBatchFiles } from "../models/semesterReports";

export default function useSemesterReports(reportType = "semester") {
  const reportTitle = reportType === "sts" ? "Raport STS" : "Raport Semester";
  const master = useMasterData(), { students } = useStudents(), { records, setRecords } = useSemesterReportsStore(), feedback = useFeedback();
  const [grade, setGrade] = useState(""), [section, setSection] = useState(""), [period, setPeriod] = useState(master.activeYear?.name || ""), [term, setTerm] = useState(master.activeSemester), [sort, setSort] = useState("name"), [query, setQuery] = useState("");
  const [dialog, setDialog] = useState(false), [files, setFiles] = useState([]), [pageSize, setPageSize] = useState(10), [page, setPage] = useState(1);
  const [editRows, setEditRows] = useState([]), [editFiles, setEditFiles] = useState({});
  const [editTerm, setEditTerm] = useState(master.activeSemester);
  function chooseEdit(id, file) {
    if (file) { const issue = validateBatchFiles([file]); if (issue) { feedback(issue, "validation"); return; } }
    setEditFiles(old => ({ ...old, [`${id}:${editTerm}`]: file }));
  }
  function saveSelected(event) {
    event.preventDefault();
    const chosen = editRows.flatMap(row => REPORT_TERMS.filter(semester => editFiles[`${row.id}:${semester}`]).map(semester => ({ ...row, editSemester: semester, editFile: editFiles[`${row.id}:${semester}`] })));
    if (!chosen.length) { feedback("Pilih PDF pengganti untuk setidaknya satu siswa.", "validation"); return; }
    const pending = chosen.map(row => ({ id: `batch:${crypto.randomUUID()}`, kind: "batch", reportType, file: row.editFile, name: row.editFile.name, period: row.period, term: row.editSemester, state: "Menunggu OCR backend", matchedStudentId: null, proposedStudentId: row.student.id, createdAt: new Date().toISOString() }));
    setRecords(old => ({ ...old, ...Object.fromEntries(pending.map(item => [item.id, item])) }));
    setDialog(false); feedback(`${pending.length} PDF pengganti masuk antrean pemeriksaan identitas.`, "info");
  }
  const periods = useMemo(() => [...new Set([master.activeYear?.name, ...master.years.map(row => row.name)].filter(Boolean))].sort().reverse(), [master.activeYear?.name, master.years]);
  const listPeriod = period || master.activeYear?.name || "";
  const all = useMemo(() => listPeriod === master.activeYear?.name ? students.map(student => makeReportRecord(student, listPeriod, "", reportType)) : [], [students, listPeriod, master.activeYear?.name, reportType]);
  const selection = useRowSelection(all);
  const filtered = useMemo(() => {
    const classIds = grade ? matchingClassIds(master.classes, { grade, section }).map(String) : null;
    return filterSemesterReports(all, { query, classIds, term, period, sort, classes: master.classes });
  }, [all, query, grade, section, master.classes, term, period, sort]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize)), current = Math.min(page, pageCount), start = (current - 1) * pageSize, shown = filtered.slice(start, start + pageSize);
  const queue = useMemo(() => Object.values(records).filter(row => row.kind === "batch" && (row.reportType || "semester") === reportType && (!period || row.period === period) && (!term || row.term === term)), [records, period, term, reportType]);
  useEffect(() => setPage(1), [grade, section, term, period, sort, query, pageSize]);
  function choose(next) {
    const issue = validateBatchFiles(next);
    if (issue) { setFiles([]); feedback(issue, "validation"); return; }
    setFiles(next);
  }
  function addBatch() {
    const issue = validateBatchFiles(files);
    if (issue) { feedback(issue, "validation"); return; }
    if (!master.years.some(row => row.name === period) || !REPORT_TERMS.includes(term)) { feedback("Pilih tahun ajaran dan semester untuk seluruh PDF batch.", "validation"); return; }
    const pending = files.map(file => ({ id: `batch:${crypto.randomUUID()}`, kind: "batch", reportType, file, name: file.name, period, term, state: "Menunggu OCR backend", matchedStudentId: null, createdAt: new Date().toISOString() }));
    setRecords(old => ({ ...old, ...Object.fromEntries(pending.map(row => [row.id, row])) }));
    feedback(`${files.length} PDF masuk antrean pratinjau. Verifikasi identitas menunggu OCR backend.`, "info");
    setFiles([]); setDialog(false);
  }
  function action(kind, row) {
    const targets = row ? [row] : all.filter(item => selection.selected.includes(item.id));
    if (!targets.length) { feedback("Pilih satu atau lebih siswa terlebih dahulu.", "validation"); return; }
    if (kind === "edit") { setEditRows(targets); setEditFiles({}); setEditTerm(REPORT_TERMS.includes(term) ? term : master.activeSemester); setDialog("edit"); return; }
    if (kind === "upload") { setFiles([]); setDialog(true); return; }
    if (kind === "info") { feedback(`${row.student.nama} · ${row.period}. Ganjil dan Genap belum memiliki PDF terverifikasi. File antrean belum menjadi arsip.`, "validation"); return; }
    if (kind === "export") { (async () => { try { const book = await newWorkbook(); const sheet = book.addWorksheet(reportTitle); sheet.addRow(["Nama", "NIS", "NISN", "Kelas", "Tahun Ajaran", "Ganjil", "Genap"]); targets.forEach(item => sheet.addRow([item.student.nama, item.student.nis, item.student.nisn, master.classes.find(c => c.id === item.student.classId)?.name, item.period, "Belum diunggah", "Belum diunggah"])); downloadWorkbook(await book.xlsx.writeBuffer(), reportType === "sts" ? "RAPORT_STS" : "RAPORT_SEMESTER"); } catch { feedback("Ekspor metadata gagal.", "error"); } })(); return; }
    feedback(kind === "delete" ? "Belum ada arsip terverifikasi yang dapat dipindahkan ke Sampah." : "PDF raport terverifikasi belum tersedia. PDF antrean belum dapat digunakan sebagai arsip siswa.", "validation");
  }
  function queueAction(item, remove) {
    if ((item.reportType || "semester") !== reportType) { feedback("Antrean tidak sesuai jenis raport.", "validation"); return; }
    if (remove) { setRecords(old => Object.fromEntries(Object.entries(old).filter(([id]) => id !== item.id))); feedback("PDF dihapus dari antrean pratinjau.", "success"); return; }
    const url = URL.createObjectURL(item.file); const tab = window.open(url, "_blank"); if (tab) tab.opener = null; setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  return { reportType, reportTitle, master, periods, terms: REPORT_TERMS, sortOptions: REPORT_SORTS, pageSizes: REPORT_PAGE_SIZES, grade, section, period, term, sort, query, all, filtered, shown, queue, pageSize, page: current, pages: pageCount, start, dialog, files, editRows, editFiles, chooseEdit, saveSelected, action, queueAction, selected: selection.selected, select: selection.select, selectPage: checked => selection.selectPage(shown, checked),
    setClassFilter: next => { setGrade(next.grade); setSection(next.section); setPage(1); }, setPeriod, setTerm, setSort, setQuery, setPage, setPageSize: value => { setPageSize(Number(value)); setPage(1); },
    editTerm, setEditTerm, openBatch: () => { setFiles([]); setDialog(true); }, closeBatch: () => setDialog(false), choose, addBatch };
}
