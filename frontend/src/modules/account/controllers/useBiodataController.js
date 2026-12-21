"use client";

import { useEffect, useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useAccount } from "./AccountProvider";
import { getBiodataSummary, getJakartaDate, normalizeBiodata, validateBiodata } from "../models/biodata";

export default function useBiodataController() {
  const { profile, biodata, saveBiodata } = useAccount();
  const notify = useFeedback();
  const saved = { ...biodata, nama: profile.nama };
  const [draft, setDraft] = useState(saved);
  const [today, setToday] = useState("");
  useEffect(() => {
    const update = () => setToday(getJakartaDate());
    update();
    const timer = window.setInterval(update, 60000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  const dirty = Object.keys(saved).some(key => draft[key] !== saved[key]);

  function save(event) {
    event.preventDefault();
    const issue = validateBiodata(draft, getJakartaDate());
    if (issue) { notify(issue, "validation"); return; }
    if (!dirty) return;
    saveBiodata(draft);
    setDraft({ ...normalizeBiodata(draft), nama: draft.nama.trim() });
    notify("Biodata diterapkan sementara pada pratinjau ini.", "success");
  }

  return {
    profile, summary: getBiodataSummary(biodata, today), draft, today, dirty, save,
    change: (key, value) => setDraft(old => ({ ...old, [key]: value })),
    cancel: () => setDraft(saved),
  };
}
