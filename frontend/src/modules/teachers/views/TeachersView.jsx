"use client";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import ClearableInput from "@/components/ui/ClearableInput";

import ActionToolbar from "@/components/ui/ActionToolbar";
import Icon from "@/components/ui/Icon";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Pagination from "@/components/ui/Pagination";
import TeacherTable from "../components/TeacherTable";
import TeacherDialogs from "../components/TeacherDialogs";
import useTeachersController from "../controllers/useTeachersController";
import { TEACHER_PAGE_SIZES } from "../models/teachers";
import "@/styles/master-data.css";

export default function TeachersView() {
  const state = useTeachersController();
  return <section className="master-data-page">
    <header data-page-heading="ijazah">
      <span className="simatsama-page-icon"><Icon name="user-plus" /></span>
      <div><div className="page-heading-title-row"><h1>Data Guru</h1><span className="page-heading-category">Master Data</span></div><Breadcrumb homeElement={{ label: "Beranda", href: "/home" }} rename={{ guru: "Guru", data: "Data Guru" }} /></div>
    </header>
    <section className="data-card" aria-label="Daftar data guru">
      <div className="data-toolbar">
        <div className="data-filters">
          <PageSizeSelect value={state.pageSize} sizes={TEACHER_PAGE_SIZES} onChange={state.setPageSize} includeAll />
          <select aria-label="Urutkan guru" value={state.sort} onChange={event => state.setSort(event.target.value)}><option value="">Urutkan</option><option value="name">Nama A–Z</option><option value="name-desc">Nama Z–A</option><option value="nip">NIP/NIY</option></select>
          <label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari data guru" placeholder="Cari nama, NIP, HP, username..." value={state.query} onValueChange={value => state.setQuery(value)} /></label>
          {(state.query || state.sort) && <button type="button" className="data-reset" onClick={state.resetFilters}>Reset</button>}
        </div>
        <ActionToolbar label="Aksi Data Guru" actions={[
          { id: "add", label: "Tambah Guru", icon: "user-plus", onClick: () => state.openForm() },
          { id: "edit", label: "Edit Guru Terpilih", tooltip: "Edit guru terpilih", icon: "pen-to-square", onClick: () => state.selectedAction("edit") },
          { id: "import", label: "Impor Excel Guru", tooltip: "Impor Excel", icon: "upload", onClick: () => state.openDialog("import") },
          { id: "export", label: "Ekspor Excel Guru", tooltip: "Ekspor Excel", icon: "file-excel", onClick: () => state.openDialog("export") },
          { id: "delete", label: "Hapus Guru Terpilih", tooltip: "Hapus guru terpilih", icon: "trash-can", onClick: () => state.selectedAction("delete") },
        ]} />
      </div>
      <TeacherTable state={state} />
      <Pagination page={state.currentPage} pages={state.pages} total={state.filtered.length} start={state.start} end={state.start + state.shown.length} onChange={state.setPage} label="Halaman Data Guru" pageSize={state.pageSize} pageSizes={TEACHER_PAGE_SIZES} onPageSizeChange={state.setPageSize} includeAll />
    </section>
    <p className="data-preview-caption">Data contoh · Perubahan dan akun guru hanya simulasi frontend.</p>
    <TeacherDialogs state={state} />
  </section>;
}
