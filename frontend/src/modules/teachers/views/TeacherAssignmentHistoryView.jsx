"use client";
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
  return <section className="master-data-page">
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon name="clock-rotate-left" /></span><div><div className="page-heading-title-row"><h1>Riwayat Penugasan</h1><span className="page-heading-category">Master Data</span><InfoHint label="Informasi riwayat penugasan" title="Penugasan guru per tahun"><p>Menampilkan penugasan wali kelas dan jabatan/koordinator per tahun dari data yang tersedia. Satu baris mewakili satu guru pada satu tahun.</p><p>Tersedia contoh dummy 2024/2025 dan 2025/2026 yang terhubung dengan menu Wali Kelas dan Master Jabatan. Tahun aktif awal tetap tanpa penugasan.</p><p>Pilih guru dari satu tahun, lalu Salin ke Tahun Aktif untuk melanjutkan sebagian atau seluruh penugasannya. Konflik diperiksa di pratinjau.</p><p>Data mengikuti perubahan pada menu Wali Kelas dan Master Jabatan; ini bukan catatan setiap pengeditan. Guru yang dihapus atau penugasan yang dilepas tidak lagi muncul. Data masih sementara di memori frontend.</p></InfoHint></div><Breadcrumb items={[{ label: "Beranda", href: "/home", icon: "/icons/home-alt.svg" }, { label: "Riwayat Penugasan" }]} /></div></header>
    <section className="data-card" aria-label="Riwayat penugasan guru">
      <DataToolbar label="Toolbar riwayat penugasan" search={<label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari riwayat penugasan" placeholder="Cari guru, kelas, atau jabatan..." value={state.query} onValueChange={state.setQuery} /></label>} actions={[{ id: "export", icon: "file-excel", onClick: state.exportHistory }, { id: "copy", label: "Salin ke Tahun Aktif", icon: "copy", tone: "assignment", onClick: state.openCopy }]}>
        <PageSizeSelect value={state.pageSize} sizes={TEACHER_PAGE_SIZES} includeAll onChange={state.setPageSize} />
        <FilterSelect className="data-filter-year" aria-label="Tahun riwayat penugasan" value={state.year} onChange={event => state.setYear(event.target.value)}><option value="">Semua tahun ajaran</option>{state.years.map(year => <option key={year.id} value={year.name}>{year.name}</option>)}</FilterSelect>

        {(state.query || state.year) && <button type="button" className="data-reset" onClick={state.reset}>Reset</button>}
      </DataToolbar>
      {state.selectedCount > 0 && <div className="assignment-history-selection"><span>{state.selectedCount} guru/tahun dipilih</span>{!state.allFilteredSelected && <button type="button" onClick={state.selectFiltered}>Pilih semua {state.total} hasil filter</button>}<button type="button" onClick={state.clearSelection}>Batalkan pilihan</button></div>}
      <div className="data-table-scroll" role="region" aria-label="Tabel riwayat penugasan" tabIndex={0}><table className="data-table assignment-history-table">
        <colgroup><col className="history-col-check" /><col className="history-col-number" /><col className="history-col-year" /><col className="history-col-teacher" /><col className="history-col-niy" /><col className="history-col-class" /><col /><col className="history-col-action" /></colgroup>
        <thead><tr><th scope="col"><input type="checkbox" aria-label="Pilih semua riwayat di halaman ini" checked={state.allPageSelected} ref={node => { if (node) node.indeterminate = state.partlyPageSelected; }} onChange={state.togglePage} /></th>{["No", "Tahun Ajaran", "Guru", "NIY", "Wali Kelas", "Jabatan", "Aksi"].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
        <tbody>{state.shown.map((row, index) => <tr key={row.id} className={state.isSelected(row.id) ? "is-selected" : ""} aria-selected={state.isSelected(row.id)}><td><input type="checkbox" aria-label={`Pilih riwayat ${row.teacher.nama} ${row.year}`} checked={state.isSelected(row.id)} onChange={() => state.toggleRow(row.id)} /></td><td>{state.start + index + 1}</td><td className="teacher-nowrap">{row.year}</td><td><div className="assignment-history-teacher"><strong>{row.teacher.nama}</strong></div></td><td className="assignment-history-niy">{row.teacher.nip_niy || "—"}</td><td>{row.wali.join(", ") || "—"}</td><td>{row.roles.length ? <button type="button" className="assignment-history-role-summary" onClick={() => state.openDetail(row)} aria-label={`Lihat ${row.roles.length} jabatan ${row.teacher.nama} tahun ${row.year}`}><span>{row.roles[0]}</span>{row.roles.length > 1 && <span className="assignment-history-role-count">+{row.roles.length - 1}</span>}</button> : "—"}</td><td><RowActionMenu label={`Aksi riwayat ${row.teacher.nama} ${row.year}`} items={[{ label: "Detail", icon: "eye", onSelect: () => state.openDetail(row) }, { label: "Salin Penugasan", icon: "copy", onSelect: () => state.openRowCopy(row) }]} /></td></tr>)}{!state.shown.length && <tr><td colSpan={8} className="assignment-history-empty">{state.query || state.year ? "Tidak ada penugasan sesuai filter." : "Belum ada penugasan yang tercatat."}</td></tr>}</tbody>
      </table></div>
      <Pagination label="Halaman Riwayat Penugasan" page={state.currentPage} pages={state.pages} total={state.total} start={state.start} end={state.start + state.shown.length} onChange={state.setPage} pageSize={state.pageSize} pageSizes={TEACHER_PAGE_SIZES} onPageSizeChange={state.setPageSize} includeAll />
    </section>
    {state.detail && <AssignmentHistoryDetail row={state.detail} onClose={state.closeDetail} />}
    {state.carryForward.draft && <AssignmentCarryForwardDialog state={state.carryForward} />}
  </section>;
}
