"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import useObjectUrl from "@/hooks/useObjectUrl";
import { INITIAL_PROFILE, INITIAL_ACTIVITY, createSecurityPreview } from "../models/account";
import { INITIAL_BIODATA, normalizeBiodata } from "../models/biodata";
import { usePreviewSession } from "@/modules/auth/context";
import { useStudentRecords } from "@/modules/students/context";

const AccountContext = createContext(null);

export function AccountProvider({ children }) {
  const { user: preview } = usePreviewSession();
  const { students } = useStudentRecords();
  const student = students.find(row => row.id === preview.studentId);
  const studentPhotoUrl = useObjectUrl(student?.foto_siswa || null);
  const [profile, setProfile] = useState(() => ({ ...INITIAL_PROFILE, id: preview.id, nama: preview.nama, username: preview.username, email: preview.email, role: preview.role, guru: preview.teacherId ? { id: preview.teacherId } : null }));
  const [photo, setPhoto] = useState(null);
  const [biodata, setBiodata] = useState(() => ({ ...INITIAL_BIODATA }));
  const photoUrl = useObjectUrl(photo);
  const [activity, setActivity] = useState(() => [...INITIAL_ACTIVITY]);
  const [security, setSecurity] = useState(createSecurityPreview);
  const sequence = useRef(0);

  const recordActivity = useCallback(action => {
    const row = { id: `preview-${++sequence.current}`, time: new Date().toISOString(), action, result: "Simulasi frontend" };
    setActivity(rows => [row, ...rows].slice(0, 200));
  }, []);

  const saveAccountSettings = useCallback((draft, selectedPhoto, remove, passwordChanged) => {
    setProfile(old => ({ ...old, username: draft.username.trim(), email: draft.email.trim(), revision: old.revision + 1 }));
    if (selectedPhoto) setPhoto(selectedPhoto);
    else if (remove) setPhoto(null);
    recordActivity("PROFILE_UPDATED");
    if (passwordChanged) recordActivity("PASSWORD_CHANGED");
  }, [recordActivity]);

  const saveBiodata = useCallback(draft => {
    setBiodata(normalizeBiodata(draft));
    setProfile(old => ({ ...old, nama: draft.nama.trim(), revision: old.revision + 1 }));
    recordActivity("BIODATA_UPDATED");
  }, [recordActivity]);

  const resetAccount = useCallback(() => {
    setProfile(old => ({ ...old, revision: 0 })); setPhoto(null);
    setBiodata({ ...INITIAL_BIODATA });
    setActivity([...INITIAL_ACTIVITY]); setSecurity(createSecurityPreview());
    sequence.current = 0;
  }, []);

  const user = useMemo(() => {
    const current = preview.role === "siswa" ? { ...profile, nama: preview.nama, username: preview.username, email: preview.email } : profile;
    const image = preview.role === "siswa" ? studentPhotoUrl : photoUrl;
    return { ...current, name: current.nama, display_name: current.nama, has_photo: Boolean(image), photo_url: image };
  }, [profile, photoUrl, preview, studentPhotoUrl]);

  return <AccountContext.Provider value={{
    profile: user, user, activity, security, setSecurity,
    biodata, saveBiodata, saveAccountSettings, recordActivity, resetAccount,
  }}>{children}</AccountContext.Provider>;
}

export function useAccount() {
  const value = useContext(AccountContext);
  if (!value) throw new Error("useAccount harus berada di dalam AccountProvider.");
  return value;
}
