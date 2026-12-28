"use client";
import ClassSectionFilters from "@/components/ui/ClassSectionFilters";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Icon from "@/components/ui/Icon";
import InfoHint from "@/components/ui/InfoHint";
import DataToolbar from "@/components/ui/DataToolbar";
import FilterSelect from "@/components/ui/FilterSelect";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";
import ClearableInput from "@/components/ui/ClearableInput";
import RowActionMenu from "@/components/ui/RowActionMenu";
import { MENU_ICONS, menuIconProps } from "@/utils/menuIcons";
import useGradeSubmissionsController from "../controllers/useGradeSubmissionsController";
import { hasUnsavedGrades, PREVIEW_KKM, submissionStatus } from "../models/grades";
import GradeTable from "../components/GradeTable";
import GradeDialogs from "../components/GradeDialogs";
import "@/styles/master-data.css";
import "@/styles/grade-submissions.css";

export default function GradeSubmissionsView() {
  const state = useGradeSubmissionsController(), { admin, context } = state;
  const actions = admin ? [{ id: "export", label: "Ekspor Excel", icon: "file-excel", onClick: state.excel }] : [
    { id: "import", label: "Impor DKN", icon: "file-import", onClick: () => state.open("import") },
    { id: "export", label: "Template DKN", icon: "file-excel", onClick: state.excel },
    { id: "quick", label: "Isi Cepat", icon: "pen-to-square", onClick: () => state.open("quick") },
    { id: "save", label: "Simpan Draft", icon: "floppy-disk", onClick: state.save },
    { id: "send", label: "Kirim Nilai", icon: "upload", onClick: () => state.open("send") },
  ];
  return <section className="data-page grade-submissions-page">
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon {...menuIconProps(MENU_ICONS.gradeSubmission)} /></span><div><div className="page-heading-title-row"><h1>Setor Nilai</h1><span className="page-heading-category">Penilaian</span><InfoHint label="Informasi Setor Nilai" title="Setor Nilai">Guru mengisi UH 1–5 dan STS sesuai penugasan aktif; Admin memantau. STS wajib untuk pengiriman, UH kosong tidak dihitung. KKM {PREVIEW_KKM} masih nilai contoh mengikuti RADISTER; pengaturan KKM belum dibuat. Data sementara dan belum dikirim ke server.</InfoHint></div><Breadcrumb items={[{ label: "Beranda", href: "/home", icon: "/icons/home-alt.svg" }, { label: "Setor Nilai" }]} /></div>{state.deadline && <div className="grade-deadline-badge" role="status"><Icon name="calendar-days" source="fontawesome" /><span>Batas kirim: <strong>{state.deadline}</strong> (WIB)</span></div>}</header>
    {!state.allowed ? <section className="data-card"><p>Setor Nilai tersedia untuk Admin, Superuser dan guru yang memiliki penugasan. Akun siswa tidak memiliki akses.</p></section> : <section className="data-card">
      <DataToolbar label="Aksi Setor Nilai" actions={actions} search={admin ? <label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput aria-label="Cari setoran" type="search" placeholder="Cari kode, guru, kelas, mapel..." value={state.query} onValueChange={state.setQuery} /></label> : null}>
        <PageSizeSelect value={state.pageSize} sizes={state.pageSizes} onChange={state.setPageSize} label="Setor Nilai: baris per halaman atas" />
        {admin ? <FilterSelect aria-label="Status setoran" value={state.status} onChange={event => state.setStatus(event.target.value)}><option value="">Semua status</option>{["Belum mengirim", "Draft tersimpan", "Sudah mengirim", "Perlu dikirim ulang"].map(value => <option key={value}>{value}</option>)}</FilterSelect>
          : <FilterSelect aria-label="Penugasan nilai" value={state.selected?.key || ""} onChange={event => state.setChoice(event.target.value)}><option value="" disabled>Pilih mata pelajaran</option>{state.rows.map(row => <option key={row.key} value={row.key}>{row.className} · {row.subjectName}</option>)}</FilterSelect>}
        <ClassSectionFilters classes={state.filterClasses} grade={state.level} section={state.section} onChange={state.setClassFilter} />
      </DataToolbar>
      {admin ? <div className="data-table-scroll" role="region" aria-label="Tabel status setoran" tabIndex={0}><table className="data-table grade-monitor-table"><thead><tr>{["No", "Kode", "Nama Guru", "Penugasan", "Status", "Aksi"].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead><tbody>{state.shown.map((row, index) => <tr key={row.key}><td>{state.start + index + 1}</td><td>{row.teacherCode || "—"}</td><td>{row.teacherName}</td><td><span className="grade-assignment-count">{row.classCount} kelas</span> · {row.subjectsText}</td><td><span className={`grade-status ${row.allSent ? "is-sent" : ""}`}>{row.status}</span></td><td><RowActionMenu label={`Aksi setoran ${row.teacherName}`} items={[{ label: "Detail", icon: "eye", onSelect: () => state.open("detail", row) }]} /></td></tr>)}{!state.shown.length && <tr><td colSpan={6}>Belum ada penugasan sesuai periode atau filter.</td></tr>}</tbody></table></div>
        : <>{context ? <div className="grade-context"><span>Daftar Nilai {state.selected.className} · {state.selected.subjectName}</span><span className={`grade-status ${!hasUnsavedGrades(context.entry, context.roster) && submissionStatus(context.entry, context.roster) === "Sudah mengirim" ? "is-sent" : "is-review"}`}>{hasUnsavedGrades(context.entry, context.roster) ? "Perubahan belum disimpan" : submissionStatus(context.entry, context.roster)}</span><span className="grade-kkm-note">KKM: {PREVIEW_KKM}</span>{context.issue && <span className="grade-blocked" role="status">{context.issue}</span>}</div> : <p className="data-note">Belum ada penugasan mengajar pada periode aktif. Hubungi Admin melalui menu Guru Mapel.</p>}<GradeTable students={state.shown} values={context?.entry.values || {}} start={state.start} onChange={state.edit} disabled={Boolean(context?.issue)} /></>}
      <Pagination page={state.currentPage} pages={state.pages} total={state.total} start={state.start} end={state.start + state.shown.length} onChange={state.setPage} label="Halaman Setor Nilai" pageSize={state.pageSize} pageSizes={state.pageSizes} onPageSizeChange={state.setPageSize} />
    </section>}
    <p className="data-preview-caption">Pratinjau frontend · Nilai dan setoran hanya sementara.</p><GradeDialogs state={state} />
  </section>;
}
