"use client";
import { useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { usePreviewSession } from "@/modules/auth/context";
import { isAdminRole } from "@/utils/previewRoles";
import { useStudents } from "./StudentsProvider";
import { createStudentFieldRules, STUDENT_PHOTOS, STUDENT_SECTIONS } from "../models/students";

export default function useStudentFieldRules() {
  const store = useStudents(), notify = useFeedback(), { user } = usePreviewSession();
  const [draft, setDraft] = useState(() => ({ ...store.fieldRules })), [query, setQuery] = useState(""), [category, setCategory] = useState("");
  const dirty = Object.keys(draft).some(key => draft[key] !== store.fieldRules[key]);
  const groups = STUDENT_SECTIONS.filter(section => !category || section.id === category).map(section => ({ ...section,
    fields: (section.id === "foto" ? STUDENT_PHOTOS : section.fields).filter(field => field.label.toLocaleLowerCase("id-ID").includes(query.trim().toLocaleLowerCase("id-ID"))),
  })).filter(section => section.fields.length);
  function save(event) {
    event.preventDefault();
    const issue = store.saveFieldRules(draft);
    if (issue) { notify(issue, "validation"); return; }
    notify("Aturan wajib/opsional biodata siswa disimpan sementara.", "success");
  }
  return { allowed: isAdminRole(user?.role), draft, query, category, groups, dirty, save, setQuery, setCategory,
    requiredCount: Object.values(draft).filter(Boolean).length, total: Object.keys(draft).length,
    toggle: key => setDraft(previous => ({ ...previous, [key]: !previous[key] })),
    cancel: () => setDraft({ ...store.fieldRules }), defaults: () => setDraft(createStudentFieldRules()),
  };
}
