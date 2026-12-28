"use client";
import { useState } from "react";
import { useTeachers } from "./TeachersProvider";
import useTeacherAccountActions from "./useTeacherAccountActions";
import { usePreviewSession } from "@/modules/auth/context";
import { isAdminRole } from "@/utils/previewRoles";
import { inactiveTeacherRows } from "../models/inactiveTeachers";
import { useFeedback } from "@/components/ui/FeedbackProvider";

export default function useInactiveTeachers() {
  const { teachers } = useTeachers(), accountActions = useTeacherAccountActions();
  const { user } = usePreviewSession(), notify = useFeedback();
  const [query, setQuery] = useState(""), [sort, setSort] = useState("name"), [pageSize, setPageSize] = useState(10), [page, setPage] = useState(1);
  const [dialog, setDialog] = useState(null);
  const filtered = inactiveTeacherRows(teachers, query, sort);
  const size = pageSize === "all" ? Math.max(1, filtered.length) : Number(pageSize), pages = Math.max(1, Math.ceil(filtered.length / size)), currentPage = Math.min(page, pages), start = (currentPage - 1) * size;
  const teacher = teachers.find(row => row.id === dialog?.id && !row.active);
  return { allowed: isAdminRole(user?.role), filtered, shown: filtered.slice(start, start + size), query, sort, pageSize, pages, currentPage, start,
    dialog: teacher ? { ...dialog, teacher } : null,
    open: (kind, row) => setDialog({ kind, id: row.id, expectedActive: row.active }), close: () => setDialog(null),
    confirm: draft => { if (accountActions.confirmAccountAction("status", { ...teacher, active: dialog.expectedActive }, draft)) setDialog(null); },
    setPage, setQuery: value => { setQuery(value); setPage(1); }, setSort: value => { setSort(value); setPage(1); }, setPageSize: value => { setPageSize(value); setPage(1); },
    refresh: () => { setDialog(null); notify("Daftar guru nonaktif mengikuti data pratinjau terbaru.", "info"); },
  };
}
