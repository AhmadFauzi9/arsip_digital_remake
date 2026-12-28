"use client";
import { MENU_ICONS } from "@/utils/menuIcons";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Icon from "@/components/ui/Icon";
import DataToolbar from "@/components/ui/DataToolbar";
import FilterSelect from "@/components/ui/FilterSelect";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";
import RowActionMenu from "@/components/ui/RowActionMenu";
import FormDialog from "@/components/ui/FormDialog";
import ClearableInput from "@/components/ui/ClearableInput";
import useDiplomaHistory from "../controllers/useDiplomaHistory";
import {HISTORY_COLUMNS} from "../models/history";
import "@/styles/master-data.css";
import "@/styles/diplomas.css";
const SIZES=[10,25,50,100];
const MONTHS=["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
export default function DiplomaHistoryView(){
 const s=useDiplomaHistory(),checked=s.shown.length>0&&s.shown.every(r=>s.selected.includes(r.id));
 if(!s.allowed)return <section className="data-card"><h1>Halaman khusus Admin/Superuser</h1></section>;
 return <section className="master-data-page"><header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon src={MENU_ICONS.calendar}/></span><div><h1>Riwayat Ijazah</h1><Breadcrumb items={[{label:"Beranda",href:"/home"},{label:"Riwayat Ijazah"}]}/></div></header>
 <section className="data-card"><DataToolbar label="Aksi Riwayat Ijazah" actions={[{id:"export",icon:"file-excel",onClick:s.exportData},{id:"delete",label:"Hapus Log",icon:"trash-can",onClick:()=>s.openDelete()}]} search={<label className="data-search ui-focus-shell"><Icon name="magnifying-glass"/><ClearableInput aria-label="Cari riwayat ijazah" placeholder="Cari nama, NISN, nomor, atau pengubah..." value={s.query} onValueChange={s.setQuery}/></label>}>
 <PageSizeSelect value={s.size} sizes={SIZES} includeAll onChange={s.setSize}/>
 <FilterSelect aria-label="Urutkan riwayat ijazah" value={s.sort} onChange={e=>s.setSort(e.target.value)}><option value="date_desc">Waktu ↓</option><option value="date_asc">Waktu ↑</option><option value="nisn_asc">NISN ↑</option><option value="nisn_desc">NISN ↓</option></FilterSelect>
 <FilterSelect aria-label="Tanggal perubahan" value={s.day} onChange={e=>s.setDay(e.target.value)}><option value="">Tanggal</option>{Array.from({length:31},(_,i)=><option key={i} value={String(i+1).padStart(2,"0")}>{i+1}</option>)}</FilterSelect>
 <FilterSelect aria-label="Bulan perubahan" value={s.month} onChange={e=>s.setMonth(e.target.value)}><option value="">Bulan</option>{MONTHS.map((name,i)=><option key={name} value={String(i+1).padStart(2,"0")}>{name}</option>)}</FilterSelect>
 <FilterSelect aria-label="Tahun perubahan" value={s.year} onChange={e=>s.setYear(e.target.value)}><option value="">Tahun</option>{s.years.map(year=><option key={year}>{year}</option>)}</FilterSelect>
 </DataToolbar>
 <div className="data-table-scroll"><table className="data-table diploma-history-table"><thead><tr><th rowSpan={2}><input type="checkbox" aria-label="Pilih semua riwayat halaman ini" checked={checked} ref={el=>{if(el)el.indeterminate=!checked&&s.shown.some(r=>s.selected.includes(r.id));}} onChange={e=>s.selectPage(e.target.checked)}/></th><th rowSpan={2}>No</th>{HISTORY_COLUMNS.map(c=><th key={c.key} data-history-field={c.key} scope="colgroup" colSpan={2}>{c.label}</th>)}<th rowSpan={2}>Pengubah</th><th data-history-field="date" rowSpan={2}>Waktu Perubahan</th><th data-history-field="actions" rowSpan={2}>Aksi</th></tr><tr>{HISTORY_COLUMNS.map(c=><ComparisonHeadings key={c.key} field={c.key}/>)}</tr></thead>
 <tbody>{s.shown.map((r,i)=><tr key={r.id} className={s.selected.includes(r.id)?"is-selected":""}><td><input type="checkbox" aria-label={`Pilih riwayat ${r.after.nama} ${r.id}`} checked={s.selected.includes(r.id)} onChange={e=>s.select(r.id,e.target.checked)}/></td><td>{s.start+i+1}</td>{r.cells.map(c=><DiffCells key={c.key} cell={c}/>)}<td>{r.actor}</td><td data-history-field="date">{r.dateLabel}</td><td data-history-field="actions"><RowActionMenu label={`Aksi riwayat ${r.after.nama}`} items={[{label:"Hapus Log",icon:"trash-can",danger:true,onSelect:()=>s.openDelete(r)}]}/></td></tr>)}{!s.shown.length&&<tr><td colSpan={21}>Belum ada riwayat ijazah sesuai filter.</td></tr>}</tbody></table></div>
 <Pagination label="Halaman Riwayat Ijazah" page={s.page} pages={s.pages} total={s.total} start={s.start} end={s.start+s.shown.length} onChange={s.setPage} pageSize={s.size} pageSizes={SIZES} onPageSizeChange={s.setSize} includeAll/>
 </section><p className="data-preview-caption">Data dummy dan perubahan pratinjau. Merah: nilai lama; hijau: nilai baru. Tanda — pada Sesudah berarti tidak berubah. Filter memakai tanggal perubahan, bukan tahun ajaran.</p>
 {s.pending&&<FormDialog title="Hapus Log Ijazah" onClose={s.close} footer={<><button type="button" onClick={s.close}>Batal</button><button type="button" className="data-danger" onClick={s.remove}>Hapus Log</button></>}><p>Hapus {s.pending.length} log perubahan dari pratinjau? Arsip dan PDF ijazah tidak ikut dihapus.</p></FormDialog>}
 </section>;
}
function ComparisonHeadings({field}){return <><th data-history-field={field} scope="col">Sebelum</th><th data-history-field={field} scope="col">Sesudah</th></>;}
function DiffCells({cell}){return <><td data-history-field={cell.key}><span className={cell.changed?"diploma-diff-before":"diploma-diff-same"}>{cell.before}</span></td><td data-history-field={cell.key}><span className={cell.changed?"diploma-diff-after":"diploma-diff-same"}>{cell.after}</span></td></>;}
