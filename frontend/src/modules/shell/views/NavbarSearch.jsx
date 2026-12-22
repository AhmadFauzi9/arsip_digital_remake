"use client";
import ClearableInput from "@/components/ui/ClearableInput";
import FormDialog from "@/components/ui/FormDialog";
import Icon from "@/components/ui/Icon";

import Link from "next/link";
import useNavbarSearch from "../controllers/useNavbarSearch";

function SearchResults({ results, query, close }) {
  return <>
    {results.length ? <ul>{results.map(page => <li key={page.href}><Link href={page.href} onClick={close}>{page.label}</Link></li>)}</ul> : <p className="navbar-search-empty" role="status">{query.trim() ? "Halaman tidak ditemukan." : "Ketik nama halaman atau menu yang ingin dibuka."}</p>}
  </>;
}

export default function NavbarSearch() {
  const { query, setQuery, open, setOpen, results, formRef, submit, mobileOpen, openMobile, close } = useNavbarSearch();
  return <>
    <button type="button" className="top-navbar-search-toggle" aria-label="Buka pencarian halaman" data-ui-tooltip="Cari halaman" onClick={openMobile}><Icon name="magnifying-glass" /></button>
    <form id="dashboard-navbar-search" ref={formRef} className="top-navbar-search"
    role="search" aria-label="Pencarian halaman" onSubmit={submit}
    onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
    <ClearableInput type="search" aria-label="Cari halaman" placeholder="Cari halaman atau menu..."
      autoComplete="off" value={query} aria-controls={open && query.trim() ? "navbar-search-results" : undefined}
      onValueChange={value => { setQuery(value); setOpen(true); }} onFocus={() => setOpen(true)} />
    {open && query.trim() && <div id="navbar-search-results" className="navbar-search-results">
      <p className="navbar-search-hint">Halaman aplikasi · Pratinjau frontend</p>
      <SearchResults results={results} query={query} close={close} />
    </div>}
  </form>
    {mobileOpen && <FormDialog title="Cari Halaman" onClose={close} className="navbar-search-dialog"><form onSubmit={submit} role="search" aria-label="Pencarian halaman ponsel"><label className="navbar-search-dialog-input ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari halaman" placeholder="Cari halaman atau menu..." autoComplete="off" value={query} onValueChange={setQuery} /></label><SearchResults results={results} query={query} close={close} /></form></FormDialog>}
  </>;
}
