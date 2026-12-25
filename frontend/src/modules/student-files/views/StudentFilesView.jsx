"use client";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ClearableInput from "@/components/ui/ClearableInput";
import DataToolbar from "@/components/ui/DataToolbar";
import FilterSelect from "@/components/ui/FilterSelect";
import Icon from "@/components/ui/Icon";
import PageAddButton from "@/components/ui/PageAddButton";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";
import useStudentFiles from "../controllers/useStudentFiles";
import StudentFileTable from "../components/StudentFileTable";
import StudentFileDialogs from "../components/StudentFileDialogs";
import { classParts, FILE_PAGE_SIZES } from "../models/studentFiles";
import "@/styles/master-data.css";
import "@/styles/student-files.css";

export default function StudentFilesView({ initialGrade = "", archiveYear = "", archiveMode = false, trashMode = false }) {
  const state = useStudentFiles(initialGrade, archiveYear, archiveMode, trashMode);
  const sections = [...new Set(state.master.classes.filter(row => classParts(row.name).grade === state.grade).map(row => classParts(row.name).section))];
  const years = [...new Set([...state.master.years.map(row => row.name), ...state.allRows.map(row => row.year)])].sort().reverse();
  if (trashMode && !state.canManage) return <section className="data-card"><h1>Halaman khusus Admin/Superuser</h1><p>Sampah Berkas hanya dapat dikelola Admin/Superuser.</p></section>;
  return <section className="master-data-page student-files-page">
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon src="/icons/white-archive-bookfile.svg" /></span><div><h1>{trashMode ? "Sampah Berkas" : state.readOnly ? (archiveYear ? `Arsip Berkas ${archiveYear}` : "Arsip Berkas Siswa") : initialGrade ? `Berkas kelas ${initialGrade}` : "Berkas Siswa"}</h1><Breadcrumb items={[{ label: "Beranda", href: "/home", icon: "/icons/home-alt.svg" }, ...(state.readOnly ? [{ label: trashMode ? "Sampah Berkas" : "Arsip Tersimpan", href: trashMode ? "/berkas_siswa/trash_berkas_siswa" : "/berkas_siswa/arsip" }, { label: archiveYear || "Semua Tahun" }] : [{ label: "Berkas Siswa" }])]} /></div>{!state.readOnly && <PageAddButton label="Tambah Siswa" onClick={state.openAdd} />}</header>
    {state.readOnly && <p className="data-preview-caption">Data dummy untuk pratinjau tampilan. PDF contoh bertanda DUMMY, bukan dokumen resmi.</p>}
    <section className="data-card" aria-label="Arsip Berkas Siswa"><DataToolbar label="Aksi Berkas Siswa" actions={trashMode ? [
      { id: "restore", label: "Pulihkan Terpilih", icon: "rotate-left", onClick: () => state.trashAction("restore") },
      { id: "delete", label: "Hapus Permanen Terpilih", icon: "trash-can", onClick: () => state.trashAction("delete") },
    ] : [
      ...(!state.readOnly && state.canManage && state.selectedClass && state.grade === "9" ? [{ id: "archive", label: `Arsipkan Kelas ${state.selectedClass.name}`, icon: "box-archive", onClick: () => state.requestClassAction("archive") }] : []),
      ...(!state.readOnly && state.canManage && state.selectedClass && ["7", "8"].includes(state.grade) ? [{ id: "promote", label: `Naikkan Kelas ${state.grade} → ${Number(state.grade) + 1}`, icon: "arrow-up", onClick: () => state.requestClassAction("promote") }] : []),
      { id: "zip", label: "Download Semua Berkas (ZIP)", icon: "file-zipper", onClick: () => state.requestClassAction("zip") },
      { id: "print", label: "Cetak Tabel yang Ditampilkan", icon: "print", onClick: () => state.requestClassAction("print") },
      ...(!state.readOnly && state.canManage ? [{ id: "delete", label: "Hapus Semua Data Kelas", icon: "trash-can", onClick: () => state.requestClassAction("delete") }] : []),
    ]}>
      <PageSizeSelect value={state.pageSize} sizes={FILE_PAGE_SIZES} onChange={state.setPageSize} includeAll />
      <FilterSelect aria-label="Urutkan berkas siswa" value={state.sort} onChange={event => state.setSort(event.target.value)}><option value="">Urutkan</option><option value="nama_asc">Nama A → Z</option><option value="kelas_asc">Kelas A → Z</option><option value="tahun_desc">Tahun Ajaran</option></FilterSelect>
      <FilterSelect aria-label="Tingkat" value={state.grade} onChange={event => state.setGrade(event.target.value)}><option value="">Tingkat</option>{["7", "8", "9"].map(value => <option key={value} value={value}>Tingkat {value}</option>)}</FilterSelect>
      <FilterSelect aria-label="Bagian" disabled={!state.grade} value={state.section} onChange={event => state.setSection(event.target.value)}><option value="">Bagian</option>{sections.map(value => <option key={value} value={value}>{value}</option>)}</FilterSelect>
      <FilterSelect disabled={Boolean(archiveYear)} className="data-filter-year" aria-label="Filter tahun ajaran" value={state.year} onChange={event => state.setYear(event.target.value)}><option value="">Tahun ajaran</option>{years.map(value => <option key={value} value={value}>{value}</option>)}</FilterSelect>
      <label className="data-filter-text data-filter-wide ui-focus-shell"><span className="sr-only">Filter keterangan</span><ClearableInput type="text" aria-label="Filter keterangan" placeholder="Filter keterangan..." value={state.description} onValueChange={state.setDescription} /></label>
    </DataToolbar>
    {(state.selectedClass || state.year) && <div className="student-files-context ui-inset"><span>Kelas: <strong>{state.context.className}</strong></span><span>Wali Kelas: <strong>{state.context.wali}</strong></span><span>Tahun Ajaran: <strong>{state.context.year}</strong></span></div>}
    <StudentFileTable state={state} />
    <Pagination page={state.currentPage} pages={state.pages} total={state.filtered.length} start={state.start} end={state.start + state.shown.length} onChange={state.setPage} label="Halaman Berkas Siswa" pageSize={state.pageSize} pageSizes={FILE_PAGE_SIZES} onPageSizeChange={state.setPageSize} includeAll />
    </section><StudentFileDialogs state={state} />
  </section>;
}
