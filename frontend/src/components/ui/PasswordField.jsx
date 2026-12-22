"use client";
import { useState } from "react";
import ClearableInput from "./ClearableInput";
import Icon from "./Icon";
import "@/styles/components/password-field.css";

export default function PasswordField({ label, value, onValueChange, disabled, className = "" }) {
  const [show, setShow] = useState(false);
  return <label className={className}>{label}<span className="ui-password-field"><ClearableInput clearOffset={34} aria-label={label} className="account-input" type={show ? "text" : "password"} autoComplete={label === "Password Saat Ini" ? "current-password" : "new-password"} value={value} onValueChange={onValueChange} disabled={disabled} /><button type="button" className="ui-password-eye" disabled={disabled} data-ui-tooltip={show ? "Sembunyikan" : "Lihat"} aria-label={`${show ? "Sembunyikan" : "Tampilkan"} ${label}`} onClick={() => setShow(previous => !previous)}><Icon name={show ? "eye-slash" : "eye"} style={{ width: 16, height: 16 }} /></button></span></label>;
}
