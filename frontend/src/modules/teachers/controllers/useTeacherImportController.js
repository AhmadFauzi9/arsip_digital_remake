"use client";

import { useEffect, useRef, useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { downloadWorkbook } from "@/utils/download";
import { readTeacherWorkbook, writeTeacherWorkbook } from "../models/teacherWorkbook";

export default function useTeacherImportController(state) {
  const notify = useFeedback();
  const [records, setRecords] = useState([]), [filename, setFilename] = useState("");
  const [busy, setBusy] = useState("");
  const locked = useRef(false), alive = useRef(true);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  const preview = state.previewIntake(records), plan = preview.rows;
  const invalid = plan.filter(row => row.errors.length).length;

  async function readFile(file) {
    if (locked.current) return;
    setRecords([]); setFilename(file?.name || "");
    if (!file) return;
    locked.current = true; setBusy("read");
    try {
      const next = await readTeacherWorkbook(file);
      if (alive.current) setRecords(next);
    } catch (error) { if (alive.current) notify(error.message, "validation"); }
    finally { locked.current = false; if (alive.current) setBusy(""); }
  }
  async function template() {
    if (locked.current) return;
    locked.current = true; setBusy("template");
    try {
      const buffer = await writeTeacherWorkbook([], { template: true, reference: { years: state.intakeYears, classes: state.intakeClasses, roles: state.intakeRoles } });
      if (alive.current) downloadWorkbook(buffer, "TEMPLATE_DATA_GURU");
    } catch { if (alive.current) notify("Template Excel belum dapat dibuat. Coba lagi.", "error"); }
    finally { locked.current = false; if (alive.current) setBusy(""); }
  }
  return { records, filename, plan, invalid, busy, readFile, template, issue: preview.issue, canApply: plan.length > 0 && !invalid && !preview.issue && !busy };
}
