"use client";
import {useEffect,useState} from "react";
import {useFeedback} from "@/components/ui/FeedbackProvider";
import useRowSelection from "@/hooks/useRowSelection";
import {newWorkbook} from "@/utils/workbook";
import {downloadWorkbook} from "@/utils/download";
import {filterArchiveUploadLogs,ARCHIVE_UPLOAD_STATUSES} from "@/utils/archiveUploadLogs";
import {formatArchiveDate,archiveDateParts} from "@/utils/archiveDateTime";
export default function useArchiveUploadLogs({logs,setLogs,title,entityLabel,exportName,allowed}){
 const notify=useFeedback();
 const [filters,setFilters]=useState({query:"",reason:"",day:"",month:"",year:"",sort:"date_desc"}),[size,setSize]=useState(10),[page,setPage]=useState(1),[detailId,setDetailId]=useState(null),[pending,setPending]=useState(null),[busy,setBusy]=useState(false);
 const rows=filterArchiveUploadLogs(logs,filters),selection=useRowSelection(rows),limit=size==="all"?Math.max(1,rows.length):Number(size),pages=Math.max(1,Math.ceil(rows.length/limit)),current=Math.min(page,pages),start=(current-1)*limit;
 useEffect(()=>setPage(1),[filters,size]);
 const detail=logs.find(r=>r.id===detailId),years=[...new Set(logs.map(r=>archiveDateParts(r.date).year))].sort().reverse();
 function openDelete(row,file){if(!allowed)return;const chosen=row?[row]:logs.filter(r=>selection.selected.includes(r.id));if(!chosen.length){notify(`Pilih log upload ${entityLabel} terlebih dahulu.`,"validation");return;}setPending({ids:chosen.map(r=>r.id),fileId:file?.id});}
 function remove(){if(!allowed||!pending)return;setLogs(old=>pending.fileId?old.map(r=>pending.ids.includes(r.id)?{...r,files:r.files.filter(f=>f.id!==pending.fileId)}:r):old.filter(r=>!pending.ids.includes(r.id)));setPending(null);notify("Catatan upload dihapus dari pratinjau. Arsip dan PDF tetap tersimpan.","success");}
 async function exportData(){if(!allowed||busy)return;const chosen=logs.filter(r=>selection.selected.includes(r.id));if(!chosen.length){notify(`Pilih log upload ${entityLabel} yang akan diekspor.`,"validation");return;}setBusy(true);try{const book=await newWorkbook(),sheet=book.addWorksheet(title);sheet.addRow(["Batch ID","Nama File / Arsip","Status","Jumlah File","Diproses","Sukses","Gagal","Nama File Detail","Status File","Keterangan / Alasan","Tanggal Upload (WIB)","Uploader"]);chosen.forEach(r=>(r.files.length?r.files:[null]).forEach(f=>sheet.addRow([r.id,r.name,ARCHIVE_UPLOAD_STATUSES[r.status],r.total,r.processed,r.success,r.failed,f?.name||"",f?ARCHIVE_UPLOAD_STATUSES[f.status]:"",f?.message||r.message,formatArchiveDate(f?.date||r.date),r.actor])));downloadWorkbook(await book.xlsx.writeBuffer(),exportName);}catch{notify(`Ekspor log upload ${entityLabel} gagal.`,"error");}finally{setBusy(false);}}
 return {allowed,filters,change:(k,v)=>setFilters(old=>({...old,[k]:v})),years,size,setSize,page:current,pages,start,shown:rows.slice(start,start+limit),total:rows.length,selected:selection.selected,select:selection.select,selectPage:checked=>selection.selectPage(rows.slice(start,start+limit),checked),setPage,detail,setDetailId,pending,close:()=>setPending(null),openDelete,remove,exportData};
}
