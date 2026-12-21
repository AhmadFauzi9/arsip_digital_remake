"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAccount } from "@/modules/account";
import { useTeachers } from "@/modules/teachers";
import { defaultPermissions, normalizePermissions } from "../models/permissions";

const AccessContext = createContext(null);

export function AccessProvider({ children }) {
  const { user } = useAccount();
  const { teachers } = useTeachers();
  const [records, setRecords] = useState({});
  const users = useMemo(() => [
    { id: `account:${user.id}`, name: user.nama, username: user.username, role: "Admin", locked: true, active: true, jobs: [], photo: user.photo_url },
    ...teachers.map(teacher => ({ id: `teacher:${teacher.id}`, name: teacher.nama, username: teacher.username, role: "Guru", locked: false, active: teacher.active, jobs: teacher.jabatans })),
  ], [user, teachers]);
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
    if (selected.locked) return "Admin memiliki akses penuh dan tidak dapat diubah melalui halaman ini.";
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
