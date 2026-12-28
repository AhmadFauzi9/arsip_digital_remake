"use client";
import Link from "next/link";
import { ASSIGNMENT_HISTORY_STATUSES } from "../models/teacherAssignmentHistory";
import { teacherBreadcrumbItems, teacherPageIconProps } from "@/utils/teacherNavigation";
import Breadcrumb from "@/components/ui/Breadcrumb";
import FilterSelect from "@/components/ui/FilterSelect";
import DataToolbar from "@/components/ui/DataToolbar";
import RowActionMenu from "@/components/ui/RowActionMenu";
import AssignmentHistoryDetail from "../components/AssignmentHistoryDetail";
import AssignmentCarryForwardDialog from "../components/AssignmentCarryForwardDialog";
import ClearableInput from "@/components/ui/ClearableInput";
import Icon from "@/components/ui/Icon";
import InfoHint from "@/components/ui/InfoHint";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";
import useTeacherAssignmentHistory from "../controllers/useTeacherAssignmentHistory";
import { TEACHER_PAGE_SIZES } from "../models/teachers";
import "@/styles/master-data.css";
import "@/styles/teacher-assignment-history.css";

export default function TeacherAssignmentHistoryView() {
  const state = useTeacherAssignmentHistory();
  if (!state.allowed) return <section className="data-card"><h1>Halaman khusus Admin</h1><p className="data-note">Riwayat Penugasan tersedia bagi Admin dan Superuser.</p><Link href="/home">Kembali ke Dashboard</Link></section>;
  return <section className="master-data-page">
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon {...teacherPageIconProps("/guru/riwayat-penugasan")} /></span><div><div className="page-heading-title-row"><h1>Riwayat Penugasan</h1><span className="page-heading-category">Master Data</span><InfoHint label="Informasi riwayat penugasan" title="Penugasan guru per tahun"><p>Menampilkan penugasan wali kelas, jabatan dan guru mapel per tahun dari data yang tersedia. Satu baris mewakili satu guru pada satu tahun. Status Aktif berarti seluruh tugas pada tahun baris tersebut belum diakhiri, bukan status akun/kepegawaian atau tahun aktif aplikasi.</p><p>Tersedia contoh dummy 2024/2025 dan 2025/2026 yang terhubung dengan menu Wali Kelas dan Master Jabatan. Contoh Guru Mapel tersedia pada 2026/2027 Ganjil.</p><p>Pilih guru dari satu tahun, lalu Salin ke Tahun Aktif untuk melanjutkan sebagian atau seluruh penugasannya. Konflik diperiksa di pratinjau. Salin saat ini hanya mencakup wali kelas/jabatan; penyalinan tugas mapel belum tersedia.</p><p>Penugasan yang diganti atau diakhiri tetap tercatat. Detail menampilkan setiap periode tugas dan waktu pencatatan perubahan. Salin hanya mengambil hubungan yang belum diakhiri; status akun berbeda dari status tugas. Data masih di memori frontend, bukan audit permanen server.</p></InfoHint></div><Breadcrumb items={teacherBreadcrumbItems("/guru/riwayat-penugasan")} /></div></header>
    <section className="data-card" aria-label="Riwayat penugasan guru">
      <DataToolbar label="Toolbar riwayat penugasan" search={<label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari riwayat penugasan" placeholder="Cari guru, kelas, atau jabatan..." value={state.query} onValueChange={state.setQuery} /></label>} actions={[{ id: "export", icon: "file-excel", onClick: state.exportHistory }, { id: "copy", label: "Salin ke Tahun Aktif", icon: "copy", tone: "assignment", onClick: state.openCopy }]}>
        <PageSizeSelect value={state.pageSize} sizes={TEACHER_PAGE_SIZES} includeAll onChange={state.setPageSize} />
        <FilterSelect className="data-filter-year" aria-label="Tahun riwayat penugasan" value={state.year} onChange={event => state.setYear(event.target.value)}><option value="">Semua tahun ajaran</option>{state.years.map(year => <option key={year.id} value={year.name}>{year.name}</option>)}</FilterSelect>

        <FilterSelect aria-label="Status riwayat penugasan" value={state.status} onChange={event => state.setStatus(event.target.value)}><option value="">Semua status</option>{Object.entries(ASSIGNMENT_HISTORY_STATUSES).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</FilterSelect>
        {(state.query || state.year || state.status) && <button type="button" className="data-reset" onClick={state.reset}>Reset</button>}
      </DataToolbar>
      {state.selectedCount > 0 && <div className="assignment-history-selection"><span>{state.selectedCount} guru/tahun dipilih</span>{!state.allFilteredSelected && <button type="button" onClick={state.selectFiltered}>Pilih semua {state.total} hasil filter</button>}<button type="button" onClick={state.clearSelection}>Batalkan pilihan</button></div>}
      <div className="data-table-scroll" role="region" aria-label="Tabel riwayat penugasan" tabIndex={0}><table className="data-table assignment-history-table">
        <colgroup><col className="history-col-check" /><col className="history-col-number" /><col className="history-col-year" /><col className="history-col-code" /><col className="history-col-teacher" /><col className="history-col-niy" /><col className="history-col-class" /><col /><col /><col className="history-col-status" /><col className="history-col-action" /></colgroup>
        <thead><tr><th scope="col"><input type="checkbox" aria-label="Pilih semua riwayat di halaman ini" checked={state.allPageSelected} ref={node => { if (node) node.indeterminate = state.partlyPageSelected; }} onChange={state.togglePage} /></th>{["No", "Tahun Ajaran", "Kode Guru", "Guru", "NIY", "Wali Kelas", "Jabatan", "Guru Mapel", "Status", "Aksi"].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>{state.shown.map((row, index) => <tr key={row.id} className={state.isSelected(row.id) ? "is-selected" : ""} aria-selected={state.isSelected(row.id)}><td><input type="checkbox" aria-label={`Pilih riwayat ${row.teacher.nama} ${row.year}`} checked={state.isSelected(row.id)} onChange={() => state.toggleRow(row.id)} /></td><td>{state.start + index + 1}</td><td className="teacher-nowrap">{row.year}</td><td className="teacher-nowrap">{row.teacher.kode_guru || "—"}</td><td><div className="assignment-history-teacher"><strong>{row.teacher.nama}</strong></div></td><td className="assignment-history-niy">{row.teacher.nip_niy || "—"}</td><td>{row.wali.length ? <button type="button" className="assignment-history-role-summary" onClick={() => state.openDetail(row)}><span>{row.wali[0]}</span>{row.wali.length > 1 && <span className="assignment-history-role-count">+{row.wali.length - 1}</span>}</button> : "—"}</td><td>{row.roles.length ? <button type="button" className="assignment-history-role-summary" onClick={() => state.openDetail(row)} aria-label={`Lihat ${row.roles.length} jabatan ${row.teacher.nama} tahun ${row.year}`}><span>{row.roles[0]}</span>{row.roles.length > 1 && <span className="assignment-history-role-count">+{row.roles.length - 1}</span>}</button> : "—"}</td><td>{row.subjects.length ? <button type="button" className="assignment-history-role-summary" onClick={() => state.openDetail(row)}><span>{row.subjects[0]}</span>{row.subjects.length > 1 && <span className="assignment-history-role-count">+{row.subjects.length - 1}</span>}</button> : "—"}</td><td><span className="assignment-history-status" data-state={row.status}>{ASSIGNMENT_HISTORY_STATUSES[row.status]}</span></td><td><RowActionMenu label={`Aksi riwayat ${row.teacher.nama} ${row.year}`} items={[{ label: "Detail", icon: "eye", onSelect: () => state.openDetail(row) }, { label: "Salin Penugasan", icon: "copy", onSelect: () => state.openRowCopy(row) }]} /></td></tr>)}{!state.shown.length && <tr><td colSpan={11} className="assignment-history-empty">{state.query || state.year || state.status ? "Tidak ada penugasan sesuai filter." : "Belum ada penugasan yang tercatat."}</td></tr>}</tbody>
      </table></div>
      <Pagination label="Halaman Riwayat Penugasan" page={state.currentPage} pages={state.pages} total={state.total} start={state.start} end={state.start + state.shown.length} onChange={state.setPage} pageSize={state.pageSize} pageSizes={TEACHER_PAGE_SIZES} onPageSizeChange={state.setPageSize} includeAll />
    </section>
    {state.detail && <AssignmentHistoryDetail row={state.detail} onClose={state.closeDetail} />}
    {state.carryForward.draft && <AssignmentCarryForwardDialog state={state.carryForward} />}
  </section>;
}
