"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { searchPages } from "../models/search";
import { useShell } from "./ShellProvider";

export default function useNavbarSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const formRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();
  const notify = useFeedback();
  const { role } = useShell();
  const results = searchPages(query, role);

  useEffect(() => { setOpen(false); setMobileOpen(false); setQuery(""); }, [pathname]);
  useEffect(() => {
    const close = event => { if (!formRef.current?.contains(event.target)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  function submit(event) {
    event.preventDefault();
    if (!query.trim()) return;
    if (results.length) { router.push(results[0].href); setOpen(false); setMobileOpen(false); }
    else notify("Halaman tidak ditemukan. Pencarian data siswa dan dokumen belum tersedia pada pratinjau ini.");
  }

  return { query, setQuery, open, setOpen, results, formRef, submit, mobileOpen, openMobile: () => setMobileOpen(true), close: () => { setOpen(false); setMobileOpen(false); } };
}
