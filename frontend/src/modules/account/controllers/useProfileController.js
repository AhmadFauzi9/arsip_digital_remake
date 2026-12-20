"use client";

import { useRef, useState } from "react";
import useObjectUrl from "@/hooks/useObjectUrl";
import { useToast } from "@/components/ui/ToastProvider";
import { useAccount } from "./AccountProvider";
import { validatePhoto, validateProfile } from "../models/account";

export default function useProfileController() {
  const notify = useToast();
  const setMessage = message => notify(message);
  const { profile, saveProfile } = useAccount();
  const [draft, setDraft] = useState(() => ({ ...profile }));
  const [photo, setPhoto] = useState(null);
  const preview = useObjectUrl(photo);
  const [remove, setRemove] = useState(false);
  const [password, setPassword] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const setError = message => notify(message, "error");
  const inputRef = useRef(null);
  const change = (key, value) => setDraft(old => ({ ...old, [key]: value }));
  const dirty = Boolean(photo || remove || password || next || confirm) ||
    ["nama", "username", "email"].some(key => draft[key] !== profile[key]);

  function clearSensitive() {
    setPassword(""); setNext(""); setConfirm("");
    setPhoto(null); setRemove(false);
    if (inputRef.current) inputRef.current.value = "";
  }
  function cancel() {
    setDraft({ ...profile }); clearSensitive(); setError(""); setMessage("");
  }
  function selectPhoto(event) {
    const file = event.target.files?.[0] || null;
    const issue = validatePhoto(file);
    if (issue) { setError(issue); event.target.value = ""; return; }
    setError(""); setPhoto(file); setRemove(false);
  }
  function save(event) {
    event.preventDefault(); setError("");
    const issue = validateProfile({ profile, draft, password, next, confirm });
    if (issue) { setError(issue); return; }
    if (!dirty) { setMessage("Belum ada perubahan untuk disimpan."); return; }
    saveProfile(draft, photo, remove, Boolean(next));
    setDraft(old => ({ ...old, nama: old.nama.trim(), username: old.username.trim(), email: old.email.trim() }));
    clearSensitive();
    setMessage("Perubahan profil diterapkan sementara pada pratinjau ini. Password tidak disimpan atau diubah pada akun nyata.");
  }
  return {
    profile, draft, photo, preview, remove, password, next, confirm,
    setPassword, setNext, setConfirm,
    disabled: false, dirty, noticeType: "info", busy: false,
    change, save, cancel, selectPhoto, inputRef,
    removePhoto() { setPhoto(null); setRemove(true); if (inputRef.current) inputRef.current.value = ""; },
  };
}
