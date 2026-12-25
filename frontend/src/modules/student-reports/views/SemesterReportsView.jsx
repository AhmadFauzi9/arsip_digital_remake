"use client";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ClearableInput from "@/components/ui/ClearableInput";
import DataToolbar from "@/components/ui/DataToolbar";
import FilterSelect from "@/components/ui/FilterSelect";
import Icon from "@/components/ui/Icon";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";
import RowActionMenu from "@/components/ui/RowActionMenu";
import useSemesterReports from "../controllers/useSemesterReports";
import SemesterReportTable from "../components/SemesterReportTable";
import SemesterReportDialogs from "../components/SemesterReportDialogs";
import "@/styles/master-data.css";
import "@/styles/semester-reports.css";

export default function SemesterReportsView() {
  const state = useSemesterReports();
  return <section className="master-data-page semester-reports-page">
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon src="/icons/note.svg" /></span><div><h1>Raport Semester</h1><Breadcrumb items={[{ label: "Beranda", href: "/home", icon: "/icons/home-alt.svg" }, { label: "Arsip Raport" }, { label: "Raport Semester" }]} /></div></header>
    <section className="data-card" aria-label="Arsip Raport Semester">
      <DataToolbar label="Aksi Raport Semester" search={<label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari siswa" placeholder="Cari nama, NIS, atau NISN..." value={state.query} onValueChange={state.setQuery} /></label>} actions={[{ id: "edit", label: "Edit Raport", icon: "pen-to-square", onClick: () => state.action("edit") }, { id: "export", label: "Ekspor Excel", icon: "file-excel", onClick: () => state.action("export") }, { id: "batch", label: "Upload PDF Batch", icon: "upload", onClick: state.openBatch }, { id: "zip", label: "Download ZIP", icon: "file-zipper", onClick: () => state.action("zip") }, { id: "delete", label: "Hapus Arsip", icon: "trash-can", onClick: () => state.action("delete") }]}>
        <PageSizeSelect value={state.pageSize} sizes={state.pageSizes} onChange={state.setPageSize} />
        <FilterSelect className="data-filter-sort" aria-label="Urutkan raport" value={state.sort} onChange={event => state.setSort(event.target.value)}>{state.sortOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</FilterSelect>
        <FilterSelect className="data-filter-short" aria-label="Tingkat" value={state.grade} onChange={event => state.setGrade(event.target.value)}><option value="">Tingkat</option>{["7", "8", "9"].map(grade => <option key={grade} value={grade}>Tingkat {grade}</option>)}</FilterSelect>
        <FilterSelect className="data-filter-short" aria-label="Bagian" value={state.section} disabled={!state.grade} onChange={event => state.setSection(event.target.value)}><option value="">Bagian</option>{state.sections.map(section => <option key={section} value={section}>{section}</option>)}</FilterSelect>
        <FilterSelect aria-label="Filter semester" value={state.term} onChange={event => state.setTerm(event.target.value)}><option value="">Semua semester</option>{state.terms.map(term => <option key={term}>{term}</option>)}</FilterSelect>
        <FilterSelect className="data-filter-year" aria-label="Filter tahun ajaran" value={state.period} onChange={event => state.setPeriod(event.target.value)}><option value="">Semua tahun</option>{state.periods.map(period => <option key={period}>{period}</option>)}</FilterSelect>
      </DataToolbar>
      <p className="semester-report-note"><Icon name="circle-info" source="fontawesome" /> PDF batch masuk antrean pratinjau; pencocokan nama/NIS melalui OCR menunggu backend.</p>
      <SemesterReportTable state={state} />
      <Pagination page={state.page} pages={state.pages} total={state.filtered.length} start={state.start} end={state.start + state.shown.length} onChange={state.setPage} label="Halaman Raport Semester" pageSize={state.pageSize} pageSizes={state.pageSizes} onPageSizeChange={state.setPageSize} />
      <section className="semester-report-queue" aria-labelledby="semester-report-queue-title">
        <div><h2 id="semester-report-queue-title">Antrean PDF Batch</h2><span>{state.queue.length} file</span></div>
        {state.queue.length ? <div className="data-table-scroll"><table className="data-table"><thead><tr><th>Nama File</th><th>Tahun Ajaran</th><th>Semester</th><th>Status</th><th>Aksi</th></tr></thead><tbody>{state.queue.map(item => <tr key={item.id}><td className="semester-report-name">{item.name}</td><td>{item.period}</td><td>{item.term}</td><td><span className="semester-report-status" data-state="pending">{item.state}</span></td><td><RowActionMenu label={`Aksi PDF ${item.name}`} items={[{ label: "Lihat PDF", icon: "eye", onSelect: () => state.queueAction(item, false) }, { label: "Hapus", icon: "trash-can", danger: true, onSelect: () => state.queueAction(item, true) }]} /></td></tr>)}</tbody></table></div> : <p>Belum ada PDF dalam antrean.</p>}
      </section>
    </section>
    <SemesterReportDialogs state={state} />
  </section>;
}
