"use client";
import OutlineIcon from "@/components/ui/OutlineIcon";
import Avatar from "@/components/ui/Avatar";
import Breadcrumb from "@/components/ui/Breadcrumb";
import "@/styles/account.css";
import "@/styles/account-preview.css";
import { useEffect } from "react";
import { useToast } from "@/components/ui/ToastProvider";

export function AccountIcon({ kind = "profile", ...props }) {
  return <OutlineIcon name={kind === "history" ? "clock-rotate-left" : kind === "security" ? "shield-halved" : "user"} style={{ width: 20, height: 20 }} {...props} />;
}
export function AccountAvatar({ user }) {
  return <Avatar name={user.nama || user.username} src={user.has_photo ? user.photo_url : undefined}
    size={96} className="account-avatar account-initials" />;
}
export default function AccountLayout({ title, kind, children }) {
  const notify = useToast();
  useEffect(() => {
    notify("Pratinjau frontend: perubahan hanya disimpan sementara di memori. Gunakan data, password dan kode contoh; backend belum terhubung.", "info", "account-preview");
  }, [notify]);
  return <section className="account-page">
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><AccountIcon kind={kind} /></span>
      <div><h1>{title}</h1><Breadcrumb homeElement={{ label: "Beranda", href: "/home" }} /></div>
    </header>
    {children}
  </section>;
}
