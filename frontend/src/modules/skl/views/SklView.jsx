"use client";
import ClassSectionFilters from "@/components/ui/ClassSectionFilters";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Icon from "@/components/ui/Icon";
import PageAddButton from "@/components/ui/PageAddButton";
import DataToolbar from "@/components/ui/DataToolbar";
import FilterSelect from "@/components/ui/FilterSelect";
import PageSizeSelect from "@/components/ui/PageSizeSelect";
import Pagination from "@/components/ui/Pagination";
import RowActionMenu from "@/components/ui/RowActionMenu";
import FormDialog from "@/components/ui/FormDialog";
import ClearableInput from "@/components/ui/ClearableInput";
import ArchiveRecordField from "@/components/ui/ArchiveRecordField";
import ArchiveDescriptionBadge from "@/components/ui/ArchiveDescriptionBadge";
import {MENU_ICONS} from "@/utils/menuIcons";
import {SKL_FIELDS,SKL_PAGE_SIZES} from "../models/skl";
import useSkl from "../controllers/useSkl";
import "@/styles/master-data.css";
import "@/styles/skl.css";

export default function SklView(){
 const s=useSkl(),checked=s.shown.length>0&&s.shown.every(r=>s.selected.includes(r.id)),deleting=s.dialog?.kind.startsWith("delete");
 const field=(r,i,f,bulk=false)=><ArchiveRecordField key={f.key} row={r} index={i} field={f} master={s.master} onChange={s.change} bulk={bulk}/>;
 if(!s.allowed)return <section className="data-card"><h1>Halaman khusus Admin/Superuser</h1></section>;
 return <section className="master-data-page"><header data-page-heading="ijazah"><span className="simatsama-page-icon"><Icon src={MENU_ICONS.skl}/></span><div><h1>Arsip SKL</h1><Breadcrumb items={[{label:"Beranda",href:"/home"},{label:"Arsip SKL"}]}/></div><PageAddButton label="Upload SKL" onClick={()=>s.open("add")}/></header>
 <section className="data-card"><DataToolbar label="Aksi Arsip SKL" search={<label className="data-search ui-focus-shell"><Icon name="magnifying-glass"/><ClearableInput aria-label="Cari arsip SKL" placeholder="Cari nama, NISN, kelas, atau TTL..." value={s.filters.query} onValueChange={v=>s.changeFilter("query",v)}/></label>} actions={[{id:"edit",icon:"pen-to-square",onClick:()=>s.open("edit")},{id:"import",label:"Upload Batch",icon:"upload",onClick:()=>s.open("batch")},{id:"export",icon:"file-excel",onClick:()=>s.open("export")},{id:"zip",label:"Download ZIP",icon:"file-zipper",onClick:()=>s.open("zip")},{id:"delete",label:"Hapus Permanen",icon:"trash-can",onClick:()=>s.open("deletePermanent")}]}>
 <PageSizeSelect value={s.size} sizes={SKL_PAGE_SIZES} onChange={s.setSize} includeAll/>
 <FilterSelect aria-label="Urutkan SKL" value={s.filters.sort} onChange={e=>s.changeFilter("sort",e.target.value)}>{[["name_asc","Nama A–Z"],["name_desc","Nama Z–A"],["nisn_asc","NISN ↑"],["nisn_desc","NISN ↓"],["class_asc","Kelas ↑"],["class_desc","Kelas ↓"],["year_asc","Tahun ↑"],["year_desc","Tahun ↓"]].map(([value,label])=><option key={value} value={value}>{label}</option>)}</FilterSelect>
 <ClassSectionFilters classes={s.master.classes} grade={s.filters.grade} section={s.filters.section} onChange={s.setClassFilter} />
 <FilterSelect className="data-filter-year" aria-label="Tahun lulus" value={s.filters.year} onChange={e=>s.changeFilter("year",e.target.value)}><option value="">Tahun lulus</option>{s.master.years.map(v=><option key={v.id}>{v.name}</option>)}</FilterSelect>
 <label className="data-filter-text ui-focus-shell"><ClearableInput aria-label="Filter keterangan SKL" placeholder="Keterangan..." value={s.filters.description} onValueChange={v=>s.changeFilter("description",v)}/></label>
 </DataToolbar>
 <div className="data-table-scroll"><table className="data-table skl-table"><thead><tr><th><input type="checkbox" aria-label="Pilih semua SKL halaman ini" checked={checked} ref={el=>{if(el)el.indeterminate=!checked&&s.shown.some(r=>s.selected.includes(r.id));}} onChange={e=>s.selectPage(e.target.checked)}/></th>{["No","Nama","NISN","Kelas","TTL","Tahun Lulus","Keterangan","Aksi"].map(label=><th key={label}>{label}</th>)}</tr></thead><tbody>{s.shown.map((r,i)=><tr key={r.id} className={s.selected.includes(r.id)?"is-selected":""}><td><input type="checkbox" aria-label={`Pilih SKL ${r.nama}`} checked={s.selected.includes(r.id)} onChange={e=>s.select(r.id,e.target.checked)}/></td><td>{s.start+i+1}</td><td>{r.nama}</td><td>{r.nisn}</td><td>{s.className(r)}</td><td>{r.tempat}, {r.lahir}</td><td>{r.year}</td><td><ArchiveDescriptionBadge value={r.keterangan}/></td><td><RowActionMenu label={`Aksi SKL ${r.nama}`} items={[{label:"Lihat",icon:"eye",onSelect:()=>s.view(r)},{label:"Edit",icon:"pen-to-square",onSelect:()=>s.open("edit",r)},{label:"Download",icon:"download",onSelect:()=>s.view(r,true)},{label:"Hapus",icon:"trash-can",danger:true,onSelect:()=>s.open("delete",r)}]}/></td></tr>)}{!s.shown.length&&<tr><td colSpan={9}>Belum ada arsip SKL sesuai filter.</td></tr>}</tbody></table></div>
 <Pagination label="Halaman Arsip SKL" page={s.page} pages={s.pages} total={s.total} start={s.start} end={s.start+s.shown.length} onChange={s.setPage} pageSize={s.size} pageSizes={SKL_PAGE_SIZES} onPageSizeChange={s.setSize} includeAll/>
 </section><p className="data-preview-caption">Data dummy dan PDF bertanda DUMMY, bukan SKL resmi. File serta perubahan hanya di memori frontend.</p>
 {s.dialog&&<FormDialog title={s.dialog.kind==="add"?"Upload SKL":s.dialog.kind==="batch"?"Upload Batch SKL":deleting?(s.dialog.kind==="deletePermanent"?"Hapus Permanen SKL":"Hapus SKL"):"Edit SKL Terpilih"} className={s.dialog.kind==="edit"?"teacher-bulk-dialog":""} onClose={s.close} closeDisabled={s.busy} footer={<><button type="button" disabled={s.busy} onClick={s.close}>Batal</button><button type={deleting?"button":"submit"} form="skl-form" disabled={s.busy} className={deleting?"data-danger":"data-primary"} onClick={deleting?s.remove:undefined}>{s.busy?"Memproses...":deleting?(s.dialog.kind==="deletePermanent"?"Hapus Permanen":"Hapus"):"Simpan"}</button></>}>
 {deleting?<p>{s.dialog.kind==="deletePermanent"?`Hapus permanen ${s.drafts.length} arsip SKL beserta referensi PDF dari pratinjau? Tidak dapat dipulihkan setelah tindakan ini.`:`Pindahkan ${s.drafts.length} SKL ke trash pratinjau? Halaman Trash SKL belum tersedia.`}</p>:s.dialog.kind==="batch"?<form id="skl-form" className="data-editor" noValidate onSubmit={s.batch}><button type="button" className="data-secondary" onClick={s.template}>Unduh Template</button><label>Excel .xlsx<input type="file" accept=".xlsx" onChange={e=>s.setExcel(e.target.files?.[0])}/></label><label>ZIP PDF SKL<input type="file" accept=".zip" onChange={e=>s.setZip(e.target.files?.[0])}/></label><p className="data-note">Maksimal 50 PDF dalam ZIP, 1 MB per PDF. NISN yang sudah ada dilewati. Nama file pada Excel harus sesuai path PDF dalam ZIP. Ini pemeriksaan lokal, belum worker backend.</p></form>:<form id="skl-form" className="data-editor" noValidate onSubmit={s.save}>{s.dialog.kind==="edit"?<div className="data-table-scroll teacher-bulk-scroll"><table className="data-table skl-edit-table"><thead><tr>{SKL_FIELDS.map(f=><th key={f.key}>{f.label}</th>)}<th>PDF Pengganti</th></tr></thead><tbody>{s.drafts.map((r,i)=><tr key={r.id}>{SKL_FIELDS.map(f=><td key={f.key}>{field(r,i,f,true)}</td>)}<td><input type="file" accept=".pdf" className="ui-archive-edit-file" aria-label={`PDF SKL ${i+1}`} onChange={e=>s.change(i,"file",e.target.files?.[0]||r.file)}/></td></tr>)}</tbody></table></div>:s.drafts.map((r,i)=><div key={i} className="data-form-grid">{SKL_FIELDS.map(f=>field(r,i,f))}<label>PDF SKL · maks 1 MB<input type="file" accept=".pdf" onChange={e=>s.change(i,"file",e.target.files?.[0])}/></label></div>)}</form>}
 </FormDialog>}
 </section>;
}
