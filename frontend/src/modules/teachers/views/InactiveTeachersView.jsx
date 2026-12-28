"use client";
import Link from "next/link";
import { teacherBreadcrumbItems, teacherPageIconProps } from "@/utils/teacherNavigation";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ClearableInput from "@/components/ui/ClearableInput";
import DataToolbar from "@/components/ui/DataToolbar";
import FilterSelect from "@/components/ui/FilterSelect";
import FormDialog from "@/components/ui/FormDialog";
import Icon from "@/components/ui/Icon";
import InfoHint from "@/components/ui/InfoHint";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";
import RowActionMenu from "@/components/ui/RowActionMenu";
import StaticField from "@/components/ui/StaticField";
import useInactiveTeachers from "../controllers/useInactiveTeachers";
import TeacherAccountDialog from "../components/TeacherAccountDialog";
import TeacherEmploymentBadge from "../components/TeacherEmploymentBadge";
import { TEACHER_PAGE_SIZES, teacherDetailRows } from "../models/teachers";
import { inactiveTeacherDate } from "../models/inactiveTeachers";
import "@/styles/master-data.css";
import "@/styles/inactive-teachers.css";

export default function InactiveTeachersView() {
  const state = useInactiveTeachers(), teacher = state.dialog?.teacher;
  if (!state.allowed) return <section className="data-card"><h1>Halaman khusus Admin</h1><p className="data-note">Guru Nonaktif tersedia bagi Admin dan Superuser.</p><Link href="/home">Kembali ke Dashboard</Link></section>;
  return <section className="master-data-page">
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon {...teacherPageIconProps("/guru/nonaktif")} /></span><div><div className="page-heading-title-row"><h1>Guru Nonaktif</h1><span className="page-heading-category">Master Data</span><InfoHint label="Informasi Guru Nonaktif" title="Akun guru nonaktif"><p>Daftar ini membaca akun guru nonaktif dari Data Guru. Identitas dan penugasan tetap tersimpan. Status akun berbeda dari berakhirnya tugas guru.</p><p>Aktifkan Kembali mempertahankan username dan mereset sandi contoh, tanpa mengubah kepegawaian atau tugas. Pengakhiran tugas dilakukan terpisah melalui Wali Kelas/Master Jabatan. Autentikasi server belum diintegrasikan.</p></InfoHint></div><Breadcrumb items={teacherBreadcrumbItems("/guru/nonaktif")} /></div></header>
    <section className="data-card" aria-label="Daftar Guru Nonaktif"><DataToolbar label="Aksi Guru Nonaktif" search={<label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput type="search" aria-label="Cari guru nonaktif" placeholder="Cari kode, nama, NIY, username, alasan..." value={state.query} onValueChange={state.setQuery} /></label>} actions={[{ id: "refresh", label: "Muat Ulang", icon: "arrows-rotate", onClick: state.refresh }]}>
      <PageSizeSelect value={state.pageSize} sizes={TEACHER_PAGE_SIZES} includeAll onChange={state.setPageSize} />
      <FilterSelect aria-label="Urutkan guru nonaktif" value={state.sort} onChange={event => state.setSort(event.target.value)}><option value="name">Nama A–Z</option><option value="name-desc">Nama Z–A</option></FilterSelect>
    </DataToolbar>
      <div className="data-table-scroll" role="region" aria-label="Tabel Guru Nonaktif" tabIndex={0}><table className="data-table inactive-teachers-table"><caption className="sr-only">Akun guru nonaktif, tanggal dan alasan</caption><thead><tr>{["No", "Kode Guru", "Nama", "NIP/NIY", "Username", "Kepegawaian", "Tanggal Nonaktif", "Alasan", "Aksi"].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead><tbody>
        {state.shown.map((row, index) => <tr key={row.id}><td>{state.start + index + 1}</td><td className="teacher-nowrap">{row.kode_guru || "—"}</td><td><button type="button" className="teacher-name" onClick={() => state.open("detail", row)}>{row.nama}</button></td><td>{row.nip_niy || "—"}</td><td>{row.username || "—"}</td><td><TeacherEmploymentBadge teacher={row} /></td><td>{inactiveTeacherDate(row.inactiveAccount?.date)}</td><td className="inactive-teacher-reason">{row.inactiveAccount?.reason || "Belum ada catatan"}</td><td><RowActionMenu menuWidth={168} label={`Aksi guru nonaktif ${row.nama}`} items={[{ label: "Detail", icon: "eye", onSelect: () => state.open("detail", row) }, { label: "Aktifkan Kembali", icon: "user", onSelect: () => state.open("status", row) }]} /></td></tr>)}
        {!state.shown.length && <tr><td colSpan={9}>{state.query ? "Tidak ada guru nonaktif sesuai pencarian." : "Tidak ada akun guru nonaktif."}</td></tr>}
      </tbody></table></div>
      <Pagination page={state.currentPage} pages={state.pages} total={state.filtered.length} start={state.start} end={state.start + state.shown.length} onChange={state.setPage} label="Halaman Guru Nonaktif" pageSize={state.pageSize} pageSizes={TEACHER_PAGE_SIZES} onPageSizeChange={state.setPageSize} includeAll />
    </section><p className="data-preview-caption">Pratinjau frontend · Akun belum terhubung ke autentikasi server.</p>
    {state.dialog?.kind === "status" && <TeacherAccountDialog kind="status" teacher={teacher} onClose={state.close} onConfirm={state.confirm} />}
    {state.dialog?.kind === "detail" && <FormDialog title="Detail Guru Nonaktif" onClose={state.close} footer={<><button type="button" onClick={state.close}>Tutup</button><button type="button" className="data-primary" onClick={() => state.open("status", teacher)}>Aktifkan Kembali</button></>}><div className="data-detail-grid">{teacherDetailRows(teacher).map(item => <StaticField key={item.label} label={item.label} value={item.value} />)}<StaticField label="Tanggal Nonaktif" value={inactiveTeacherDate(teacher.inactiveAccount?.date)} /><StaticField className="teacher-inactive-full" label="Alasan" value={teacher.inactiveAccount?.reason || "Belum ada catatan"} /></div><p className="data-note">Riwayat tugas tetap tersedia di menu Riwayat Penugasan. Aktivasi akun tidak menyalin penugasan.</p></FormDialog>}
  </section>;
}
