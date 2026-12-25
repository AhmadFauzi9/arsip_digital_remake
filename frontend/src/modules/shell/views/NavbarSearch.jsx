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
  const { query, setQuery, pageSearch, open, setOpen, results, formRef, submit, mobileOpen, openMobile, close } = useNavbarSearch();
  const label = pageSearch?.label || "Cari halaman", placeholder = pageSearch?.placeholder || "Cari halaman atau menu...", title = pageSearch?.title || "Cari Halaman";
  return <>
    <button type="button" className="top-navbar-search-toggle" aria-label={pageSearch ? "Buka pencarian berkas siswa" : "Buka pencarian halaman"} data-ui-tooltip={title} onClick={openMobile}><Icon name="magnifying-glass" /></button>
    <form id="dashboard-navbar-search" ref={formRef} className="top-navbar-search"
    role="search" aria-label={pageSearch ? title : "Pencarian halaman"} onSubmit={submit}
    onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}>
    <ClearableInput type="search" aria-label={label} placeholder={placeholder}
      autoComplete="off" value={query} aria-controls={!pageSearch && open && query.trim() ? "navbar-search-results" : undefined}
      onValueChange={value => { setQuery(value); setOpen(true); }} onFocus={() => setOpen(true)} />
    {!pageSearch && open && query.trim() && <div id="navbar-search-results" className="navbar-search-results">
      <p className="navbar-search-hint">Halaman aplikasi · Pratinjau frontend</p>
      <SearchResults results={results} query={query} close={close} />
    </div>}
  </form>
    {mobileOpen && <FormDialog title={title} onClose={close} className="navbar-search-dialog"><form onSubmit={submit} role="search" aria-label={title}><label className="navbar-search-dialog-input ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label={label} placeholder={placeholder} autoComplete="off" value={query} onValueChange={setQuery} /></label>{!pageSearch && <SearchResults results={results} query={query} close={close} />}</form></FormDialog>}
  </>;
}
