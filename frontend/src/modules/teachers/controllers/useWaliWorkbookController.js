"use client";

import { useEffect, useRef, useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useMasterData } from "@/modules/master";
import { downloadWorkbook } from "@/utils/download";
import { planWaliImport, readWaliWorkbook, writeWaliWorkbook } from "../models/waliWorkbook";

export default function useWaliWorkbookController(state) {
  const notify = useFeedback(), master = useMasterData();
  const [records, setRecords] = useState([]), [filename, setFilename] = useState(""), [busy, setBusy] = useState("");
  const lock = useRef(false), alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const plan = planWaliImport(records, state.year, state.teachers, state.assignments, master);
  const invalid = plan.filter(row => row.errors.length).length;
  async function run(kind, action) {
    if (lock.current) return;
    lock.current = true; setBusy(kind);
    try { await action(); }
    catch (error) { if (alive.current) notify(error.message || "Excel belum dapat diproses.", kind === "read" ? "validation" : "error"); }
    finally { lock.current = false; if (alive.current) setBusy(""); }
  }
  function readFile(file) {
    if (lock.current) return;
    setRecords([]); setFilename(file?.name || "");
    if (file) run("read", async () => { const next = await readWaliWorkbook(file); if (alive.current) setRecords(next); });
  }
  function download(template) {
    return run(template ? "template" : "export", async () => {
      const targets = template ? state.rows : state.selectedRows.length ? state.selectedRows : state.filtered;
      if (!targets.length) { notify("Tidak ada kelas untuk diunduh.", "validation"); return; }
      const buffer = await writeWaliWorkbook(targets, state.year, { template });
      if (!alive.current) return;
      downloadWorkbook(buffer, template ? "TEMPLATE_WALI_KELAS" : "DAFTAR_PENUGASAN_WALI_KELAS");
      notify(template ? "Template Excel diunduh." : "Ekspor Excel berhasil dibuat.", "success");
      if (!template) state.closeDialog();
    });
  }
  function apply() {
    if (lock.current || !plan.length) return;
    if (invalid) { notify("Perbaiki baris bermasalah sebelum konfirmasi impor.", "validation"); return; }
    const issue = state.changeAssignments(state.year, plan.map(row => row.change));
    if (issue) { notify(issue, "validation"); return; }
    state.clearSelection(); state.closeDialog(); notify("Impor penugasan wali kelas berhasil.", "success");
  }
  return { plan, invalid, filename, busy, readFile, download, apply };
}
