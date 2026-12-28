"use client";
import {useEffect,useState} from "react";
import {useSklStore} from "./SklProvider";
import {useMasterData} from "@/modules/master";
import {usePreviewSession} from "@/modules/auth/context";
import {isAdminRole} from "@/utils/previewRoles";
import {matchesClassFilter} from "@/utils/classFilters";
import {verifyArchivePdf,MAX_ARCHIVE_PDF_BYTES} from "@/utils/archiveDocuments";
import {useFeedback} from "@/components/ui/FeedbackProvider";
import useRowSelection from "@/hooks/useRowSelection";
import {newWorkbook} from "@/utils/workbook";
import {downloadWorkbook} from "@/utils/download";
import {downloadBlob} from "@/utils/blobDownload";
import {SKL_HEADERS,MAX_SKL_BATCH_FILES,emptySkl,sklIssue,sklDuplicateIssue} from "../models/skl";

export default function useSkl(){
 const {rows:allRows,setRows,recordUpload}=useSklStore(),master=useMasterData(),{user}=usePreviewSession(),notify=useFeedback(),allowed=isAdminRole(user?.role);
 const [filters,setFilters]=useState({query:"",grade:"",section:"",year:"",description:"",sort:"class_asc"}),[size,setSize]=useState(10),[page,setPage]=useState(1),[dialog,setDialog]=useState(null),[drafts,setDrafts]=useState([]),[busy,setBusy]=useState(false),[excel,setExcel]=useState(null),[zip,setZip]=useState(null);
 const rows=allRows.filter(r=>!r.trashed);
 const selection=useRowSelection(rows),className=r=>master.classes.find(c=>c.id===r.classId)?.name||"";
 const filtered=rows.filter(r=>{return matchesClassFilter(className(r),filters)&&(!filters.year||r.year===filters.year)&&r.keterangan.toLowerCase().includes(filters.description.toLowerCase())&&[r.nama,r.nisn,className(r),r.tempat,r.lahir,r.year,r.keterangan].some(v=>String(v||"").toLowerCase().includes(filters.query.trim().toLowerCase()));}).sort((a,b)=>{const [key,direction]=filters.sort.split("_");const av=key==="class"?className(a):key==="name"?a.nama:a[key],bv=key==="class"?className(b):key==="name"?b.nama:b[key];return String(av).localeCompare(String(bv),"id",{numeric:true})*(direction==="desc"?-1:1);});
 const limit=size==="all"?Math.max(1,filtered.length):Number(size),pages=Math.max(1,Math.ceil(filtered.length/limit)),current=Math.min(page,pages),start=(current-1)*limit,shown=filtered.slice(start,start+limit);
 useEffect(()=>setPage(1),[filters,size]);
 const changeFilter=(key,value)=>setFilters(old=>({...old,[key]:value,...(key==="grade"?{section:""}:{})}));
 const targets=row=>row?[row]:rows.filter(r=>selection.selected.includes(r.id));
 function open(kind,row){if(!allowed){notify("Halaman khusus Admin/Superuser.","validation");return;}const chosen=targets(row);if(!["add","batch"].includes(kind)&&!chosen.length){notify("Pilih data SKL terlebih dahulu.","validation");return;}if(["export","zip"].includes(kind)){exportData(kind,chosen);return;}setDrafts(kind==="add"?[emptySkl(master.activeYear?.name)]:chosen.map(r=>({...r})));setExcel(null);setZip(null);setDialog({kind});}
 function logUpload(name,files,message){recordUpload({name,actor:user?.username||user?.nama||"Admin",message,files:files.map(f=>({...f,id:crypto.randomUUID()}))});}
 async function save(event){event.preventDefault();if(!allowed||busy)return;const issue=drafts.map(r=>sklIssue(r,master,dialog.kind==="add")).find(Boolean)||sklDuplicateIssue(drafts,allRows);if(issue){notify(issue,"validation");return;}setBusy(true);try{for(const r of drafts)if(r.file)await verifyArchivePdf(r.file);const pending=drafts.map(r=>({...r,id:r.id||crypto.randomUUID()}));setRows(old=>dialog.kind==="add"?[...old,...pending]:old.map(r=>pending.find(p=>p.id===r.id)||r));if(dialog.kind==="add")logUpload(pending[0].file.name,pending.map(r=>({name:r.file.name,status:"success",message:"PDF SKL tersimpan pada pratinjau."})),"PDF SKL tersimpan pada pratinjau.");setDialog(null);notify("SKL disimpan pada pratinjau.","success");}catch(e){if(dialog.kind==="add")logUpload(drafts[0].file?.name||"Upload SKL",[{name:drafts[0].file?.name||"PDF SKL",status:"failed",message:e.message}],e.message);notify(e.message,"error");}finally{setBusy(false);}}
 function remove(){if(!allowed||!dialog)return;const ids=new Set(drafts.map(r=>r.id));setRows(old=>dialog.kind==="deletePermanent"?old.filter(r=>!ids.has(r.id)):old.map(r=>ids.has(r.id)?{...r,trashed:true}:r));setDialog(null);notify(dialog.kind==="deletePermanent"?"SKL dihapus permanen dari pratinjau.":"SKL dipindahkan ke trash pratinjau.","success");}
 function view(row,download=false){if(!allowed)return;if(!row.file){notify("PDF contoh belum tersedia. Coba kembali setelah beberapa saat.","validation");return;}if(download){downloadBlob(row.file,row.file.name);return;}const url=URL.createObjectURL(row.file),tab=window.open(url,"_blank");if(tab)tab.opener=null;setTimeout(()=>URL.revokeObjectURL(url),60000);}
 async function exportData(kind,chosen){try{if(kind==="export"){const book=await newWorkbook(),sheet=book.addWorksheet("SKL");sheet.addRow(["No","Nama Siswa","NISN","Kelas","Tempat, Tgl Lahir","Tahun Lulus","Keterangan"]);chosen.forEach((r,i)=>sheet.addRow([i+1,r.nama,r.nisn,className(r),`${r.tempat}, ${r.lahir}`,r.year,r.keterangan]));downloadWorkbook(await book.xlsx.writeBuffer(),"ARSIP_SKL");}else{const {default:JSZip}=await import("jszip"),archive=new JSZip();let count=0;for(const r of chosen)if(r.file){archive.file(`${r.nisn}.pdf`,await r.file.arrayBuffer());count++;}if(!count){notify("PDF pilihan belum tersedia.","validation");return;}downloadBlob(await archive.generateAsync({type:"blob"}),"ARSIP_SKL.zip");}}catch(e){notify(e.message||"Unduhan SKL gagal.","error");}}
 async function template(){try{const book=await newWorkbook();book.addWorksheet("SKL").addRow(SKL_HEADERS);downloadWorkbook(await book.xlsx.writeBuffer(),"TEMPLATE_SKL");}catch{notify("Template gagal dibuat.","error");}}
 async function batch(event){event.preventDefault();if(!allowed||busy)return;if(!excel||!zip){notify("Pilih Excel .xlsx dan ZIP berisi PDF SKL.","validation");return;}setBusy(true);try{
  if(!/\.xlsx$/i.test(excel.name)||!/\.zip$/i.test(zip.name))throw Error("Gunakan file Excel .xlsx dan ZIP.");
  const book=await newWorkbook();await book.xlsx.load(await excel.arrayBuffer());const sheet=book.worksheets[0];if(!sheet||sheet.rowCount<2)throw Error("Excel tidak memiliki data.");
  if(SKL_HEADERS.some((h,i)=>sheet.getRow(1).getCell(i+1).text!==h))throw Error("Kolom Excel harus mengikuti template SKL.");
  const {default:JSZip}=await import("jszip"),archive=await JSZip.loadAsync(await zip.arrayBuffer()),pdfs=Object.values(archive.files).filter(f=>!f.dir&&/\.pdf$/i.test(f.name));
  if(!pdfs.length||pdfs.length>MAX_SKL_BATCH_FILES)throw Error(`ZIP harus berisi 1–${MAX_SKL_BATCH_FILES} PDF.`);
  if(pdfs.some(f=>f._data?.uncompressedSize>MAX_ARCHIVE_PDF_BYTES))throw Error("Setiap PDF dalam ZIP maksimal 1 MB.");
  const existing=new Set(allRows.map(r=>r.nisn)),pending=[],fileResults=[];let skipped=0;
  for(let i=2;i<=sheet.rowCount;i++){
   const values=Array.from({length:SKL_HEADERS.length},(_,j)=>sheet.getRow(i).getCell(j+1).text.trim());if(values.every(v=>!v))continue;
   const [nama,nisn,tempat,lahir,kelas,year,keterangan,path]=values;
   if(/^\d{10}$/.test(nisn)&&existing.has(nisn)){skipped++;fileResults.push({name:path||`NISN ${nisn}`,status:"skipped",message:`Baris ${i}: NISN ${nisn} sudah terdaftar. Tidak diunggah ulang.`});continue;}
   const entry=archive.file(path);if(!entry||!/\.pdf$/i.test(path))throw Error(`Baris ${i}: PDF ${path||"(kosong)"} tidak ditemukan di ZIP.`);
   const file=new File([await entry.async("uint8array")],path,{type:"application/pdf"}),row={id:crypto.randomUUID(),nama,nisn,tempat,lahir,classId:master.classes.find(c=>c.name===kelas)?.id||"",year,keterangan,file};
   const issue=sklIssue(row,master,true);if(issue)throw Error(`Baris ${i}: ${issue}`);await verifyArchivePdf(file);pending.push(row);existing.add(nisn);fileResults.push({name:path,status:"success",message:`NISN ${nisn}: PDF SKL tersimpan pada pratinjau.`});
  }
  if(!pending.length&&!skipped)throw Error("Excel tidak memiliki baris data.");
  if(pending.length)setRows(old=>[...old,...pending]);logUpload(zip.name,fileResults,`${pending.length} SKL tersimpan; ${skipped} NISN sudah ada dilewati.`);setDialog(null);notify(`${pending.length} SKL tersimpan; ${skipped} NISN sudah ada dilewati.` ,pending.length?"success":"info");
 }catch(e){logUpload(zip.name,[{name:excel.name,status:"failed",message:e.message||"Batch SKL tidak dapat dibaca."}],"Batch ditolak seluruhnya. Tidak ada arsip baru disimpan. "+(e.message||"Batch SKL tidak dapat dibaca."));notify(e.message||"Batch SKL tidak dapat dibaca.","error");}finally{setBusy(false);}}
 return {allowed,master,filters,changeFilter,setClassFilter:next=>{setFilters(old=>({...old,grade:next.grade,section:next.section}));setPage(1);},className,shown,total:filtered.length,size,setSize,page:current,pages,start,setPage,selected:selection.selected,select:selection.select,selectPage:checked=>selection.selectPage(shown,checked),dialog,drafts,busy,open,save,remove,view,template,batch,setExcel,setZip,close:()=>{if(!busy)setDialog(null);},change:(i,key,value)=>setDrafts(old=>old.map((r,n)=>n===i?{...r,[key]:value}:r))};
}
