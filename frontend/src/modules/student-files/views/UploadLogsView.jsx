"use client";
import { MENU_ICONS } from "@/utils/menuIcons";
import Breadcrumb from "@/components/ui/Breadcrumb";
import DataToolbar from "@/components/ui/DataToolbar";
import FilterSelect from "@/components/ui/FilterSelect";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";
import ClearableInput from "@/components/ui/ClearableInput";
import RowActionMenu from "@/components/ui/RowActionMenu";
import FormDialog from "@/components/ui/FormDialog";
import Icon from "@/components/ui/Icon";
import useUploadLogs from "../controllers/useUploadLogs";
import { UPLOAD_STATUSES } from "../models/uploadLogs";
import { FILE_PAGE_SIZES } from "../models/studentFiles";
import "@/styles/master-data.css";
import "@/styles/student-files.css";
export default function UploadLogsView(){
  const s=useUploadLogs(), checked=s.shown.length>0&&s.shown.every(r=>s.selected.includes(r.id));
  const select=(key,label,values)=><FilterSelect aria-label={label} value={s.filters[key]} onChange={e=>s.change(key,e.target.value)}><option value="">{label}</option>{values.map(v=><option key={v} value={v}>{v}</option>)}</FilterSelect>;
  return <section className="master-data-page"><header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon src={MENU_ICONS.history} /></span><div><h1>Log Upload Berkas</h1><Breadcrumb items={[{label:"Beranda",href:"/home"},{label:"Log Upload Berkas"}]} /></div></header><section className="data-card">
    <DataToolbar label="Aksi Log Upload" search={<label className="data-search ui-focus-shell"><Icon name="magnifying-glass" /><ClearableInput aria-label="Cari log upload" placeholder="Cari nama, NISN, keterangan..." value={s.filters.query} onValueChange={value=>s.change("query",value)} /></label>} actions={[{id:"export",label:"Ekspor Excel",icon:"file-excel",onClick:s.exportLogs},{id:"refresh",label:"Periksa",icon:"arrows-rotate",onClick:s.refresh},{id:"delete",label:"Hapus Log",icon:"trash-can",onClick:s.unavailable}]}>
    <PageSizeSelect value={s.size} sizes={FILE_PAGE_SIZES} onChange={s.setSize} includeAll />
    <FilterSelect aria-label="Urutkan log" value={s.filters.sort} onChange={e=>s.change("sort",e.target.value)}><option value="newest">Tanggal ↓</option><option value="oldest">Tanggal ↑</option><option value="name">Nama A–Z</option><option value="name_desc">Nama Z–A</option></FilterSelect>
    {select("day","Tanggal",Array.from({length:31},(_,i)=>String(i+1).padStart(2,"0")))}{select("month","Bulan",Array.from({length:12},(_,i)=>String(i+1).padStart(2,"0")))}{select("year","Tahun",[...new Set(s.logs.map(r=>r.date.slice(0,4)))].sort().reverse())}
    <FilterSelect aria-label="Status upload" value={s.filters.status} onChange={e=>s.change("status",e.target.value)}><option value="">Status</option>{Object.entries(UPLOAD_STATUSES).map(([key,label])=><option key={key} value={key}>{label}</option>)}</FilterSelect>
    </DataToolbar><p className="data-preview-caption">Data dummy dan log tindakan pratinjau. Belum terhubung ke job upload server. Tanggal filter memakai kalender, bukan tahun ajaran.</p>
    <div className="data-table-scroll"><table className="data-table upload-log-table"><thead><tr><th><input type="checkbox" aria-label="Pilih semua log halaman ini" checked={checked} ref={el=>{if(el)el.indeterminate=!checked&&s.shown.some(r=>s.selected.includes(r.id));}} onChange={e=>s.selectPage(e.target.checked)} /></th>{["No","Nama","NISN","Kelas","Tahun Ajaran","Status","Keterangan","Tindakan","Uploader","Tanggal Upload","Aksi"].map(label=><th key={label}>{label}</th>)}</tr></thead><tbody>{s.shown.map((r,i)=><tr key={r.id} className={s.selected.includes(r.id)?"is-selected":""}><td><input type="checkbox" aria-label={`Pilih log ${r.id}`} checked={s.selected.includes(r.id)} onChange={e=>s.select(r.id,e.target.checked)} /></td><td>{s.start+i+1}</td><td>{r.nama}</td><td>{r.nisn}</td><td>{r.kelas}</td><td>{r.year}</td><td><span className="student-file-description" data-tone={r.status==="completed"?"complete":r.status==="processing"?"neutral":"missing"}>{UPLOAD_STATUSES[r.status]}</span></td><td>{r.message}</td><td>{r.action}</td><td>{r.uploader}</td><td>{new Date(r.date).toLocaleString("id-ID",{timeZone:"Asia/Jakarta"})}</td><td><RowActionMenu label={`Aksi log ${r.id}`} items={[{label:"Detail",icon:"circle-info",onSelect:()=>s.setDetail(r)},{label:"Hapus",icon:"trash-can",danger:true,onSelect:s.unavailable}]} /></td></tr>)}{!s.shown.length&&<tr><td colSpan={12}>Tidak ada log sesuai filter.</td></tr>}</tbody></table></div>
    <Pagination page={s.page} pages={s.pages} total={s.rows.length} start={s.start} end={s.start+s.shown.length} onChange={s.setPage} pageSize={s.size} pageSizes={FILE_PAGE_SIZES} onPageSizeChange={s.setSize} includeAll label="Halaman Log Upload" />
    </section>{s.detail&&<FormDialog title="Detail Log Upload" onClose={()=>s.setDetail(null)}><dl className="data-detail-grid">{Object.entries({"ID Proses":s.detail.id,"Nama":s.detail.nama,"Status":UPLOAD_STATUSES[s.detail.status],"Keterangan":s.detail.message,"Uploader":s.detail.uploader,"Sumber":s.detail.demo?"Data dummy":"Simulasi frontend"}).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><p className="data-note">Metadata jenis file, job server dan jejak recovery belum tersedia.</p></FormDialog>}</section>;
}
