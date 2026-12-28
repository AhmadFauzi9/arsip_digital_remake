"use client";
import ClassSectionFilters from "@/components/ui/ClassSectionFilters";
import Link from "next/link";
import { teacherBreadcrumbItems, teacherPageIconProps } from "@/utils/teacherNavigation";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ClearableInput from "@/components/ui/ClearableInput";
import DataToolbar from "@/components/ui/DataToolbar";
import FilterSelect from "@/components/ui/FilterSelect";
import Icon from "@/components/ui/Icon";
import InfoHint from "@/components/ui/InfoHint";
import PageAddButton from "@/components/ui/PageAddButton";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";
import RowActionMenu from "@/components/ui/RowActionMenu";
import TeacherAccountCells from "@/modules/teachers/components/TeacherAccountCells";
import TeacherEmploymentBadge from "@/modules/teachers/components/TeacherEmploymentBadge";
import useSubjectTeachers from "../controllers/useSubjectTeachers";
import SubjectTeacherDialogs from "../components/SubjectTeacherDialogs";
import { SUBJECT_PAGE_SIZES, SUBJECT_SEMESTERS } from "../models/subjectTeachers";
import "@/styles/master-data.css";
import "@/styles/subject-teachers.css";

export default function SubjectTeachersView() {
  const state = useSubjectTeachers();
  if (!state.allowed) return <section className="data-card"><h1>Halaman khusus Admin</h1><p className="data-note">Guru Mapel tersedia untuk Admin/Superuser.</p><Link href="/home">Kembali ke Dashboard</Link></section>;
  const f = state.filters, all = state.shown.length > 0 && state.shown.every(row => state.selected.includes(row.id));
  return <section className="master-data-page"><header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon {...teacherPageIconProps("/guru/mapel")} /></span><div><div className="page-heading-title-row"><h1>Guru Mapel</h1><span className="page-heading-category">Master Data</span><InfoHint label="Informasi Guru Mapel" title="Penugasan mengajar"><p>Guru dan akun memakai ID yang sama dengan Data Guru/Wali Kelas. Pilih tahun/semester untuk mengatur kelas dan mapel. Biodata serta akun tetap dikelola melalui Data Guru.</p><p>Daftar mapel mengikuti Mata Pelajaran pada Pengaturan. Mapel nonaktif hanya dipertahankan pada tugas lama. Akhiri menutup tugas mapel periode ini dan menyimpan riwayat, tanpa menonaktifkan akun. Integrasi nilai, leger dan backend RADISTER belum tersedia.</p></InfoHint></div><Breadcrumb items={teacherBreadcrumbItems("/guru/mapel")} /></div><PageAddButton label="Tambah Penugasan" onClick={() => state.open("add")} /></header>
    <section className="data-card" aria-label="Daftar Guru Mapel"><DataToolbar label="Aksi Guru Mapel" search={<label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari guru mapel" placeholder="Cari kode, guru, username, kelas, mapel..." value={f.query} onValueChange={value => state.changeFilter("query", value)} /></label>} actions={[
      { id: "edit", icon: "pen-to-square", onClick: () => state.open("edit") }, { id: "import", icon: "upload", onClick: () => state.open("import") }, { id: "export", icon: "file-excel", onClick: () => state.excel() }, { id: "delete", label: "Akhiri Terpilih", icon: "trash-can", onClick: () => state.open("end") },
    ]}>
      <PageSizeSelect value={state.pageSize} sizes={SUBJECT_PAGE_SIZES} includeAll onChange={state.setPageSize} />
      <FilterSelect aria-label="Mapel Guru Mapel" value={f.subjectId} onChange={event => state.changeFilter("subjectId", event.target.value)}><option value="">Semua mapel</option>{state.subjects.filter(row => !row.removed).map(row => <option key={row.id} value={row.id}>{row.name}{!row.active ? " — Nonaktif" : ""}</option>)}</FilterSelect>
      <ClassSectionFilters classes={state.master.classes} grade={f.grade} section={f.section} onChange={state.setClassFilter} />
      <FilterSelect aria-label="Status tugas Guru Mapel" value={f.status} onChange={event => state.changeFilter("status", event.target.value)}><option value="">Semua guru</option><option value="assigned">Ada tugas</option><option value="empty">Tanpa tugas</option></FilterSelect>
      <FilterSelect className="data-filter-year" aria-label="Tahun Guru Mapel" value={f.year} onChange={event => state.changeFilter("year", event.target.value)}>{state.master.years.map(row => <option key={row.id} value={row.name}>{row.name}</option>)}</FilterSelect>
      <FilterSelect aria-label="Semester Guru Mapel" value={f.semester} onChange={event => state.changeFilter("semester", event.target.value)}>{SUBJECT_SEMESTERS.map(value => <option key={value}>{value}</option>)}</FilterSelect>
    </DataToolbar>
      <div className="data-table-scroll" role="region" aria-label="Tabel Guru Mapel" tabIndex={0}><table className="data-table subject-teachers-table"><caption className="sr-only">Guru dan penugasan mengajar per periode</caption><thead><tr><th><input type="checkbox" aria-label="Pilih semua Guru Mapel di halaman" checked={all} ref={node => { if (node) node.indeterminate = !all && state.shown.some(row => state.selected.includes(row.id)); }} onChange={event => state.selectPage(event.target.checked)} /></th>{["No", "Kode Guru", "Nama", "NIP/NIY", "Penugasan", "Username", "Password", "Kepegawaian", "Aksi"].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead><tbody>{state.shown.map((row, index) => <tr key={row.id} className={state.selected.includes(row.id) ? "is-selected" : ""}><td><input type="checkbox" aria-label={`Pilih Guru Mapel ${row.nama}`} checked={state.selected.includes(row.id)} onChange={event => state.select(row.id, event.target.checked)} /></td><td>{state.start + index + 1}</td><td className="teacher-nowrap">{row.kode_guru || "—"}</td><td><button type="button" className="teacher-name" onClick={() => state.open("detail", row)}>{row.nama}</button></td><td>{row.nip_niy || "—"}</td><td>{row.items.length ? <button type="button" className="subject-task-summary" onClick={() => state.open("detail", row)}><span>{state.subjects.find(subject => subject.id === row.items[0].subjectId)?.name} · {state.master.classes.find(klass => klass.id === row.items[0].classId)?.name}</span>{row.items.length > 1 && <small>+{row.items.length - 1}</small>}</button> : "—"}</td><TeacherAccountCells teacher={row} visible={state.account.isPasswordVisible(row.id)} onToggle={() => state.account.togglePassword(row.id)} onReset={() => state.openAccount("password", row)} onDeactivate={() => state.openAccount("status", row)} /><td><TeacherEmploymentBadge teacher={row} /></td><td><RowActionMenu label={`Aksi Guru Mapel ${row.nama}`} items={[{ label: "Detail", icon: "eye", onSelect: () => state.open("detail", row) }, { label: "Edit", icon: "pen-to-square", onSelect: () => state.open("edit", row) }, { label: "Akhiri", icon: "trash-can", danger: true, onSelect: () => state.open("end", row) }]} /></td></tr>)}{!state.shown.length && <tr><td colSpan={10}>Tidak ada guru sesuai filter.</td></tr>}</tbody></table></div>
      <Pagination page={state.currentPage} pages={state.pages} total={state.rows.length} start={state.start} end={state.start + state.shown.length} onChange={state.setPage} label="Halaman Guru Mapel" pageSize={state.pageSize} pageSizes={SUBJECT_PAGE_SIZES} onPageSizeChange={state.setPageSize} includeAll />
    </section><p className="data-preview-caption">Data dummy · Penugasan dan akun masih pratinjau frontend.</p><SubjectTeacherDialogs state={state} />
  </section>;
}
