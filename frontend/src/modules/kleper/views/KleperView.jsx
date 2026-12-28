"use client";
import ClassSectionFilters from "@/components/ui/ClassSectionFilters";
import {Fragment} from "react";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Icon from "@/components/ui/Icon";
import DataToolbar from "@/components/ui/DataToolbar";
import FilterSelect from "@/components/ui/FilterSelect";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";
import ClearableInput from "@/components/ui/ClearableInput";
import RowActionMenu from "@/components/ui/RowActionMenu";
import FormDialog from "@/components/ui/FormDialog";
import StaticField from "@/components/ui/StaticField";
import InfoHint from "@/components/ui/InfoHint";
import {MENU_ICONS} from "@/utils/menuIcons";
import {KLEPER_COLUMNS,KLEPER_LETTERS,KLEPER_PAGE_SIZES} from "../models/kleper";
import useKleper from "../controllers/useKleper";
import "@/styles/master-data.css";
import "@/styles/kleper.css";

export default function KleperView(){
 const s=useKleper();
 const masterFilter=(key,label,source)=><FilterSelect aria-label={label} value={s.filters[key]} onChange={e=>s.change(key,e.target.value)}><option value="">{label}</option>{s.master[source].map(r=><option key={r.id} value={source==="classes"?r.id:r.name}>{r.name}</option>)}</FilterSelect>;
 if(!s.allowed)return <section className="data-card"><h1>Halaman khusus Admin/Superuser</h1></section>;
 return <section className="master-data-page"><header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon src={MENU_ICONS.kleper}/></span><div><div className="page-heading-title-row"><h1>Kleper</h1><InfoHint label="Informasi Buku Kleper" title="Sumber data Kleper"><p>Data mengikuti Master Data Siswa berdasarkan ID siswa. Kelas masuk/keluar dan tahun masuk/keluar dilengkapi di biodata siswa, bukan di halaman ini. Data keluar siswa aktif ditampilkan kosong.</p><p>Ekspor dan Print memuat seluruh hasil filter, termasuk halaman lain. Tanpa filter, seluruh siswa diproses. Susunan huruf mengikuti contoh Buku Kleper Excel.</p></InfoHint></div><Breadcrumb items={[{label:"Beranda",href:"/home"},{label:"Buku Induk Siswa"},{label:"Kleper"}]}/></div></header>
 <section className="data-card"><DataToolbar label="Aksi Kleper" actions={[{id:"export",label:"Ekspor Excel",icon:"file-excel",onClick:()=>s.action("export")},{id:"print",label:"Print",icon:"print",onClick:()=>s.action("print")}]} search={<label className="data-search ui-focus-shell"><Icon name="magnifying-glass"/><ClearableInput aria-label="Cari siswa Kleper" placeholder="Cari nama, nomor induk, atau keterangan..." value={s.filters.query} onValueChange={v=>s.change("query",v)}/></label>}>
 <PageSizeSelect value={s.size} sizes={KLEPER_PAGE_SIZES} includeAll onChange={s.setSize}/>
 <FilterSelect aria-label="Huruf awal" value={s.filters.letter} onChange={e=>s.change("letter",e.target.value)}><option value="">Huruf A–Z</option>{[...KLEPER_LETTERS,"#"].map(letter=><option key={letter}>{letter}</option>)}</FilterSelect>
 <ClassSectionFilters context="masuk" classes={s.entryClasses} grade={s.filters.entryGrade} section={s.filters.entrySection} onChange={next=>s.setClassFilter("entry",next)} /><ClassSectionFilters context="keluar" classes={s.exitClasses} grade={s.filters.exitGrade} section={s.filters.exitSection} onChange={next=>s.setClassFilter("exit",next)} />{masterFilter("entryYear","Tahun masuk","years")}{masterFilter("exitYear","Tahun keluar","years")}
 </DataToolbar>
 <div className="data-table-scroll"><table className="data-table kleper-table"><thead><tr>{KLEPER_COLUMNS.map(c=><th key={c.key} scope="col">{c.label}</th>)}<th scope="col">Aksi</th></tr></thead><tbody>{s.groups.map(group=><Fragment key={group.letter}><tr className="kleper-letter-row"><th scope="rowgroup" colSpan={9}>BUKU KLEPER ({group.letter})</th></tr>{group.rows.map(row=><tr key={row.id} data-student-id={row.id}>{KLEPER_COLUMNS.map(c=><td key={c.key}>{row[c.key]||"—"}</td>)}<td><RowActionMenu label={`Aksi Kleper ${row.nama}`} items={[{label:"Detail",icon:"eye",onSelect:()=>s.setDetailId(row.id)}]}/></td></tr>)}</Fragment>)}{!s.total&&<tr><td colSpan={9}>Belum ada siswa sesuai filter Kleper.</td></tr>}</tbody></table></div>
 <Pagination label="Halaman Kleper" page={s.page} pages={s.pages} total={s.total} start={s.start} end={s.end} onChange={s.setPage} pageSize={s.size} pageSizes={KLEPER_PAGE_SIZES} onPageSizeChange={s.setSize} includeAll/>
 </section>
 {s.detail&&<FormDialog title="Detail Kleper" onClose={()=>s.setDetailId(null)} footer={<button type="button" onClick={()=>s.setDetailId(null)}>Tutup</button>}><div className="data-detail-grid"><StaticField label="ID Siswa" value={s.detail.id}/><StaticField label="Status Siswa" value={s.detail.status}/>{KLEPER_COLUMNS.filter(c=>c.key!=="number").map(c=><StaticField key={c.key} label={c.label} value={s.detail[c.key]||"—"}/>)}</div><p className="data-note">Mengikuti biodata pada Master Data Siswa. Perubahan data dilakukan di sana.</p></FormDialog>}
 </section>;
}
