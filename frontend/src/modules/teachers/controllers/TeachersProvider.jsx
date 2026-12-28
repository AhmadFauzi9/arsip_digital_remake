"use client";

import { createContext, useContext, useRef, useState } from "react";
import { useMasterData } from "@/modules/master";
import { upsertAssignmentRows, removeClassAssignmentRows } from "@/utils/assignments";
import { syncAssignmentJobs, validateAssignment, planAssignmentChanges } from "../models/teacherAssignment";
import { createTeacherExamples, normalizeTeacher, planTeacherEdits, validateTeacher } from "../models/teachers";
import { TEACHER_RESET_PASSWORD } from "../models/teachers";
import { planTeacherAccountStatus } from "../models/inactiveTeachers";
import { usePreviewSession } from "@/modules/auth/context";
import { isAdminRole } from "@/utils/previewRoles";
import { planTeacherEmployment } from "../models/teacherEmployment";

const TeachersContext = createContext(null);

export function TeachersProvider({ children }) {
  const [teachers, setTeachers] = useState(createTeacherExamples);
  const master = useMasterData();
  const { user } = usePreviewSession();
  const { assignments, upsertAssignment, removeClassAssignment, removeTeacherAssignments } = master;
  const sequence = useRef(teachers.length);
  function newTeacher(draft, id) {
    return { ...normalizeTeacher(draft), id, username: `guru${String(id).padStart(2, "0")}`, active: true, passwordPreview: "contoh123", employmentStatus: "Aktif" };
  }
  function saveTeacher(draft, id) {
    if (!isAdminRole(user?.role)) return "Perubahan guru khusus Admin/Superuser.";
    if (!teachers.some(row => row.id === id)) return "Guru tidak lagi tersedia.";
    const issue = validateTeacher(draft, teachers, id); if (issue) return issue;
    const data = normalizeTeacher(draft);
    if (assignments.some(row => row.teacherId === id)) data.jabatans = [...new Set([...data.jabatans, "Wali Kelas"])];
    if (id) setTeachers(rows => rows.map(row => row.id === id ? { ...row, ...data } : row));
    return "";
  }
  const patchTeacher = (id, patch) => setTeachers(rows => rows.map(row => row.id === id ? { ...row, ...patch } : row));
  function editTeachers(drafts) {
    if (!isAdminRole(user?.role)) return { issue: "Perubahan guru khusus Admin/Superuser." };
    const plan = planTeacherEdits(drafts, teachers);
    if (plan.issue) return plan;
    setTeachers(syncAssignmentJobs(plan.candidates, assignments));
    return {};
  }
  function prepareCreation(drafts) {
    if (!isAdminRole(user?.role)) return { issue: "Tambah guru khusus Admin/Superuser." };
    const created = [], seen = [...teachers];
    if (!drafts.length) return { issue: "Belum ada guru yang akan ditambahkan." };
    for (const [index, draft] of drafts.entries()) {
      const issue = validateTeacher(draft, seen);
      if (issue) return { issue };
      const teacher = newTeacher(draft, sequence.current + index + 1);
      created.push(teacher); seen.push(teacher);
    }
    return { created };
  }
  function commitCreation(created, initialWali) {
    sequence.current = Math.max(sequence.current, ...created.map(row => row.id));
    initialWali.forEach(upsertAssignment);
    setTeachers(rows => syncAssignmentJobs([...rows, ...created], [...assignments, ...initialWali]));
  }
  function saveAssignment(draft, options) {
    const issue = validateAssignment(draft, teachers, assignments, master, options);
    if (issue) return issue;
    const next = upsertAssignmentRows(assignments, draft);
    upsertAssignment(draft);
    setTeachers(rows => syncAssignmentJobs(rows, next));
    return "";
  }
  function deleteAssignment(year, className) {
    if (!assignments.some(row => row.year === year && row.className === className)) return "Penugasan tidak lagi tersedia.";
    const next = removeClassAssignmentRows(assignments, year, className);
    removeClassAssignment(year, className);
    setTeachers(rows => syncAssignmentJobs(rows, next));
    return "";
  }
  function deleteTeacher(id) {
    if (!isAdminRole(user?.role)) return "Penghapusan guru khusus Admin/Superuser.";
    const teacher = teachers.find(row => row.id === id);
    if (!teacher) return "Guru tidak lagi tersedia.";
    if (!teacher.active || teacher.accountStatusHistory?.length || teacher.employmentStatusHistory?.length || master.assignmentHistory.some(row => row.teacherId === id) || Object.values(master.teacherAssignmentReferences).some(ids => ids.includes(id))) return "Guru nonaktif atau yang memiliki riwayat tidak dapat dihapus. Gunakan pengelolaan status akun/kepegawaian agar identitas dan riwayat tetap tersimpan.";
    setTeachers(rows => rows.filter(row => row.id !== id));
    removeTeacherAssignments(id);
    return "";
  }
  function changeAssignments(year, changes) {
    const plan = planAssignmentChanges(year, changes, teachers, assignments, master);
    if (plan.issue) return plan.issue;
    master.changeAssignments(year, changes);
    setTeachers(rows => syncAssignmentJobs(rows, plan.next));
    return "";
  }
  function changeAccountStatus(id, expectedActive, draft) {
    if (!isAdminRole(user?.role)) return "Status akun guru hanya dapat diubah Admin/Superuser.";
    const plan = planTeacherAccountStatus(teachers.find(row => row.id === id), expectedActive, draft, user.username);
    if (plan.issue) return plan.issue;
    patchTeacher(id, plan.patch); return "";
  }
  function resetAccountPassword(id) {
    if (!isAdminRole(user?.role)) return "Reset sandi hanya tersedia untuk Admin/Superuser.";
    if (!teachers.some(row => row.id === id && row.active)) return "Pilih akun guru yang masih aktif.";
    patchTeacher(id, { passwordPreview: TEACHER_RESET_PASSWORD }); return "";
  }
  function changeEmploymentStatus(id, expectedStatus, draft) {
    if (!isAdminRole(user?.role)) return "Status kepegawaian hanya dapat diubah Admin/Superuser.";
    const plan = planTeacherEmployment(teachers.find(row => row.id === id), expectedStatus, draft, user.username);
    if (plan.issue) return plan.issue;
    patchTeacher(id, plan.patch); return "";
  }
  return <TeachersContext.Provider value={{ teachers, assignments, saveTeacher, editTeachers, deleteTeacher, prepareCreation, commitCreation, saveAssignment, deleteAssignment, changeAssignments, changeAccountStatus, resetAccountPassword, changeEmploymentStatus }}>{children}</TeachersContext.Provider>;
}

export function useTeachers() {
  const value = useContext(TeachersContext);
  if (!value) throw new Error("useTeachers harus berada di dalam TeachersProvider.");
  return value;
}
