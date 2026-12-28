"use client";
import ClassSectionFilters from "@/components/ui/ClassSectionFilters";
import { MENU_ICONS } from "@/utils/menuIcons";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ClearableInput from "@/components/ui/ClearableInput";
import DataToolbar from "@/components/ui/DataToolbar";
import FilterSelect from "@/components/ui/FilterSelect";
import Icon from "@/components/ui/Icon";
import InfoHint from "@/components/ui/InfoHint";
import PageAddButton from "@/components/ui/PageAddButton";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";
import StudentTable from "../components/StudentTable";
import useStudentsController from "../controllers/useStudentsController";
import StudentDialogs from "../components/StudentDialogs";
import StudentGraduationDialog from "../components/StudentGraduationDialog";
import useStudentGraduation from "../controllers/useStudentGraduation";
import { STUDENT_PAGE_SIZES, STUDENT_STATUSES } from "../models/students";
import "@/styles/master-data.css";
import "@/styles/students.css";

export default function StudentsView() {
  const state = useStudentsController();
  const graduation = useStudentGraduation(state);
  if (!state.allowed) return <section className="data-card"><h1>Halaman khusus Admin</h1><p className="data-note">Pengelolaan Data Siswa tersedia bagi Admin dan Superuser pada pratinjau ini.</p><Link href="/home">Kembali ke Dashboard</Link></section>;
  return <section className="master-data-page">
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon src={MENU_ICONS.identity} /></span><div><div className="page-heading-title-row"><h1>Data Siswa</h1><span className="page-heading-category">Master Data</span><InfoHint label="Informasi Data Siswa" title="Biodata Buku Induk"><p>Biodata mengikuti bagian Siswa, Orang Tua/Wali, Masuk dan Meninggalkan Madrasah pada dokumen acuan, dengan tambahan administrasi.</p><p>Data dan foto hanya di memori. Reload mengembalikan contoh; logout/login internal mempertahankan data siswa. Cetak Buku Induk dan penyimpanan server belum tersedia.</p></InfoHint></div><Breadcrumb items={[{ label: "Beranda", href: "/home", icon: "/icons/home-alt.svg" }, { label: "Data Siswa" }]} /></div><PageAddButton label="Tambah Siswa" onClick={() => state.openForm()} /></header>
    <section className="data-card" aria-label="Daftar Data Siswa">
      <DataToolbar label="Aksi Data Siswa" search={<label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari data siswa" placeholder="Cari nama, NIS, NISN, username..." value={state.query} onValueChange={state.setQuery} /></label>} actions={[
        { id: "import", icon: "upload", onClick: () => state.open("import") },
        { id: "export", icon: "file-excel", onClick: () => state.open("export") },
        { id: "graduate", icon: "graduation-cap", label: "Tetapkan Alumni", onClick: graduation.open },
        { id: "delete", icon: "trash-can", onClick: () => state.selectedAction("delete") },
      ]}>
        <PageSizeSelect value={state.pageSize} sizes={STUDENT_PAGE_SIZES} onChange={state.setPageSize} includeAll />
        <FilterSelect aria-label="Urutkan siswa" value={state.sort} onChange={event => state.setSort(event.target.value)}><option value="absen">No. Absen ↑</option><option value="absen-desc">No. Absen ↓</option><option value="asc">Nama A–Z</option><option value="desc">Nama Z–A</option><option value="nis">NIS</option></FilterSelect>
        <ClassSectionFilters classes={state.master.classes} grade={state.classFilters.grade} section={state.classFilters.section} onChange={state.setClassFilter} />
        <FilterSelect aria-label="Filter status siswa" value={state.status} onChange={event => state.setStatus(event.target.value)}><option value="">Semua status</option>{STUDENT_STATUSES.map(value => <option key={value} value={value}>{value}</option>)}</FilterSelect>
        {(state.query || state.classFilters.grade || state.classFilters.section || state.status || state.sort !== "absen") && <button type="button" className="data-reset" onClick={state.reset}>Reset</button>}
      </DataToolbar>
      <StudentTable state={state} />
      <Pagination page={state.currentPage} pages={state.pages} total={state.filtered.length} start={state.start} end={state.start + state.shown.length} onChange={state.setPage} label="Halaman Data Siswa" pageSize={state.pageSize} pageSizes={STUDENT_PAGE_SIZES} onPageSizeChange={state.setPageSize} includeAll />
    </section><p className="data-preview-caption">Identitas fiktif · Biodata Buku Induk disimpan sementara pada frontend.</p><StudentDialogs state={state} /><StudentGraduationDialog state={graduation} />
  </section>;
}
