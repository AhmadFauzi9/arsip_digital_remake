"use client";

import { useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useAccount } from "./AccountProvider";

export default function useSecurityController() {
  const notify = useFeedback();
  const setMessage = (message, type = "info") => notify(message, type);
  const { security: data, setSecurity, recordActivity } = useAccount();
  const [mode, setMode] = useState("");
  const [setup, setSetup] = useState(null);
  const [backup, setBackup] = useState("");
  function open(value) { setMode(value); setSetup(null); setBackup(""); setMessage(""); }
  function close() { setMode(""); setSetup(null); }
  const updateRecovery = patch => setSecurity(old => ({ ...old, recovery: { ...old.recovery, ...patch } }));

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (mode === "authenticator" || mode === "authenticator-rotate") {
      setSetup({ kunci: "CONTOH-TIDAK-BERLAKU-SEBAGAI-KUNCI" });
      setMode(mode === "authenticator" ? "authenticator-confirm" : "authenticator-rotate-confirm");
      if (mode === "authenticator-rotate") recordActivity("AUTHENTICATOR_ROTATION_STARTED");
      setMessage("Langkah konfirmasi siap. Gunakan kode contoh.");
    } else if (mode.includes("authenticator") && mode.endsWith("confirm")) {
      updateRecovery({ authenticator_aktif: true, kode_cadangan_aktif: true });
      setBackup("CONTOH-KODE-CADANGAN-TIDAK-BERLAKU");
      close(); recordActivity("AUTHENTICATOR_ENABLED");
      setMessage("Simulasi Authenticator selesai.", "success");
    } else if (mode === "email") {
      setMode("email-confirm"); recordActivity("EMAIL_VERIFICATION_REQUESTED");
      setMessage("Kode email contoh diminta; tidak ada email terkirim.");
    } else if (mode === "email-confirm") {
      updateRecovery({ email_terverifikasi: true });
      close(); recordActivity("RECOVERY_EMAIL_VERIFIED");
      setMessage("Simulasi verifikasi email selesai.", "success");
    } else if (mode === "backup") {
      setBackup("CONTOH-KODE-CADANGAN-BARU-TIDAK-BERLAKU");
      updateRecovery({ kode_cadangan_aktif: true });
      close(); recordActivity("BACKUP_RENEWED");
      setMessage("Kode cadangan contoh diperbarui.", "success");
    } else if (mode === "sessions") {
      setSecurity(old => ({ ...old, sessions: old.sessions.filter(session => session.current) }));
      close(); recordActivity("OTHER_SESSIONS_REVOKED");
      setMessage("Sesi contoh lain dihapus dari tampilan.", "success");
    }
    form.reset();
  }
  return { data, mode, setup, backup, setBackup, open, close, submit,
    busy: false, disabled: false, error: "" };
}
