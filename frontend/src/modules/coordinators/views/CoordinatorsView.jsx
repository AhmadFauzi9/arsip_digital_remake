"use client";
import ActionToolbar from "@/components/ui/ActionToolbar";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ClearableInput from "@/components/ui/ClearableInput";
import Icon from "@/components/ui/Icon";
import InfoHint from "@/components/ui/InfoHint";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";
import useCoordinatorsController from "../controllers/useCoordinatorsController";
import { COORDINATOR_PAGE_SIZES, ORGANIZATION_SOURCE } from "../models/coordinators";
import CoordinatorDialog from "../components/CoordinatorDialog";
import CoordinatorTable from "../components/CoordinatorTable";
import "@/styles/master-data.css";
import "@/styles/coordinators.css";

export default function CoordinatorsView() {
  const state = useCoordinatorsController();
  return <section className="master-data-page coordinator-page">
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon name="address-card" /></span>
      <div><div className="page-heading-title-row"><h1>Koordinator</h1><span className="page-heading-category">Master Data</span><InfoHint label="Informasi data Koordinator" title="Jabatan dan penugasan koordinator">
        <p>Daftar awal jabatan diambil dari {ORGANIZATION_SOURCE.file}, lembar {ORGANIZATION_SOURCE.sheet}. Jabatan gabungan dipisahkan berdasarkan tanda | dan jabatan yang sama digabung menjadi satu baris. Jabatan baru dapat ditambahkan melalui Tambah Koordinator.</p>
        <p>Jabatan tetap terlihat meskipun belum diisi. Penugasan awal kosong; nama pada Excel tidak otomatis dipetakan ke akun guru. Pilih satu atau beberapa guru dari Data Guru untuk setiap jabatan dan tahun.</p>
        <p>Hapus hanya melepas penugasan tahun terpilih. Perubahan sementara selama navigasi; reload/logout mengembalikan daftar jabatan dengan penugasan kosong.</p>
      </InfoHint></div><Breadcrumb items={[{ label: "Beranda", href: "/home", icon: "/icons/home-alt.svg" }, { label: "Koordinator" }]} /></div>
    </header>
    <section className="data-card" aria-label="Penugasan koordinator">
      <div className="data-toolbar"><div className="data-filters coordinator-filters">
        <PageSizeSelect value={state.pageSize} sizes={COORDINATOR_PAGE_SIZES} onChange={state.setPageSize} includeAll />
        <select aria-label="Urutkan koordinator" value={state.sort} onChange={event => state.setSort(event.target.value)}><option value="">Urutkan</option><option value="role">Jabatan A → Z</option><option value="teacher">Nama Guru A → Z</option></select>
        <select aria-label="Status penugasan koordinator" value={state.status} onChange={event => state.setStatus(event.target.value)}><option value="">Semua Penugasan</option><option value="assigned">Sudah Diisi</option><option value="empty">Belum Diisi</option></select>
        <select aria-label="Tahun ajaran koordinator" value={state.year} onChange={event => state.setYear(event.target.value)}><option value="">Pilih tahun ajaran</option>{state.years.map(year => <option key={year.id} value={year.name}>{year.name}</option>)}</select>
        <label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari koordinator" placeholder="Cari jabatan atau nama guru..." value={state.query} onValueChange={state.setQuery} /></label>
        {(state.query || state.status || state.sort) && <button type="button" className="data-reset" onClick={state.resetFilters}>Reset</button>}
      </div><ActionToolbar label="Aksi Koordinator" actions={[
        { id: "add", label: "Tambah Koordinator", tooltip: "Tambah Koordinator", icon: "plus", onClick: () => state.toolbar("add") },
        { id: "edit", label: "Edit Koordinator Terpilih", tooltip: "Edit koordinator terpilih", icon: "pen-to-square", onClick: () => state.toolbar("edit") },
        { id: "import", label: "Impor Excel Koordinator", tooltip: "Impor Excel", icon: "upload", onClick: () => state.toolbar("import") },
        { id: "export", label: "Ekspor Excel Koordinator", tooltip: "Ekspor Excel", icon: "file-excel", onClick: () => state.toolbar("export") },
        { id: "delete", label: "Hapus Koordinator Terpilih", tooltip: "Hapus penugasan", icon: "trash-can", onClick: () => state.toolbar("delete") },
      ]} /></div>
      <CoordinatorTable state={state} />
      <Pagination label="Halaman Koordinator" page={state.currentPage} pages={state.pages} total={state.filtered.length} start={state.start} end={state.start + state.shown.length} onChange={state.setPage} pageSize={state.pageSize} pageSizes={COORDINATOR_PAGE_SIZES} onPageSizeChange={state.setPageSize} includeAll />
    </section>
    <CoordinatorDialog key={state.dialog ? state.dialog.kind + "-" + (state.dialog.row?.id || "new") : "closed"} state={state} />
  </section>;
}
