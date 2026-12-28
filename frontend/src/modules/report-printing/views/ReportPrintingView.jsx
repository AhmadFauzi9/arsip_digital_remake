"use client";
import Icon from "@/components/ui/Icon";
import Breadcrumb from "@/components/ui/Breadcrumb";
import InfoHint from "@/components/ui/InfoHint";
import DataToolbar from "@/components/ui/DataToolbar";
import ClassSectionFilters from "@/components/ui/ClassSectionFilters";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";
import ClearableInput from "@/components/ui/ClearableInput";
import RowActionMenu from "@/components/ui/RowActionMenu";
import { ReportPreviewDialog } from "@/modules/ledger";
import { MENU_ICONS, menuIconProps } from "@/utils/menuIcons";
import useReportPrinting from "../controllers/useReportPrinting";
import { gradeStudentSex } from "../../grade-submissions/models/grades";
import "@/styles/master-data.css";
import "@/styles/report-printing.css";

export default function ReportPrintingView() {
  const s = useReportPrinting();
  const actions = [
    { id: "export", label: "Download Leger", icon: "file-excel", onClick: () => s.output("export") },
    { id: "download-pdf", label: "Download Semua Raport PDF", icon: "download", iconSource: "fontawesome", onClick: () => s.open() },
    { id: "print", label: "Cetak Raport", icon: "print", onClick: () => s.open() },
  ];
  return <section className="data-page report-printing-page">
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon {...menuIconProps(MENU_ICONS.reportPrinting)} /></span><div><div className="page-heading-title-row"><h1>Cetak Raport</h1><span className="page-heading-category">Penilaian</span><InfoHint label="Informasi Cetak Raport" title="Cetak Raport">Raport STS membaca nilai dan kepribadian dari Leger Nilai pada periode aktif. Admin dapat melihat seluruh kelas; Wali Kelas sesuai penugasannya. Pratinjau dapat memuat data belum lengkap; lengkapi dan kunci leger sebelum penerbitan resmi. Penerbitan dan arsip server belum tersedia.</InfoHint></div><Breadcrumb items={[{ label: "Beranda", href: "/home", icon: "/icons/home-alt.svg" }, { label: "Cetak Raport" }]} /></div></header>
    <section className="data-card">
      <DataToolbar label="Aksi Cetak Raport" actions={actions} search={<label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput aria-label="Cari siswa cetak raport" type="search" placeholder="Cari nama, NIS, kelas..." value={s.query} onValueChange={s.setQuery} /></label>}>
        <PageSizeSelect value={s.pageSize} sizes={s.pageSizes} onChange={s.setPageSize} label="Raport: baris per halaman atas" />
        <ClassSectionFilters classes={s.classes} grade={s.filter.grade} section={s.filter.section} onChange={s.setFilter} />
      </DataToolbar>
      {s.issue && <p className="data-note" role="status">{s.issue}</p>}
      <div className="data-table-scroll" role="region" aria-label="Tabel cetak raport" tabIndex={0}><table className="data-table report-printing-table"><colgroup>{[40, 86, null, 42, 70, 70, 70, 70, 50].map((width, i) => <col key={i} style={width ? { width } : undefined} />)}</colgroup><thead><tr>{["No", "NIS", "Nama Siswa", "L/P", "Kelas", "Jumlah", "Ranking", "Rerata", "Aksi"].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead><tbody>
        {s.shown.length ? s.shown.map((entry, i) => { const { student: row, context } = entry; return <tr key={`${context.klass.id}-${row.id}`}><td>{s.start + i + 1}</td><td>{row.nis}</td><td><span className="report-student-name" title={row.nama}>{row.nama}</span></td><td>{gradeStudentSex(row)}</td><td>{context.klass.name}</td><td>{row.total ?? "—"}</td><td>{row.ranking ?? "—"}</td><td>{row.average ?? "—"}</td><td><RowActionMenu label={`Aksi ${row.nama}`} items={[{ id: "preview", label: "Pratinjau", icon: "eye", onSelect: () => s.open(entry) }, { id: "print", label: "Cetak / PDF", icon: "print", iconSource: "fontawesome", onSelect: () => s.open(entry) }]} /></td></tr>; }) : <tr><td colSpan={9} className="data-empty">{s.issue || "Tidak ada siswa sesuai filter."}</td></tr>}
      </tbody></table></div>
      <Pagination page={s.currentPage} pages={s.pages} total={s.rows.length} start={s.start} end={s.start + s.shown.length} onChange={s.setPage} label="Halaman Cetak Raport" pageSize={s.pageSize} pageSizes={s.pageSizes} onPageSizeChange={s.setPageSize} />
    </section><p className="data-preview-caption">Pratinjau frontend · Nilai mengikuti Leger Nilai. Cetak / Simpan PDF melalui browser; belum tersimpan di Arsip Raport.</p>
    {s.dialog && <ReportPreviewDialog entries={s.dialog.entries} single={s.dialog.single} onClose={s.close} busy={s.busy} onPrint={(source, index) => s.output("print", source, index)} />}
  </section>;
}
