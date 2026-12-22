"use client";
import { useState } from "react";
import { usePreviewSession } from "@/modules/auth/context";
import { useStudentRecords } from "./StudentRecordsProvider";
import { useMasterData } from "@/modules/master";
import { useFeedback } from "@/components/ui/FeedbackProvider";

export default function useStudentAccount() {
  const session = usePreviewSession(), { students, fieldRules } = useStudentRecords(), master = useMasterData(), notify = useFeedback();
  const student = students.find(row => row.id === session.user?.studentId);
  const [draft, setDraft] = useState(() => ({ username: session.user?.username || "", password: "", next: "", confirm: "" }));
  const [section, setSection] = useState("identitas");
  function save(event) {
    event.preventDefault();
    if (draft.username === session.user.username && !draft.next) { notify("Belum ada perubahan untuk disimpan.", "info"); return; }
    const issue = session.saveStudentCredentials(draft);
    if (issue) { notify(issue, "validation"); return; }
    setDraft({ username: draft.username.trim(), password: "", next: "", confirm: "" });
    notify("Akun siswa diperbarui. Gunakan kredensial baru untuk login pratinjau.", "success");
  }
  return { student, master, fieldRules, draft, section, setSection, save, change: (key, value) => setDraft(old => ({ ...old, [key]: value })) };
}
