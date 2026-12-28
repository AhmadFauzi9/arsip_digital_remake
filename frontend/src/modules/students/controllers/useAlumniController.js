"use client";
import { useRef, useState } from "react";
import { useMasterData } from "@/modules/master";
import { usePreviewSession } from "@/modules/auth/context";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { isAdminRole } from "@/utils/previewRoles";
import { useStudents } from "./StudentsProvider";
import { alumniFilterSummary, filterAlumni } from "../models/studentAlumni";
import { writeAlumniWorkbook } from "../models/alumniWorkbook";
import { printAlumni } from "./printAlumni";
import { downloadWorkbook } from "@/utils/download";

export default function useAlumniController() {
  const store = useStudents(), master = useMasterData(), { user } = usePreviewSession(), notify = useFeedback();
  const [query, setQuery] = useState(""), [year, setYear] = useState(""), [page, setPage] = useState(1), [pageSize, setPageSize] = useState(10);
  const [detailId, setDetailId] = useState(null), [section, setSection] = useState("identitas");
  const filtered = filterAlumni(store.students, { query, year });
  const size = pageSize === "all" ? Math.max(1, filtered.length) : Number(pageSize), pages = Math.max(1, Math.ceil(filtered.length / size)), currentPage = Math.min(page, pages), start = (currentPage - 1) * size;
  const detail = store.students.find(row => row.id === detailId && row.graduation);
  const locked = useRef(false);
  async function action(kind) {
    if (!isAdminRole(user?.role)) { notify("Aksi Alumni khusus Admin/Superuser.", "validation"); return; }
    if (!filtered.length) { notify("Tidak ada alumni sesuai pencarian/filter untuk diproses.", "validation"); return; }
    if (locked.current) return;
    locked.current = true;
    try {
      const summary = alumniFilterSummary(query, year);
      if (kind === "export") {
        downloadWorkbook(await writeAlumniWorkbook(filtered, summary), "DAFTAR_ALUMNI");
        notify(`${filtered.length} alumni berhasil diekspor.`, "success");
      } else if (kind === "print") await printAlumni(filtered, summary);
    } catch (error) { notify(error.message || "Proses Alumni gagal.", "error"); }
    finally { locked.current = false; }
  }
  return { ...store, master, allowed: isAdminRole(user?.role), filtered, shown: filtered.slice(start, start + size), pages, currentPage, start, pageSize, query, year, section, readOnly: true,
    dialog: detail ? { kind: "detail", row: detail } : null,
    years: [...new Set([...master.years.map(row => row.name), ...store.students.filter(row => row.graduation).map(row => row.graduation.year)])].sort().reverse(),
    setSection, setPage, action, close: () => setDetailId(null),
    openDetail: row => { setDetailId(row.id); setSection("identitas"); },
    setQuery: value => { setQuery(value); setPage(1); }, setYear: value => { setYear(value); setPage(1); setDetailId(null); }, setPageSize: value => { setPageSize(value); setPage(1); },
    refresh: () => { setDetailId(null); notify("Daftar alumni mengikuti data pratinjau terbaru. Belum terhubung ke server.", "info"); },
  };
}
