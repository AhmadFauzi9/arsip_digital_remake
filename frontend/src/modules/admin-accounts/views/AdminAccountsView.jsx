"use client";
import { MENU_ICONS } from "@/utils/menuIcons";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ClearableInput from "@/components/ui/ClearableInput";
import Icon from "@/components/ui/Icon";
import InfoHint from "@/components/ui/InfoHint";
import PageAddButton from "@/components/ui/PageAddButton";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";
import RowActionMenu from "@/components/ui/RowActionMenu";
import { isSuperRole } from "@/utils/previewRoles";
import useAdminAccounts from "../controllers/useAdminAccounts";
import AdminAccountDialog from "../components/AdminAccountDialog";
import "@/styles/master-data.css";
import "@/styles/admin-accounts.css";

const PAGE_SIZES = [5,10,25,50];

export default function AdminAccountsView() {
  const state=useAdminAccounts();
  if (!isSuperRole(state.user?.role)) return <section className="data-card"><h1>Halaman khusus Superuser</h1><p className="data-note">Daftar Akun Admin hanya tersedia pada portal superuser/superadmin.</p><Link href="/home" className="data-secondary">Kembali ke Dashboard</Link></section>;
  return <section className="master-data-page">
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon src={MENU_ICONS.identity} /></span><div><div className="page-heading-title-row"><h1>Daftar Akun Admin</h1><span className="page-heading-category">Superuser</span><InfoHint label="Informasi akun admin dummy" title="Pratinjau akun admin"><p>Hanya superuser/superadmin yang dapat mengelola akun admin. Akun baru dapat dipakai pada login dummy selama tab ini masih terbuka. Reload mengembalikan data contoh.</p><p>Ini pembatas tampilan frontend, belum otorisasi server. Jangan memakai sandi asli.</p></InfoHint></div><Breadcrumb items={[{label:"Beranda",href:"/home",icon:"/icons/home-alt.svg"},{label:"Daftar Akun Admin"}]} /></div><PageAddButton label="Tambah Akun Admin" onClick={()=>state.open("add")} /></header>
    <section className="data-card" aria-label="Daftar akun admin"><div className="admin-account-tools"><PageSizeSelect value={state.pageSize} sizes={PAGE_SIZES} onChange={state.setPageSize} /><label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari akun admin" placeholder="Cari nama atau username..." value={state.query} onValueChange={state.setQuery} /></label></div>
      <div className="data-table-scroll" role="region" aria-label="Tabel akun admin" tabIndex={0}><table className="data-table admin-account-table"><thead><tr>{["No","Nama","Username","Status","Aksi"].map(label=><th scope="col" key={label}>{label}</th>)}</tr></thead><tbody>{state.shown.map((row,index)=><tr key={row.id}><td>{state.start+index+1}</td><td>{row.nama}</td><td>{row.username}</td><td><span className={`teacher-status${row.active?" is-active":""}`}><span />{row.active?"Aktif":"Nonaktif"}</span></td><td><RowActionMenu label={`Aksi akun admin ${row.username}`} items={[{label:"Edit",icon:"pen-to-square",onSelect:()=>state.open("edit",row)},{label:row.active?"Nonaktifkan":"Aktifkan",icon:"user",onSelect:()=>state.open("status",row)},{label:"Hapus",icon:"trash-can",danger:true,onSelect:()=>state.open("delete",row)}]} /></td></tr>)}{!state.shown.length&&<tr><td colSpan={5}>Akun admin tidak ditemukan.</td></tr>}</tbody></table></div>
      <Pagination label="Halaman Akun Admin" page={state.currentPage} pages={state.pages} total={state.total} start={state.start} end={state.start+state.shown.length} onChange={state.setPage} pageSize={state.pageSize} pageSizes={PAGE_SIZES} onPageSizeChange={state.setPageSize} />
    </section>{state.dialog&&<AdminAccountDialog state={state} />}
  </section>;
}
