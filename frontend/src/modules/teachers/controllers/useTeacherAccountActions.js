"use client";

import { useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useTeachers } from "./TeachersProvider";

export default function useTeacherAccountActions() {
  const { teachers, changeAccountStatus, resetAccountPassword } = useTeachers(), notify = useFeedback();
  const [visiblePasswords, setVisiblePasswords] = useState([]);
  function confirmAccountAction(kind, teacher, draft) {
    const current = teachers.find(item => item.id === teacher?.id);
    if (!current) { notify("Akun guru tidak lagi tersedia.", "validation"); return false; }
    if (kind === "password") {
      const issue = resetAccountPassword(current.id);
      if (issue) { notify(issue, "validation"); return false; }
      setVisiblePasswords(old => [...new Set([...old, current.id])]);
      notify("Sandi contoh berhasil direset.", "success");
    } else if (kind === "status") {
      const issue = changeAccountStatus(current.id, teacher.active, draft);
      if (issue) { notify(issue, "validation"); return false; }
      setVisiblePasswords(old => old.filter(id => id !== current.id));
      notify(current.active ? "Akun dinonaktifkan. Guru tersedia di Guru Nonaktif." : "Akun diaktifkan kembali. Sandi contoh direset; lihat di Data Guru.", "success");
    } else return false;
    return true;
  }
  return {
    isPasswordVisible: id => visiblePasswords.includes(id),
    togglePassword: id => setVisiblePasswords(old => old.includes(id) ? old.filter(value => value !== id) : [...old, id]),
    forgetPassword: id => setVisiblePasswords(old => old.filter(value => value !== id)),
    confirmAccountAction,
  };
}
