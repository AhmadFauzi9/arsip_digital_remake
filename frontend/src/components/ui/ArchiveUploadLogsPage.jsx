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
import ArchiveDescriptionBadge from "@/components/ui/ArchiveDescriptionBadge";
import {ARCHIVE_UPLOAD_STATUSES,archiveUploadTone} from "@/utils/archiveUploadLogs";
import {formatArchiveDate} from "@/utils/archiveDateTime";
import "@/styles/master-data.css";
import "@/styles/components/archive-upload-logs.css";
const SIZES=[10,25,50,100];
function Status({status}){return <ArchiveDescriptionBadge value={ARCHIVE_UPLOAD_STATUSES[status]} tone={archiveUploadTone(status)}/>;}
export default function ArchiveUploadLogsPage({state:s,title,entityLabel}){
 const checked=s.shown.length>0&&s.shown.every(r=>s.selected.includes(r.id));
 const calendar=(key,label,values)=><FilterSelect aria-label={label} value={s.filters[key]} onChange={e=>s.change(key,e.target.value)}><option value="">{label}</option>{values.map(v=><option key={v}>{v}</option>)}</FilterSelect>;
 if(!s.allowed)return <section className="data-card"><h1>Halaman khusus Admin/Superuser</h1></section>;
 return <section className="master-data-page"><header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon src={MENU_ICONS.uploadLog}/></span><div><h1>{title}</h1><Breadcrumb items={[{label:"Beranda",href:"/home"},{label:title}]}/></div></header>
 <section className="data-card"><DataToolbar label={`Aksi ${title}`} search={<label className="data-search ui-focus-shell"><Icon name="magnifying-glass"/><ClearableInput aria-label={`Cari log upload ${entityLabel}`} placeholder="Cari batch, nama file, atau keterangan..." value={s.filters.query} onValueChange={v=>s.change("query",v)}/></label>} actions={[{id:"export",icon:"file-excel",onClick:s.exportData},{id:"delete",label:"Hapus Log",icon:"trash-can",onClick:()=>s.openDelete()}]}>
 <PageSizeSelect value={s.size} sizes={SIZES} includeAll onChange={s.setSize}/>
 <FilterSelect aria-label={`Urutkan log ${entityLabel}`} value={s.filters.sort} onChange={e=>s.change("sort",e.target.value)}><option value="date_desc">Tanggal ↓</option><option value="date_asc">Tanggal ↑</option><option value="name_asc">Nama File A–Z</option><option value="name_desc">Nama File Z–A</option></FilterSelect>
 {calendar("day","Tanggal",Array.from({length:31},(_,i)=>String(i+1).padStart(2,"0")))}{calendar("month","Bulan",Array.from({length:12},(_,i)=>String(i+1).padStart(2,"0")))}{calendar("year","Tahun",s.years)}
 <label className="data-filter-text ui-focus-shell"><ClearableInput aria-label={`Filter alasan upload ${entityLabel}`} placeholder="Filter alasan..." value={s.filters.reason} onValueChange={v=>s.change("reason",v)}/></label>
 </DataToolbar><div className="data-table-scroll"><table className="data-table archive-upload-table"><thead><tr><th><input type="checkbox" aria-label={`Pilih semua log ${entityLabel} halaman ini`} checked={checked} ref={el=>{if(el)el.indeterminate=!checked&&s.shown.some(r=>s.selected.includes(r.id));}} onChange={e=>s.selectPage(e.target.checked)}/></th>{["No","Batch ID","Nama File","Status","Jml File","Diproses","Sukses","Gagal","Keterangan","Tanggal Upload","Uploader","Aksi"].map(label=><th key={label}>{label}</th>)}</tr></thead><tbody>{s.shown.map((r,i)=><tr key={r.id} className={s.selected.includes(r.id)?"is-selected":""}><td><input type="checkbox" aria-label={`Pilih log ${entityLabel} ${r.id}`} checked={s.selected.includes(r.id)} onChange={e=>s.select(r.id,e.target.checked)}/></td><td>{s.start+i+1}</td><td className="archive-upload-id">{r.id}</td><td>{r.name}</td><td><Status status={r.status}/></td><td>{r.total}</td><td>{r.processed}</td><td>{r.success}</td><td>{r.failed}</td><td>{r.message}</td><td className="archive-upload-date">{formatArchiveDate(r.date)}</td><td>{r.actor}</td><td><RowActionMenu label={`Aksi log ${entityLabel} ${r.id}`} items={[{label:"Detail",icon:"circle-info",onSelect:()=>s.setDetailId(r.id)},{label:"Hapus Log",icon:"trash-can",danger:true,onSelect:()=>s.openDelete(r)}]}/></td></tr>)}{!s.shown.length&&<tr><td colSpan={13}>Belum ada log upload {entityLabel} sesuai filter.</td></tr>}</tbody></table></div>
 <Pagination label={`Halaman ${title}`} page={s.page} pages={s.pages} total={s.total} start={s.start} end={s.start+s.shown.length} onChange={s.setPage} pageSize={s.size} pageSizes={SIZES} onPageSizeChange={s.setSize} includeAll/>
 </section><p className="data-preview-caption">Data dummy dan hasil upload pratinjau. Filter memakai kalender WIB, bukan tahun ajaran. Status Diproses pada data dummy tidak menjalankan worker.</p>
 {s.detail&&<FormDialog title={`Detail ${title}`} className="teacher-bulk-dialog" onClose={()=>s.setDetailId(null)} footer={<button type="button" onClick={()=>s.setDetailId(null)}>Tutup</button>}><dl className="data-detail-grid">{Object.entries({"Batch ID":s.detail.id,"Nama File":s.detail.name,"Status":ARCHIVE_UPLOAD_STATUSES[s.detail.status],"Jumlah File":s.detail.total,"Diproses":s.detail.processed,"Sukses":s.detail.success,"Gagal":s.detail.failed,...(s.detail.skipped?{"Dilewati":s.detail.skipped}:{}),"Keterangan":s.detail.message,"Tanggal Upload":formatArchiveDate(s.detail.date),"Uploader":s.detail.actor}).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><div className="data-table-scroll teacher-bulk-scroll"><table className="data-table archive-upload-detail"><thead><tr>{["No","Nama File","Status","Keterangan / Alasan","Tanggal","Aksi"].map(label=><th key={label}>{label}</th>)}</tr></thead><tbody>{s.detail.files.map((f,i)=><tr key={f.id}><td>{i+1}</td><td>{f.name}</td><td><Status status={f.status}/></td><td>{f.message}</td><td className="archive-upload-date">{formatArchiveDate(f.date||s.detail.date)}</td><td><RowActionMenu label={`Aksi catatan file ${f.id}`} items={[{label:"Hapus Log",icon:"trash-can",danger:true,onSelect:()=>s.openDelete(s.detail,f)}]}/></td></tr>)}{!s.detail.files.length&&<tr><td colSpan={6}>Tidak ada catatan file. Ringkasan batch tetap menyimpan hasil proses semula.</td></tr>}</tbody></table></div></FormDialog>}
 {s.pending&&<FormDialog title={`Hapus ${title}`} onClose={s.close} footer={<><button type="button" onClick={s.close}>Batal</button><button type="button" className="data-danger" onClick={s.remove}>Hapus Log</button></>}><p>{s.pending.fileId?"Hapus catatan file ini?":`Hapus ${s.pending.ids.length} log upload beserta rincian filenya?`} Arsip dan PDF {entityLabel} tidak ikut dihapus.</p></FormDialog>}
 </section>;
}
