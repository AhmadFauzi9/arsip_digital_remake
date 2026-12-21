"use client";
import PageSizeSelect from "@/components/ui/PageSizeSelect";

import ActionToolbar from "@/components/ui/ActionToolbar";
import { WALI_LEVELS, WALI_PAGE_SIZES } from "../models/waliKelas";
import Icon from "@/components/ui/Icon";
import InfoHint from "@/components/ui/InfoHint";
import ClearableInput from "@/components/ui/ClearableInput";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Pagination from "@/components/ui/Pagination";
import useWaliKelasController from "../controllers/useWaliKelasController";
import WaliKelasTable from "../components/WaliKelasTable";
import WaliKelasDialog from "../components/WaliKelasDialog";
import "@/styles/master-data.css";
import "@/styles/wali-kelas.css";

export default function WaliKelasView() {
  const state = useWaliKelasController();
  return <section className="master-data-page wali-page">
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon src="/icons/toga.svg" /></span>
      <div><div className="page-heading-title-row"><h1>Wali Kelas</h1><span className="page-heading-category">Master Data</span><InfoHint label="Informasi wali kelas" title="Penugasan wali kelas"><p>Satu kelas memiliki satu wali, dan satu guru memegang satu kelas pada tahun yang dipilih. Guru yang ditugaskan di kelas lain tidak dapat dipilih.</p><p>Daftar kelas/tahun mengikuti Pengaturan Master. Identitas dan nomor HP mengikuti Data Guru. Jabatan Wali Kelas saja belum menentukan kelas atau tahun penugasan. Penugasan tahun lain tidak ikut berubah.</p><p>Username dan sandi memakai akun contoh yang sama dengan Data Guru. Reset sandi/status akun berlaku pada guru tersebut; Hapus hanya melepas penugasan yang dipilih.</p><p>Data hanya sementara selama navigasi dalam tab ini. Reload atau logout mengembalikan data awal.</p></InfoHint></div><Breadcrumb items={[{ label: "Beranda", href: "/home", icon: "/icons/home-alt.svg" }, { label: "Wali Kelas" }]} /></div>

    </header>
    <section className="data-card" aria-label="Penugasan wali kelas">
      <div className="data-toolbar"><div className="data-filters wali-filters">
        <PageSizeSelect value={state.pageSize} sizes={WALI_PAGE_SIZES} onChange={state.setPageSize} />
        <select aria-label="Urutkan wali kelas" value={state.sort} onChange={event => state.setSort(event.target.value)}><option value="">Urutkan</option><option value="class">Kelas A → Z</option><option value="teacher">Nama A → Z</option></select>
        <select aria-label="Tingkat wali kelas" value={state.level} onChange={event => state.setLevel(event.target.value)}><option value="">Tingkat</option>{WALI_LEVELS.map(level => <option key={level.value} value={level.value}>{level.label}</option>)}</select>
        <select aria-label="Bagian kelas" value={state.section} onChange={event => state.setSection(event.target.value)}><option value="">Bagian</option>{state.sections.map(section => <option key={section}>{section}</option>)}</select>
        <select aria-label="Tahun pelajaran kelas" value={state.year} onChange={event => state.setYear(event.target.value)}><option value="">Pilih tahun ajaran</option>{state.years.map(year => <option key={year.id} value={year.name}>{year.name}</option>)}</select>
        <label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput aria-label="Cari wali kelas" type="search" placeholder="Cari kelas, nama wali, atau no. telp..." value={state.query} onValueChange={state.setQuery} /></label>
      </div><ActionToolbar label="Aksi wali kelas" actions={[
        { id: "edit", label: "Edit Terpilih", icon: "pen-to-square", onClick: () => state.openToolbarAction("bulk-edit") },
        { id: "import", label: "Impor Excel Wali Kelas", tooltip: "Impor Excel", icon: "upload", onClick: () => state.openToolbarAction("import") },
        { id: "export", label: "Ekspor Excel Wali Kelas", tooltip: "Ekspor Excel", icon: "file-excel", onClick: () => state.openToolbarAction("export") },
        { id: "delete", label: "Hapus Terpilih", icon: "trash-can", onClick: () => state.openToolbarAction("bulk-remove") },
      ]} /></div>
      <WaliKelasTable state={state} />
      <Pagination page={state.currentPage} pages={state.pages} start={state.start} end={state.start + state.shown.length} total={state.filtered.length} onChange={state.setPage} label="Halaman Wali Kelas" pageSize={state.pageSize} pageSizes={WALI_PAGE_SIZES} onPageSizeChange={state.setPageSize} />
    </section>
    <WaliKelasDialog key={state.dialog ? `${state.dialog.kind}-${state.dialog.row?.id || "new"}` : "closed"} state={state} />
  </section>;
}
