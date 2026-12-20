"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useToast } from "@/components/ui/ToastProvider";
import { searchPages } from "../models/search";

export default function useNavbarSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const formRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();
  const notify = useToast();
  const results = searchPages(query);

  useEffect(() => { setOpen(false); setQuery(""); }, [pathname]);
  useEffect(() => {
    const close = event => { if (!formRef.current?.contains(event.target)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  function submit(event) {
    event.preventDefault();
    if (!query.trim()) return;
    if (results.length) { router.push(results[0].href); setOpen(false); }
    else notify("Halaman tidak ditemukan. Pencarian data siswa dan dokumen belum tersedia pada pratinjau ini.");
  }

  return { query, setQuery, open, setOpen, results, formRef, submit };
}
