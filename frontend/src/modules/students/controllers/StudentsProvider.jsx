"use client";
import { createContext, useContext, useEffect } from "react";
import { useMasterData } from "@/modules/master";
import { usePreviewSession } from "@/modules/auth/context";
import { isAdminRole } from "@/utils/previewRoles";
import { normalizeStudent, normalizeStudentFieldRules, validateStudent } from "../models/students";
import { createStudentAccount, STUDENT_RESET_PASSWORD } from "../models/studentAccounts";
import { useStudentRecords } from "./StudentRecordsProvider";

const Context = createContext(null);
export function StudentsProvider({ children }) {
  const master = useMasterData(), { user, accounts } = usePreviewSession();
  const { registerYearReferences } = master;
  const { students, setStudents, nextStudentId, fieldRules, setFieldRules } = useStudentRecords();
  useEffect(() => registerYearReferences("students", students.map(row => row.tahun_masuk).filter(Boolean)), [students, registerYearReferences]);
  function saveBatch(drafts) {
    if (!isAdminRole(user?.role)) return { message: "Hanya Admin/Superuser yang dapat mengubah Data Siswa." };
    const ids = drafts.map(row => row.id).filter(Boolean);
    if (ids.some(id => !students.some(row => row.id === id))) return { message: "Siswa tidak lagi tersedia." };
    const seen = students.filter(row => !ids.includes(row.id)), normalized = drafts.map(normalizeStudent);
    for (const [index, row] of normalized.entries()) {
      const issue = validateStudent(row, seen, { ...master, fieldRules });
      if (issue) return { ...issue, index, message: `${row.nama || `Siswa ${index + 1}`}: ${issue.message}` };
      seen.push({ ...row, id: row.id || `batch-${index}` });
    }
    const usernames = accounts.map(account => account.username);
    const saved = normalized.map(row => {
      const previous = students.find(item => item.id === row.id);
      const account = previous ? { username: previous.username, passwordPreview: previous.passwordPreview, active: previous.active } : createStudentAccount(row, usernames);
      usernames.push(account.username);
      return { ...row, ...account, id: row.id || nextStudentId() };
    });
    setStudents(rows => [...rows.filter(row => !ids.includes(row.id)), ...saved]);
    return null;
  }
  function remove(ids) {
    if (!isAdminRole(user?.role)) return "Hanya Admin/Superuser yang dapat menghapus Data Siswa.";
    if (!ids.length || ids.some(id => !students.some(row => row.id === id))) return "Pilih siswa yang masih tersedia.";
    setStudents(rows => rows.filter(row => !ids.includes(row.id))); return "";
  }
  function manageAccount(id, action) {
    if (!isAdminRole(user?.role)) return "Hanya Admin/Superuser yang dapat mengelola akun siswa.";
    if (!students.some(row => row.id === id)) return "Siswa tidak lagi tersedia.";
    if (!["password", "status"].includes(action)) return "Aksi akun tidak tersedia.";
    setStudents(rows => rows.map(row => row.id === id ? { ...row, ...(action === "password" ? { passwordPreview: STUDENT_RESET_PASSWORD } : { active: !row.active }) } : row));
    return "";
  }
  function saveFieldRules(draft) {
    if (!isAdminRole(user?.role)) return "Hanya Admin/Superuser yang dapat mengatur Master Data Siswa.";
    setFieldRules(normalizeStudentFieldRules(draft)); return "";
  }
  return <Context.Provider value={{ students, saveBatch, remove, manageAccount, fieldRules, saveFieldRules }}>{children}</Context.Provider>;
}
export function useStudents() {
  const value = useContext(Context);
  if (!value) throw new Error("useStudents memerlukan StudentsProvider.");
  return value;
}
