"use client";
import ClearableInput from "@/components/ui/ClearableInput";

import Link from "next/link";
import useNavbarSearch from "../controllers/useNavbarSearch";

export default function NavbarSearch() {
  const { query, setQuery, open, setOpen, results, formRef, submit } = useNavbarSearch();
  return <form id="dashboard-navbar-search" ref={formRef} className="top-navbar-search"
    role="search" aria-label="Pencarian halaman" onSubmit={submit}
    onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
    <ClearableInput type="search" aria-label="Cari halaman" placeholder="Cari halaman atau menu..."
      autoComplete="off" value={query} aria-controls={open && query.trim() ? "navbar-search-results" : undefined}
      onValueChange={value => { setQuery(value); setOpen(true); }} onFocus={() => setOpen(true)} />
    {open && query.trim() && <div id="navbar-search-results" className="navbar-search-results">
      <p className="navbar-search-hint">Halaman aplikasi · Pratinjau frontend</p>
      {results.length ? <ul>{results.map(page => <li key={page.href}>
        <Link href={page.href} onClick={() => setOpen(false)}>{page.label}</Link>
      </li>)}</ul> : <p className="navbar-search-empty" role="status">Halaman tidak ditemukan.</p>}
    </div>}
  </form>;
}
