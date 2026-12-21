"use client";

import { useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useTeachers } from "./TeachersProvider";
import { TEACHER_RESET_PASSWORD } from "../models/teachers";

export default function useTeacherAccountActions() {
  const { teachers, patchTeacher } = useTeachers(), notify = useFeedback();
  const [visiblePasswords, setVisiblePasswords] = useState([]);
  function confirmAccountAction(kind, teacher) {
    const current = teachers.find(item => item.id === teacher?.id);
    if (!current) { notify("Akun guru tidak lagi tersedia.", "validation"); return false; }
    if (kind === "password") {
      patchTeacher(current.id, { passwordPreview: TEACHER_RESET_PASSWORD });
      setVisiblePasswords(old => [...new Set([...old, current.id])]);
      notify("Sandi contoh berhasil direset.", "success");
    } else if (kind === "status") {
      patchTeacher(current.id, { active: !current.active });
      notify("Status akun contoh diperbarui.", "success");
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
