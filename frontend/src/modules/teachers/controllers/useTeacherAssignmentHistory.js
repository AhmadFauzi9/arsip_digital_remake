"use client";
import { useRef, useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { downloadWorkbook } from "@/utils/download";
import { writeAssignmentHistoryWorkbook } from "../models/teacherAssignmentHistoryWorkbook";
import { useMasterData } from "@/modules/master";
import { useCoordinators } from "@/modules/coordinators/context";
import { useTeachers } from "./TeachersProvider";
import { buildTeacherAssignmentHistory, filterTeacherAssignmentHistory } from "../models/teacherAssignmentHistory";
import useAssignmentCarryForward from "./useAssignmentCarryForward";
import { usePreviewSession } from "@/modules/auth/context";
import { isAdminRole } from "@/utils/previewRoles";
import { useSubjectTeachers } from "@/modules/subject-teachers";

export default function useTeacherAssignmentHistory() {
  const master = useMasterData(), coordinators = useCoordinators(), { teachers } = useTeachers();
  const { user } = usePreviewSession(), allowed = isAdminRole(user?.role);
  const subjectStore = useSubjectTeachers();
  const [year, setYear] = useState(""), [query, setQuery] = useState(""), [page, setPage] = useState(1), [pageSize, setPageSize] = useState(10);
  const [status, setStatus] = useState("");
  const rows = buildTeacherAssignmentHistory(teachers, master.assignmentHistory, coordinators.assignmentHistory, subjectStore.assignmentHistory);
  const [detailId, setDetailId] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const carryForward = useAssignmentCarryForward(() => setSelectedIds([]));
  const notify = useFeedback(), exporting = useRef(false);
  const filtered = filterTeacherAssignmentHistory(rows, year, query, status);
  const perPage = pageSize === "all" ? Math.max(1, filtered.length) : pageSize;
  const pages = Math.max(1, Math.ceil(filtered.length / perPage)), currentPage = Math.min(page, pages), start = (currentPage - 1) * perPage;
  const shown = filtered.slice(start, start + perPage);
  const selected = filtered.filter(row => selectedIds.includes(row.id));
  const allPageSelected = shown.length > 0 && shown.every(row => selectedIds.includes(row.id));
  function update(setter, value) { setter(value); setPage(1); setSelectedIds([]); }
  async function exportHistory() {
    if (!allowed) return notify("Riwayat Penugasan khusus Admin/Superuser.", "validation");
    if (exporting.current) return;
    if (!filtered.length) return notify("Tidak ada riwayat sesuai filter untuk diekspor.", "validation");
    exporting.current = true;
    try {
      const buffer = await writeAssignmentHistoryWorkbook(filtered);
      downloadWorkbook(buffer, "RIWAYAT_PENUGASAN");
      notify(`${filtered.length} riwayat penugasan berhasil diekspor.`, "success");
    } catch {
      notify("Ekspor riwayat gagal. Silakan coba kembali.", "error");
    } finally { exporting.current = false; }
  }
  return { allowed, status, setStatus: value => update(setStatus, value), year, query, pageSize, pages, currentPage, start, total: filtered.length, shown,
    carryForward, openCopy: () => carryForward.open(selected), openRowCopy: row => carryForward.open([row]), selectedCount: selected.length,
    allFilteredSelected: filtered.length > 0 && selected.length === filtered.length,
    selectFiltered: () => setSelectedIds(filtered.map(row => row.id)), clearSelection: () => setSelectedIds([]),
    isSelected: id => selectedIds.includes(id), allPageSelected,
    partlyPageSelected: !allPageSelected && shown.some(row => selectedIds.includes(row.id)),
    toggleRow: id => setSelectedIds(old => old.includes(id) ? old.filter(value => value !== id) : [...old, id]),
    togglePage: () => setSelectedIds(old => allPageSelected ? old.filter(id => !shown.some(row => row.id === id)) : [...new Set([...old, ...shown.map(row => row.id)])]),
    years: [...master.years].sort((a, b) => b.start - a.start),
    detail: rows.find(row => row.id === detailId), openDetail: row => setDetailId(row.id), closeDetail: () => setDetailId(null), exportHistory,
    setPage, setYear: value => update(setYear, value), setQuery: value => update(setQuery, value),
    setPageSize: value => update(setPageSize, value === "all" ? value : Number(value)),
    reset: () => { setQuery(""); setYear(""); setStatus(""); setPage(1); setSelectedIds([]); },
  };
}
