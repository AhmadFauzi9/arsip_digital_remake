"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { PREVIEW_ACCOUNTS } from "@/data/preview-accounts";
import { isSuperRole } from "@/utils/previewRoles";
import { validateAdminAccount, validateStudentAccountChange } from "../models/previewAccounts";
import { useStudentRecords, studentLoginAccount } from "@/modules/students/context";

const Context = createContext(null), SESSION_KEY = "arsip-preview-account";
export function PreviewSessionProvider({ children }) {
  const [staffAccounts, setAccounts] = useState(() => PREVIEW_ACCOUNTS.filter(row => row.role !== "siswa").map(row => ({ ...row })));
  const { students, setStudents } = useStudentRecords();
  const accounts = [...staffAccounts, ...students.map(studentLoginAccount)];
  const [accountId, setAccountId] = useState(null), [ready, setReady] = useState(false), sequence = useRef(0);
  useEffect(() => {
    try { setAccountId(sessionStorage.getItem(SESSION_KEY)); } catch {}
    setReady(true);
  }, []);
  const user = accounts.find(row => row.id === accountId && row.active) || null;
  function setSession(id) {
    setAccountId(id);
    try { if (id) sessionStorage.setItem(SESSION_KEY, id); else sessionStorage.removeItem(SESSION_KEY); } catch {}
  }
  function signIn(username, password) {
    const account = accounts.find(row => row.username.toLowerCase() === username.trim().toLowerCase() || row.email.toLowerCase() === username.trim().toLowerCase());
    if (!account || account.password !== password || !account.active) return "Username/email atau sandi dummy tidak sesuai, atau akun nonaktif.";
    setSession(account.id); return "";
  }
  const managementIssue = () => !isSuperRole(user?.role) ? "Daftar Akun Admin hanya tersedia untuk superuser/superadmin." : "";
  function saveAdmin(draft, id) {
    const issue = managementIssue() || (id && !accounts.some(row => row.id === id && row.role === "admin") ? "Akun admin tidak tersedia." : "") || validateAdminAccount(draft, accounts, id);
    if (issue) return issue;
    const data = { nama: draft.nama.trim(), username: draft.username.trim(), email: `${draft.username.trim()}@example.test`, role: "admin", active: draft.active };
    if (id) setAccounts(rows => rows.map(row => row.id === id ? { ...row, ...data, password: draft.password || row.password } : row));
    else setAccounts(rows => [...rows, { ...data, id: `demo-admin-new-${++sequence.current}`, password: draft.password }]);
    return "";
  }
  function changeAdmin(id, action) {
    const issue = managementIssue(), account = accounts.find(row => row.id === id && row.role === "admin");
    if (issue || !account) return issue || "Akun admin tidak tersedia.";
    setAccounts(rows => action === "delete" ? rows.filter(row => row.id !== id) : rows.map(row => row.id === id ? { ...row, active: !row.active } : row));
    return "";
  }
  function saveStudentCredentials(draft) {
    if (user?.role !== "siswa" || !user.studentId) return "Akun siswa tidak tersedia.";
    const issue = validateStudentAccountChange(draft, user, accounts);
    if (issue) return issue;
    setStudents(rows => rows.map(row => row.id === user.studentId ? { ...row, username: draft.username.trim(), passwordPreview: draft.next || row.passwordPreview } : row));
    return "";
  }
  return <Context.Provider value={{ user, ready, accounts, signIn, signOut: () => setSession(null), saveAdmin, changeAdmin, saveStudentCredentials }}>{children}</Context.Provider>;
}
export function usePreviewSession() {
  const context = useContext(Context);
  if (!context) throw new Error("usePreviewSession memerlukan PreviewSessionProvider.");
  return context;
}
