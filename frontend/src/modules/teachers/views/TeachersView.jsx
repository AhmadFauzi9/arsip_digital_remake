"use client";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import ClearableInput from "@/components/ui/ClearableInput";

import PageAddButton from "@/components/ui/PageAddButton";
import FilterSelect from "@/components/ui/FilterSelect";
import DataToolbar from "@/components/ui/DataToolbar";
import Icon from "@/components/ui/Icon";
import { teacherBreadcrumbItems, teacherPageIconProps } from "@/utils/teacherNavigation";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Pagination from "@/components/ui/Pagination";
import TeacherTable from "../components/TeacherTable";
import TeacherDialogs from "../components/TeacherDialogs";
import TeacherEmploymentDialog from "../components/TeacherEmploymentDialog";
import { TEACHER_EMPLOYMENT_STATUSES } from "@/utils/teacherEmployment";
import useTeachersController from "../controllers/useTeachersController";
import { TEACHER_PAGE_SIZES } from "../models/teachers";
import "@/styles/master-data.css";

export default function TeachersView() {
  const state = useTeachersController();
  return <section className="master-data-page">
    <header data-page-heading="ijazah">
      <span className="simatsama-page-icon"><Icon {...teacherPageIconProps("/guru/data")} /></span>
      <div><div className="page-heading-title-row"><h1>Daftar Guru</h1><span className="page-heading-category">Master Data</span></div><Breadcrumb items={teacherBreadcrumbItems("/guru/data")} /></div>
    <PageAddButton label="Tambah Guru" onClick={() => state.openForm()} />
    </header>
    <section className="data-card" aria-label="Daftar data guru">
      <DataToolbar label="Aksi Data Guru" search={<label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari data guru" placeholder="Cari kode, nama, NIP, HP, username..." value={state.query} onValueChange={value => state.setQuery(value)} /></label>} actions={[
          { id: "edit", icon: "pen-to-square", onClick: () => state.selectedAction("edit") },
          { id: "import", icon: "upload", onClick: () => state.openDialog("import") },
          { id: "export", icon: "file-excel", onClick: () => state.openDialog("export") },
          { id: "delete", icon: "trash-can", onClick: () => state.selectedAction("delete") },
        ]}>
          <PageSizeSelect value={state.pageSize} sizes={TEACHER_PAGE_SIZES} onChange={state.setPageSize} includeAll />
          <FilterSelect className="data-filter-sort" aria-label="Urutkan guru" value={state.sort} onChange={event => state.setSort(event.target.value)}><option value="">Urutkan</option><option value="name">Nama A–Z</option><option value="name-desc">Nama Z–A</option><option value="nip">NIP/NIY</option></FilterSelect>
          <FilterSelect aria-label="Filter kepegawaian guru" value={state.employmentFilter} onChange={event => state.setEmploymentFilter(event.target.value)}><option value="">Kepegawaian</option>{TEACHER_EMPLOYMENT_STATUSES.map(status => <option key={status} value={status}>{status}</option>)}</FilterSelect>

          {(state.query || state.sort || state.employmentFilter) && <button type="button" className="data-reset" onClick={state.resetFilters}>Reset</button>}
        </DataToolbar>
      <TeacherTable state={state} />
      <Pagination page={state.currentPage} pages={state.pages} total={state.filtered.length} start={state.start} end={state.start + state.shown.length} onChange={state.setPage} label="Halaman Data Guru" pageSize={state.pageSize} pageSizes={TEACHER_PAGE_SIZES} onPageSizeChange={state.setPageSize} includeAll />
    </section>
    <p className="data-preview-caption">Data contoh · Perubahan dan akun guru hanya simulasi frontend.</p>
    <TeacherDialogs state={state} />
    <TeacherEmploymentDialog state={state.employment} />
  </section>;
}
