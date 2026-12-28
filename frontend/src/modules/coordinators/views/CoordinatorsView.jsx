"use client";
import PageAddButton from "@/components/ui/PageAddButton";
import FilterSelect from "@/components/ui/FilterSelect";
import DataToolbar from "@/components/ui/DataToolbar";
import { teacherBreadcrumbItems, teacherPageIconProps } from "@/utils/teacherNavigation";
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
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon {...teacherPageIconProps("/guru/master-jabatan")} /></span>
      <div><div className="page-heading-title-row"><h1>Master Jabatan</h1><span className="page-heading-category">Master Data</span><InfoHint label="Informasi Master Jabatan" title="Daftar dan penugasan jabatan">
        <p>Daftar awal jabatan diambil dari {ORGANIZATION_SOURCE.file}, lembar {ORGANIZATION_SOURCE.sheet}. Jabatan gabungan dipisahkan berdasarkan tanda | dan jabatan yang sama digabung menjadi satu baris. Jabatan baru dapat ditambahkan melalui Tambah Jabatan.</p>
        <p>Menu ini mengelola jabatan dan koordinator beserta penugasannya. Jabatan tetap terlihat meskipun belum diisi. Nama pada Excel tidak otomatis dipetakan ke akun guru. Pilih satu atau beberapa guru dari Data Guru untuk setiap jabatan dan tahun.</p>
        <p>Akhiri menutup penugasan tahun terpilih; catatannya tetap di Riwayat Penugasan. Perubahan sementara selama navigasi; reload/logout mengembalikan daftar dan penugasan contoh awal.</p>
      </InfoHint></div><Breadcrumb items={teacherBreadcrumbItems("/guru/master-jabatan")} /></div>
    <PageAddButton label="Tambah Jabatan" onClick={() => state.toolbar("add")} />
    </header>
    <section className="data-card" aria-label="Penugasan jabatan">
      <DataToolbar label="Aksi Master Jabatan" search={<label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari jabatan" placeholder="Cari jabatan atau nama guru..." value={state.query} onValueChange={state.setQuery} /></label>} actions={[
        { id: "edit", icon: "pen-to-square", onClick: () => state.toolbar("edit") },
        { id: "import", icon: "upload", onClick: () => state.toolbar("import") },
        { id: "export", icon: "file-excel", onClick: () => state.toolbar("export") },
        { id: "delete", label: "Akhiri Terpilih", icon: "trash-can", onClick: () => state.toolbar("delete") },
      ]}>
        <PageSizeSelect value={state.pageSize} sizes={COORDINATOR_PAGE_SIZES} onChange={state.setPageSize} includeAll />
        <FilterSelect className="data-filter-sort" aria-label="Urutkan jabatan" value={state.sort} onChange={event => state.setSort(event.target.value)}><option value="">Urutkan</option><option value="role">Jabatan A → Z</option><option value="teacher">Nama Guru A → Z</option></FilterSelect>
        <FilterSelect className="data-filter-wide" aria-label="Status penugasan jabatan" value={state.status} onChange={event => state.setStatus(event.target.value)}><option value="">Semua Penugasan</option><option value="assigned">Sudah Diisi</option><option value="empty">Belum Diisi</option></FilterSelect>
        <FilterSelect className="data-filter-year" aria-label="Tahun ajaran jabatan" value={state.year} onChange={event => state.setYear(event.target.value)}><option value="">Pilih tahun ajaran</option>{state.years.map(year => <option key={year.id} value={year.name}>{year.name}</option>)}</FilterSelect>

        {(state.query || state.status || state.sort) && <button type="button" className="data-reset" onClick={state.resetFilters}>Reset</button>}
      </DataToolbar>
      <CoordinatorTable state={state} />
      <Pagination label="Halaman Master Jabatan" page={state.currentPage} pages={state.pages} total={state.filtered.length} start={state.start} end={state.start + state.shown.length} onChange={state.setPage} pageSize={state.pageSize} pageSizes={COORDINATOR_PAGE_SIZES} onPageSizeChange={state.setPageSize} includeAll />
    </section>
    <CoordinatorDialog key={state.dialog ? state.dialog.kind + "-" + (state.dialog.row?.id || "new") : "closed"} state={state} />
  </section>;
}
