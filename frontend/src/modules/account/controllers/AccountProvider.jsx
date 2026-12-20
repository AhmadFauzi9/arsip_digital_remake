"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import useObjectUrl from "@/hooks/useObjectUrl";
import { INITIAL_PROFILE, INITIAL_ACTIVITY, createSecurityPreview } from "../models/account";

const AccountContext = createContext(null);

export function AccountProvider({ children }) {
  const [profile, setProfile] = useState(() => ({ ...INITIAL_PROFILE }));
  const [photo, setPhoto] = useState(null);
  const photoUrl = useObjectUrl(photo);
  const [activity, setActivity] = useState(() => [...INITIAL_ACTIVITY]);
  const [security, setSecurity] = useState(createSecurityPreview);
  const sequence = useRef(0);

  const recordActivity = useCallback(action => {
    const row = { id: `preview-${++sequence.current}`, time: new Date().toISOString(), action, result: "Simulasi frontend" };
    setActivity(rows => [row, ...rows].slice(0, 200));
  }, []);

  const saveProfile = useCallback((draft, selectedPhoto, remove, passwordChanged) => {
    setProfile(old => ({ ...old, nama: draft.nama.trim(), username: draft.username.trim(), email: draft.email.trim(), revision: old.revision + 1 }));
    if (selectedPhoto) setPhoto(selectedPhoto);
    else if (remove) setPhoto(null);
    recordActivity("PROFILE_UPDATED");
    if (passwordChanged) recordActivity("PASSWORD_CHANGED");
  }, [recordActivity]);

  const resetAccount = useCallback(() => {
    setProfile({ ...INITIAL_PROFILE }); setPhoto(null);
    setActivity([...INITIAL_ACTIVITY]); setSecurity(createSecurityPreview());
    sequence.current = 0;
  }, []);

  const user = useMemo(() => ({
    ...profile, name: profile.nama, display_name: profile.nama,
    has_photo: Boolean(photoUrl), photo_url: photoUrl,
  }), [profile, photoUrl]);

  return <AccountContext.Provider value={{
    profile: user, user, activity, security, setSecurity,
    saveProfile, recordActivity, resetAccount,
  }}>{children}</AccountContext.Provider>;
}

export function useAccount() {
  const value = useContext(AccountContext);
  if (!value) throw new Error("useAccount harus berada di dalam AccountProvider.");
  return value;
}
