"use client";
import Icon from "@/components/ui/Icon";
import Breadcrumb from "@/components/ui/Breadcrumb";
import InfoHint from "@/components/ui/InfoHint";
import DataToolbar from "@/components/ui/DataToolbar";
import ClassSectionFilters from "@/components/ui/ClassSectionFilters";
import FilterSelect from "@/components/ui/FilterSelect";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";
import ClearableInput from "@/components/ui/ClearableInput";
import { MENU_ICONS, menuIconProps } from "@/utils/menuIcons";
import useLedgerController from "../controllers/useLedgerController";
import LedgerDialog from "../components/LedgerDialog";
import { PREVIEW_KKM } from "../../grade-submissions/models/grades";
import LedgerTable from "../components/LedgerTable";
import "@/styles/master-data.css";
import "@/styles/ledger.css";

export default function LedgerView() {
  const s = useLedgerController(), c = s.context;
  const actions = [...(s.admin ? [{ id: "import", label: "Impor DKN", icon: "file-import", onClick: () => s.open("import") }] : []), { id: "export", label: "Ekspor Excel", icon: "file-excel", onClick: () => s.output("export") }, { id: "save", label: "Simpan Leger", icon: "floppy-disk", onClick: s.save }, { id: "lock", label: c.state.locked ? "Buka Kunci" : "Kunci Leger", icon: c.state.locked ? "lock-open" : "lock", onClick: () => s.open(c.state.locked ? "unlock" : "lock") }, { id: "print", label: "Cetak Raport", icon: "print", onClick: () => s.open("reports") }];
  return <section className="data-page ledger-page">
    <header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon {...menuIconProps(MENU_ICONS.ledger)} /></span><div><div className="page-heading-title-row"><h1>Leger Nilai</h1><span className="page-heading-category">Penilaian</span><InfoHint label="Informasi Leger Nilai" title="Leger Nilai">Rekap nilai akhir dari setoran guru, bukan draft. Wali Kelas mengelola kelasnya; Admin/Superuser dapat memeriksa dan mengoreksi. Semua mapel aktif wajib lengkap sebelum dikunci. KKM masih contoh {PREVIEW_KKM}; penerbitan raport dan backend belum dihubungkan.</InfoHint></div><Breadcrumb items={[{ label: "Beranda", href: "/home", icon: "/icons/home-alt.svg" }, { label: "Leger Nilai" }]} /></div></header>
    <section className="data-card">
      <DataToolbar label="Aksi Leger Nilai" actions={actions} search={<label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput aria-label="Cari siswa leger" type="search" placeholder="Cari nama atau NIS..." value={s.query} onValueChange={s.setQuery} /></label>}>
        <PageSizeSelect value={s.pageSize} sizes={s.pageSizes} onChange={s.setPageSize} label="Leger: baris per halaman atas" />
        <FilterSelect aria-label="Kelengkapan nilai" value={s.status} onChange={event => s.setStatus(event.target.value)}><option value="">Status Nilai</option><option value="complete">Nilai Lengkap ({c.complete})</option><option value="missing">Belum Lengkap ({c.rows.length - c.complete})</option><option value="below">Nilai &lt; {PREVIEW_KKM} (Remidi)</option></FilterSelect>
        <ClassSectionFilters classes={s.classes} grade={s.filter.grade} section={s.filter.section} onChange={s.setFilter} />
      </DataToolbar>
      {s.issue && <p className="data-note" role="status">{s.issue}</p>}
      {c.stale && <p className="data-note" role="status">Data siswa, mapel atau penugasan berubah sejak dikunci. Buka kunci dan periksa kembali sebelum mengunci ulang.</p>}
      <div className="ledger-table-heading">
        <div className="ledger-tabs" role="tablist" aria-label="Isi Leger">
          <button type="button" role="tab" id="ledger-tab-nilai" aria-controls="ledger-panel" aria-selected={s.tab === "nilai"} onClick={() => s.setTab("nilai")}><Icon name="book-open" source="fontawesome" aria-hidden="true" />Nilai {c.subjects.length} Mapel</button>
          <button type="button" role="tab" id="ledger-tab-pendukung" aria-controls="ledger-panel" aria-selected={s.tab === "pendukung"} onClick={() => s.setTab("pendukung")}><Icon name="clipboard-check" source="fontawesome" aria-hidden="true" />Ekskul, Akhlak & Absensi</button>
        </div>
        <span className="ledger-table-status">{c.state.locked ? "Nilai dikunci · Hanya baca" : s.issue ? "Hanya baca" : "Nilai dapat diedit"}<InfoHint label="Informasi kunci leger" title="Kunci Leger">{s.issue || (c.state.locked ? "Nilai dan data kepribadian terkunci. Buka Kunci melalui toolbar untuk memperbaiki atau menerima setoran ulang." : "Nilai dan data kepribadian masih dapat diedit. Setelah seluruh nilai lengkap dan diperiksa, pilih Kunci Leger pada toolbar.")}</InfoHint></span>
      </div>
      <div id="ledger-panel" role="tabpanel" aria-labelledby={`ledger-tab-${s.tab}`}><LedgerTable key={s.tab} state={s} /></div>
      <Pagination page={s.currentPage} pages={s.pages} total={s.rows.length} start={s.start} end={s.start + s.shown.length} onChange={s.setPage} label="Halaman Leger Nilai" pageSize={s.pageSize} pageSizes={s.pageSizes} onPageSizeChange={s.setPageSize} />
    </section><p className="data-preview-caption">{c.state.example ? "Data dummy · Nilai dan identitas fiktif untuk pratinjau. " : "Pratinjau frontend · "}Nilai dan data pendukung hanya sementara. {c.state.locked ? "" : c.dirty ? "Periksa lalu Simpan Leger." : "Leger sudah disimpan."}</p><LedgerDialog state={s} />
  </section>;
}
