"use client";

import { useState } from "react";
import { useToast } from "@/components/ui/ToastProvider";
import { useAccount } from "./AccountProvider";

export default function useSecurityController() {
  const notify = useToast();
  const setMessage = message => notify(message);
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
      setMessage("Pratinjau langkah konfirmasi. QR dan kunci Authenticator nyata belum dibuat.");
    } else if (mode.includes("authenticator") && mode.endsWith("confirm")) {
      updateRecovery({ authenticator_aktif: true, kode_cadangan_aktif: true });
      setBackup("CONTOH-KODE-CADANGAN-TIDAK-BERLAKU");
      close(); recordActivity("AUTHENTICATOR_ENABLED");
      setMessage("Simulasi selesai. Authenticator akun nyata belum diaktifkan.");
    } else if (mode === "email") {
      setMode("email-confirm"); recordActivity("EMAIL_VERIFICATION_REQUESTED");
      setMessage("Simulasi permintaan kode; tidak ada email terkirim. Gunakan enam digit contoh untuk langkah berikutnya.");
    } else if (mode === "email-confirm") {
      updateRecovery({ email_terverifikasi: true });
      close(); recordActivity("RECOVERY_EMAIL_VERIFIED");
      setMessage("Simulasi verifikasi selesai. Alamat email belum diverifikasi oleh server.");
    } else if (mode === "backup") {
      setBackup("CONTOH-KODE-CADANGAN-BARU-TIDAK-BERLAKU");
      updateRecovery({ kode_cadangan_aktif: true });
      close(); recordActivity("BACKUP_RENEWED");
      setMessage("Kode di bawah hanya contoh tampilan dan tidak dapat memulihkan akun.");
    } else if (mode === "sessions") {
      setSecurity(old => ({ ...old, sessions: old.sessions.filter(session => session.current) }));
      close(); recordActivity("OTHER_SESSIONS_REVOKED");
      setMessage("Sesi contoh lain dihapus dari tampilan. Tidak ada sesi nyata yang dicabut.");
    }
    form.reset();
  }
  return { data, mode, setup, backup, setBackup, open, close, submit,
    busy: false, disabled: false, error: "" };
}
