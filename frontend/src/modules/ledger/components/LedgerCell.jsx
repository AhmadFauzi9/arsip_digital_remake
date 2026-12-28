"use client";
import { useState } from "react";
import ClearableInput from "@/components/ui/ClearableInput";

export default function LedgerCell({ value, label, onCommit, disabled, tooltip, ...props }) {
  const [draft, setDraft] = useState(null);
  function finish() { if (draft !== null && String(draft) !== String(value ?? "")) onCommit(draft); setDraft(null); }
  return <ClearableInput {...props} data-tooltip={tooltip || undefined} aria-label={label} value={draft ?? value ?? ""} disabled={disabled} onValueChange={setDraft} onBlur={finish} onKeyDown={event => { if (event.key === "Enter") { event.preventDefault(); event.currentTarget.blur(); } }} />;
}
