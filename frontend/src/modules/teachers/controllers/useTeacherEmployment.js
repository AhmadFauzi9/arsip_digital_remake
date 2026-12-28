"use client";
import { useState } from "react";
import { useMasterData } from "@/modules/master";
import { useSubjectTeachers, subjectAssignmentLabel } from "@/modules/subject-teachers";
import { useTeachers } from "./TeachersProvider";
import { useCoordinators } from "@/modules/coordinators/context";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { getJakartaDate } from "@/utils/identity";
import { teacherEmploymentStatus } from "@/utils/teacherEmployment";
import { planTeacherEmployment } from "../models/teacherEmployment";
import { usePreviewSession } from "@/modules/auth/context";
import { isAdminRole } from "@/utils/previewRoles";

export default function useTeacherEmployment(onSaved) {
  const store = useTeachers(), coordinators = useCoordinators(), notify = useFeedback();
  const { user } = usePreviewSession();
  const subjects = useSubjectTeachers(), master = useMasterData();
  const [draft, setDraft] = useState(null), [reviewing, setReviewing] = useState(false);
  const teacher = store.teachers.find(row => row.id === draft?.teacherId);
  function review(event) {
    event.preventDefault();
    const plan = planTeacherEmployment(teacher, draft.expectedStatus, draft, "Pratinjau");
    if (plan.issue) { notify(plan.issue, "validation"); return; }
    setReviewing(true);
  }
  function save() {
    const issue = store.changeEmploymentStatus(draft.teacherId, draft.expectedStatus, draft);
    if (issue) { setReviewing(false); notify(issue, "validation"); return; }
    setDraft(null); setReviewing(false);
    onSaved?.();
    notify("Status kepegawaian diperbarui. Status akun dan penugasan tetap.", "success");
  }
  return { draft, teacher, reviewing, review, save, today: getJakartaDate(),
    assignments: teacher ? [
      ...store.assignments.filter(row => row.teacherId === teacher.id).map(row => ({ year: row.year, label: `Wali ${row.className}` })),
      ...coordinators.assignments.filter(row => row.teacherId === teacher.id).map(row => ({ year: row.year, label: coordinators.roles.find(role => role.id === row.roleId)?.jabatan || "Jabatan" })),
      ...subjects.assignments.filter(row => row.teacherId === teacher.id).map(row => ({ year: row.year, label: subjectAssignmentLabel(row, master.classes, subjects.subjects) })),
    ] : [],
    open: row => { if (!isAdminRole(user?.role)) { notify("Status kepegawaian khusus Admin/Superuser.", "validation"); return; } setDraft({ teacherId: row.id, expectedStatus: teacherEmploymentStatus(row), status: teacherEmploymentStatus(row), date: getJakartaDate(), reason: "" }); setReviewing(false); },
    close: () => { setDraft(null); setReviewing(false); }, back: () => setReviewing(false),
    change: (key, value) => setDraft(old => ({ ...old, [key]: value })),
  };
}
