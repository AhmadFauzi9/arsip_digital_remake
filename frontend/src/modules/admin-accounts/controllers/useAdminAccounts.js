"use client";
import { useState } from "react";
import { usePreviewSession } from "@/modules/auth/context";
import { useFeedback } from "@/components/ui/FeedbackProvider";

export default function useAdminAccounts() {
  const session = usePreviewSession(), notify = useFeedback();
  const [query, setQuery] = useState(""), [pageSize, setPageSize] = useState(10), [page, setPage] = useState(1), [dialog, setDialog] = useState(null), [draft, setDraft] = useState(null);
  const rows = session.accounts.filter(row => row.role === "admin" && `${row.nama} ${row.username}`.toLowerCase().includes(query.trim().toLowerCase()));
  const pages = Math.max(1, Math.ceil(rows.length / pageSize)), currentPage = Math.min(page, pages), start = (currentPage - 1) * pageSize;
  function open(kind, row) {
    setDialog({ kind, row });
    setDraft(row ? { nama: row.nama, username: row.username, password: "", active: row.active } : { nama:"", username:"", password:"", active:true });
  }
  function save(event) {
    event.preventDefault();
    const issue = session.saveAdmin(draft, dialog.row?.id);
    if (issue) return notify(issue, "validation");
    setDialog(null); notify("Akun admin dummy berhasil disimpan.", "success");
  }
  function confirm() {
    const issue = session.changeAdmin(dialog.row.id, dialog.kind);
    if (issue) return notify(issue, "validation");
    setDialog(null); notify(dialog.kind === "delete" ? "Akun admin dummy dihapus." : "Status akun admin dummy diperbarui.", "success");
  }
  return { ...session, query, pageSize, pages, currentPage, start, total:rows.length, shown:rows.slice(start,start+pageSize), dialog, draft, open, save, confirm,
    change:(key,value)=>setDraft(old=>({...old,[key]:value})), close:()=>setDialog(null), setPage,
    setQuery:value=>{setQuery(value);setPage(1);}, setPageSize:value=>{setPageSize(Number(value));setPage(1);},
  };
}
