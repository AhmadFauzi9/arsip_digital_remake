"use client";

import { useEffect, useRef, useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { downloadWorkbook } from "@/utils/download";
import { writeTeacherWorkbook } from "../models/teacherWorkbook";

export default function useTeacherExportController(state) {
  const [scope, setScope] = useState(state.selected.length ? "selected" : "filtered");
  const [filename, setFilename] = useState("DATA_GURU"), [includePasswords, setIncludePasswords] = useState(false);
  const [busy, setBusy] = useState(false);
  const locked = useRef(false), alive = useRef(true);
  const notify = useFeedback();
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const targets = scope === "all" ? state.teachers : scope === "selected" ? state.filtered.filter(row => state.selected.includes(row.id)) : state.filtered;

  async function save(event) {
    event.preventDefault();
    if (locked.current || !targets.length) return;
    locked.current = true; setBusy(true);
    try {
      const buffer = await writeTeacherWorkbook(targets, { includePasswords });
      if (!alive.current) return;
      downloadWorkbook(buffer, filename);
      state.closeDialog(); notify(`${targets.length} guru contoh diekspor ke Excel.`, "success");
    } catch { if (alive.current) notify("Ekspor Excel belum dapat diselesaikan. Coba lagi.", "error"); }
    finally { locked.current = false; if (alive.current) setBusy(false); }
  }
  return { scope, setScope, filename, setFilename, includePasswords, setIncludePasswords, busy, targets, save };
}
