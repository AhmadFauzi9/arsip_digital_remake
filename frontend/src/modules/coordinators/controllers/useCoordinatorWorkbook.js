"use client";

import { useEffect, useRef, useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { downloadWorkbook } from "@/utils/download";
import { planCoordinatorImport, readCoordinatorWorkbook, writeCoordinatorWorkbook } from "../models/coordinatorWorkbook";

export default function useCoordinatorWorkbook(state) {
  const notify = useFeedback(), lock = useRef(false), alive = useRef(true);
  const [records, setRecords] = useState([]), [filename, setFilename] = useState(""), [busy, setBusy] = useState("");
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const plan = planCoordinatorImport(records, state.roles, state.assignments, state.teachers, state.years), invalid = plan.filter(row => row.errors.length).length;
  const targets = state.selectedRows.length ? state.selectedRows : state.filtered;
  async function run(kind, action) {
    if (lock.current) return;
    lock.current = true; setBusy(kind);
    try { await action(); }
    catch (error) { if (alive.current) notify(error.message || "Excel belum dapat diproses.", kind === "read" ? "validation" : "error"); }
    finally { lock.current = false; if (alive.current) setBusy(""); }
  }
  function read(file) {
    if (lock.current) return;
    setRecords([]); setFilename(file?.name || "");
    if (file) run("read", async () => { const next = await readCoordinatorWorkbook(file, state.year); if (alive.current) setRecords(next); });
  }
  function download(template) {
    run(template ? "template" : "export", async () => {
      if (!template && !targets.length) { notify("Tidak ada penugasan untuk diekspor.", "validation"); return; }
      const buffer = await writeCoordinatorWorkbook(template ? state.rows : targets, state.year, { template });
      if (!alive.current) return;
      downloadWorkbook(buffer, template ? "TEMPLATE_KOORDINATOR" : `DAFTAR_KOORDINATOR_${state.year.replace("/", "-")}`);
      notify(template ? "Template Koordinator diunduh." : "Ekspor Koordinator berhasil dibuat.", "success");
      if (!template) state.closeDialog();
    });
  }
  function apply() {
    if (lock.current || !plan.length) return;
    if (invalid) { notify("Perbaiki semua baris bermasalah sebelum impor.", "validation"); return; }
    const issue = state.importAssignments(state.year, plan.map(row => row.payload));
    if (issue) { notify(issue, "validation"); return; }
    state.imported(); notify(`${plan.length} penugasan berhasil diimpor.`, "success");
  }
  return { plan, invalid, filename, busy, targets, read, download, apply };
}
