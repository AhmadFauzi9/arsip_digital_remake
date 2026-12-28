"use client";
import { useEffect, useRef, useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useReportSettings } from "../context";
import { reportImageIssue, withReportPeriod } from "../models/reportSettings";
import { academicPeriodKey } from "@/utils/academicPeriod";

export default function useReportSettingsController() {
  const settings = useReportSettings(), notify = useFeedback();
  const initial = () => ({ scope: settings.scope, token: settings.token(), selection: settings.selection, periods: {}, values: settings.admin ? settings.readForm() : settings.readWaliForm() });
  const [draft, setDraft] = useState(initial), [busy, setBusy] = useState(false), reading = useRef(false), scope = useRef(settings.scope);
  scope.current = settings.scope;
  useEffect(() => () => { scope.current = ""; }, []);
  useEffect(() => { setDraft(initial()); }, [settings.scope]); // eslint-disable-line react-hooks/exhaustive-deps
  const form = draft.scope === settings.scope ? draft.values : initial().values;
  function change(key, value) { setDraft(old => old.scope === scope.current ? { ...old, values: { ...old.values, [key]: value } } : old); }
  function changePeriod(key, value) {
    if (!settings.admin) return;
    setDraft(old => {
      if (old.scope !== scope.current) return old;
      const selected = { ...old.selection, [key]: value }, targetKey = academicPeriodKey(selected.yearId, selected.semester);
      const periods = { ...old.periods, [academicPeriodKey(old.selection.yearId, old.selection.semester)]: old.values };
      const targetForm = periods[targetKey] || settings.readForm(selected);
      return { ...old, selection: selected, periods, values: withReportPeriod(old.values, targetForm) };
    });
  }
  function reset() { setDraft(initial()); }
  function save(event) {
    event.preventDefault();
    if (reading.current) return notify("Tunggu gambar selesai dibaca.", "validation");
    const error = settings.admin ? settings.saveSchool(draft.token, form, draft.selection) : settings.saveWali(draft.token, form);
    if (error) return notify(error, "validation");
    reset(); notify("Pengaturan raport disimpan sementara.", "success");
  }
  async function readImage(key, file) {
    if (!file || reading.current) return;
    const error = reportImageIssue(file); if (error) return notify(error, "validation");
    const expectedScope = settings.scope; reading.current = true; setBusy(true);
    try {
      const result = await new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = () => reject(Error("Gambar gagal dibaca.")); reader.readAsDataURL(file); });
      const image = new Image(); image.src = result; await image.decode();
      if (scope.current === expectedScope) change(key, result);
    } catch { if (scope.current === expectedScope) notify("Gambar tidak dapat dibuka. Pilih ulang PNG, JPEG, atau WebP yang valid.", "validation"); }
    finally { reading.current = false; setBusy(false); }
  }
  return { ...settings, form, selection: draft.scope === settings.scope ? draft.selection : settings.selection, busy, change, changePeriod, save, reset, readImage };
}
