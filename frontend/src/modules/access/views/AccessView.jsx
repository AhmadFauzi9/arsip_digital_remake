"use client";

import Icon from "@/components/ui/Icon";
import Breadcrumb from "@/components/ui/Breadcrumb";
import InfoHint from "@/components/ui/InfoHint";
import useAccessController from "../controllers/useAccessController";
import AccessUserList from "../components/AccessUserList";
import AccessPermissions from "../components/AccessPermissions";
import AccessDialog from "../components/AccessDialog";
import "@/styles/access.css";

export default function AccessView() {
  const state = useAccessController();
  return <section className="access-page">
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon name="shield-halved" /></span><div><div className="page-heading-title-row"><h1>Hak Akses Pengguna</h1><span className="page-heading-category">Administrasi</span><InfoHint label="Informasi pratinjau hak akses" title="Tentang hak akses"><p>Izin disimpan selama navigasi dalam tab ini dan kembali ke bawaan saat reload atau logout.</p><p>Halaman ini belum membatasi akses nyata pengguna. Fitur bertanda Rencana belum tersedia.</p></InfoHint></div><Breadcrumb items={[{ label: "Beranda", href: "/home", icon: "/icons/home-alt.svg" }, { label: "Hak Akses Pengguna" }]} /></div></header>
    <div className="access-layout">
      <AccessPermissions state={state} />
      <AccessUserList state={state} />
      </div>
    <AccessDialog state={state} />
  </section>;
}
