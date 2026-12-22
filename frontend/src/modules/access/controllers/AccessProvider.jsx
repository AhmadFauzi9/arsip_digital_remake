"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAccount } from "@/modules/account";
import { useTeachers } from "@/modules/teachers";
import { defaultPermissions, normalizePermissions, permissionEditIssue } from "../models/permissions";
import { usePreviewSession } from "@/modules/auth/context";
import { isAdminRole, previewRoleLabel } from "@/utils/previewRoles";

const AccessContext = createContext(null);

export function AccessProvider({ children }) {
  const { user } = useAccount();
  const { accounts, user: sessionUser } = usePreviewSession();
  const { teachers } = useTeachers();
  const [records, setRecords] = useState({});
  const users = useMemo(() => [
    ...accounts.filter(account => isAdminRole(account.role)).map(account => ({ id:`account:${account.id}`, name:account.id===user.id?user.nama:account.nama, username:account.id===user.id?user.username:account.username, role:previewRoleLabel(account.role), roleKey:account.role, active:account.active, jobs:[], photo:account.id===user.id?user.photo_url:null })),
    ...teachers.map(teacher => ({ id: `teacher:${teacher.id}`, name: teacher.nama, username: teacher.username, role: "Guru", roleKey: "guru", active: teacher.active, jobs: teacher.jabatans })),
  ].map(target => {
    const lockReason = permissionEditIssue(sessionUser?.role, target.roleKey);
    return { ...target, locked: Boolean(lockReason), lockReason };
  }), [user, teachers, accounts, sessionUser?.role]);
  useEffect(() => {
    const valid = new Set(users.map(item => item.id));
    setRecords(old => Object.keys(old).some(id => !valid.has(id)) ? Object.fromEntries(Object.entries(old).filter(([id]) => valid.has(id))) : old);
  }, [users]);
  function permissionsFor(id) {
    const selected = users.find(item => item.id === id);
    return selected ? records[id] || defaultPermissions(selected) : [];
  }
  function savePermissions(id, values) {
    const selected = users.find(item => item.id === id);
    if (!selected) return "Pengguna tidak lagi tersedia. Pilih pengguna lain.";
    const issue = permissionEditIssue(sessionUser?.role, selected.roleKey);
    if (issue) return issue;
    setRecords(old => ({ ...old, [id]: normalizePermissions(values) }));
    return "";
  }
  return <AccessContext.Provider value={{ users, permissionsFor, savePermissions }}>{children}</AccessContext.Provider>;
}

export function useAccess() {
  const value = useContext(AccessContext);
  if (!value) throw new Error("useAccess harus berada di dalam AccessProvider.");
  return value;
}
