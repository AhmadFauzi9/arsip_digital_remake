"use client";

import { useRef, useState } from "react";
import useObjectUrl from "@/hooks/useObjectUrl";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useAccount } from "./AccountProvider";
import { validatePhoto, validateAccountSettings } from "../models/account";

export default function useProfileController() {
  const notify = useFeedback();
  const setMessage = message => notify(message, "success");
  const { profile, saveAccountSettings } = useAccount();
  const [draft, setDraft] = useState(() => ({ username: profile.username, email: profile.email }));
  const [photo, setPhoto] = useState(null);
  const preview = useObjectUrl(photo);
  const [remove, setRemove] = useState(false);
  const [password, setPassword] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const setError = message => notify(message, "validation");
  const inputRef = useRef(null);
  const change = (key, value) => setDraft(old => ({ ...old, [key]: value }));
  const dirty = Boolean(photo || remove || password || next || confirm) ||
    ["username", "email"].some(key => draft[key] !== profile[key]);

  function clearSensitive() {
    setPassword(""); setNext(""); setConfirm("");
    setPhoto(null); setRemove(false);
    if (inputRef.current) inputRef.current.value = "";
  }
  function cancel() {
    setDraft({ username: profile.username, email: profile.email }); clearSensitive(); setError(""); setMessage("");
  }
  function selectPhoto(event) {
    const file = event.target.files?.[0] || null;
    const issue = validatePhoto(file);
    if (issue) { setError(issue); event.target.value = ""; return; }
    setError(""); setPhoto(file); setRemove(false);
  }
  function save(event) {
    event.preventDefault(); setError("");
    const issue = validateAccountSettings({ profile, draft, password, next, confirm });
    if (issue) { setError(issue); return; }
    if (!dirty) { notify("Belum ada perubahan untuk disimpan.", "info"); return; }
    saveAccountSettings(draft, photo, remove, Boolean(next));
    setDraft(old => ({ ...old, username: old.username.trim(), email: old.email.trim() }));
    clearSensitive();
    setMessage("Pengaturan akun diperbarui pada pratinjau.");
  }
  return {
    profile, draft, photo, preview, remove, password, next, confirm,
    setPassword, setNext, setConfirm,
    disabled: false, dirty, noticeType: "info", busy: false,
    change, save, cancel, selectPhoto, inputRef,
    removePhoto() { setPhoto(null); setRemove(true); if (inputRef.current) inputRef.current.value = ""; },
  };
}
