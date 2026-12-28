"use client";
import { attendanceDisplay } from "../models/studentAttendance";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ClearableInput from "@/components/ui/ClearableInput";
import DataToolbar from "@/components/ui/DataToolbar";
import FilterSelect from "@/components/ui/FilterSelect";
import Icon from "@/components/ui/Icon";
import InfoHint from "@/components/ui/InfoHint";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";
import RowActionMenu from "@/components/ui/RowActionMenu";
import { MENU_ICONS } from "@/utils/menuIcons";
import StudentDialogs from "../components/StudentDialogs";
import useAlumniController from "../controllers/useAlumniController";
import { alumniDate } from "../models/studentAlumni";
import { studentDisplayName } from "../models/studentAccounts";
import { STUDENT_PAGE_SIZES } from "../models/students";
import "@/styles/master-data.css";
import "@/styles/students.css";

export default function AlumniView() {
  const state = useAlumniController();
  if (!state.allowed) return <section className="data-card"><h1>Halaman khusus Admin</h1><p className="data-note">Daftar Alumni tersedia bagi Admin dan Superuser.</p><Link href="/home">Kembali ke Dashboard</Link></section>;
  return <section className="master-data-page">
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon src={MENU_ICONS.graduation} /></span><div><div className="page-heading-title-row"><h1>Alumni</h1><span className="page-heading-category">Master Data</span><InfoHint label="Informasi Alumni" title="Alumni"><p>Siswa kelas 9 ditetapkan melalui Tetapkan Alumni di Data Siswa. Daftar ini menampilkan semua tahun kelulusan tanpa mengubah tahun aktif.</p><p>Biodata dan arsip tetap terhubung ke ID siswa yang sama. Data hanya di memori pratinjau; reload mengembalikan data awal.</p></InfoHint></div><Breadcrumb items={[{ label: "Beranda", href: "/home", icon: MENU_ICONS.home }, { label: "Data Siswa", href: "/master_siswa" }, { label: "Alumni" }]} /></div></header>
    <section className="data-card" aria-label="Daftar Alumni"><DataToolbar label="Aksi Alumni" search={<label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari alumni" placeholder="Cari NIS atau nama..." value={state.query} onValueChange={state.setQuery} /></label>} actions={[{ id: "export", icon: "file-excel", label: "Ekspor Excel", onClick: () => state.action("export") }, { id: "print", icon: "print", label: "Print", onClick: () => state.action("print") }, { id: "refresh", icon: "arrows-rotate", label: "Muat Ulang", onClick: state.refresh }]}>
      <PageSizeSelect value={state.pageSize} sizes={STUDENT_PAGE_SIZES} onChange={state.setPageSize} includeAll />
      <FilterSelect aria-label="Tahun kelulusan" className="data-filter-year" value={state.year} onChange={event => state.setYear(event.target.value)}><option value="">Tahun lulus</option>{state.years.map(year => <option key={year} value={year}>{year}</option>)}</FilterSelect>
    </DataToolbar>
      <div className="data-table-scroll" role="region" aria-label="Tabel Alumni" tabIndex={0}><table className="data-table student-alumni-table"><caption className="sr-only">Daftar siswa yang telah ditetapkan lulus</caption><thead><tr>{["No", "No. Absen", "NIS", "NISN", "Nama Siswa", "L/P", "Kelas Terakhir", "Tahun Kelulusan", "Ditetapkan", "Aksi"].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>{state.shown.map((row, index) => <tr key={row.id}><td>{state.start + index + 1}</td><td className="student-attendance">{attendanceDisplay(row)}</td><td>{row.nis || "—"}</td><td>{row.nisn || "—"}</td><td><button type="button" className="teacher-name" onClick={() => state.openDetail(row)}>{studentDisplayName(row)}</button></td><td>{row.jenis_kelamin === "Laki-laki" ? "L" : row.jenis_kelamin === "Perempuan" ? "P" : "—"}</td><td>{row.graduation.className}</td><td><span className="teacher-status is-active">{row.graduation.year}</span></td><td>{alumniDate(row.graduation.at)}</td><td><RowActionMenu label={`Aksi alumni ${studentDisplayName(row)}`} items={[{ label: "Detail", icon: "eye", onSelect: () => state.openDetail(row) }]} /></td></tr>)}{!state.shown.length && <tr><td colSpan={10}>{state.query || state.year ? "Tidak ada alumni yang sesuai filter." : "Belum ada alumni. Tetapkan siswa kelas 9 melalui Data Siswa."}</td></tr>}</tbody></table></div>
      <Pagination page={state.currentPage} pages={state.pages} total={state.filtered.length} start={state.start} end={state.start + state.shown.length} onChange={state.setPage} label="Halaman Alumni" pageSize={state.pageSize} pageSizes={STUDENT_PAGE_SIZES} onPageSizeChange={state.setPageSize} includeAll />
    </section><p className="data-preview-caption">Pratinjau frontend · Biodata alumni tetap tersimpan pada identitas siswa yang sama.</p><StudentDialogs state={state} />
  </section>;
}
