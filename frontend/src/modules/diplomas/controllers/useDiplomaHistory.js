"use client";
import {useEffect,useState} from "react";
import {useDiplomas} from "./DiplomasProvider";
import {usePreviewSession} from "@/modules/auth/context";
import {isAdminRole} from "@/utils/previewRoles";
import {useFeedback} from "@/components/ui/FeedbackProvider";
import useRowSelection from "@/hooks/useRowSelection";
import {newWorkbook} from "@/utils/workbook";
import {downloadWorkbook} from "@/utils/download";
import {DIPLOMA_FIELDS} from "../models/diplomas";
import {HISTORY_COLUMNS,historyCell,historyDate,historyDateParts} from "../models/history";

export default function useDiplomaHistory(){
 const {history,setHistory}=useDiplomas(),{user}=usePreviewSession(),notify=useFeedback(),allowed=isAdminRole(user?.role);
 const [query,setQuery]=useState(""),[sort,setSort]=useState("date_desc"),[day,setDay]=useState(""),[month,setMonth]=useState(""),[year,setYear]=useState(""),[size,setSize]=useState(10),[page,setPage]=useState(1),[pending,setPending]=useState(null),[busy,setBusy]=useState(false);
 const selection=useRowSelection(history);
 const dated=history.map(r=>({...r,calendar:historyDateParts(r.date)}));
 const years=[...new Set(dated.map(r=>r.calendar.year))].sort().reverse();
 const filtered=dated.filter(r=>(!day||r.calendar.day===day)&&(!month||r.calendar.month===month)&&(!year||r.calendar.year===year)&&[...Object.values(r.before),...Object.values(r.after),r.actor].some(v=>String(v).toLowerCase().includes(query.trim().toLowerCase()))).sort((a,b)=>sort.startsWith("nisn")?(a.after.nisn||a.before.nisn).localeCompare(b.after.nisn||b.before.nisn)*(sort.endsWith("desc")?-1:1):(Date.parse(a.date)-Date.parse(b.date))*(sort.endsWith("desc")?-1:1));
 const limit=size==="all"?Math.max(1,filtered.length):Number(size),pages=Math.max(1,Math.ceil(filtered.length/limit)),current=Math.min(page,pages),start=(current-1)*limit;
 const shown=filtered.slice(start,start+limit).map(r=>({...r,dateLabel:historyDate(r.date),cells:HISTORY_COLUMNS.map(({key})=>{const before=historyCell(r.before,key),after=historyCell(r.after,key);return {key,before:before||"—",after:before===after?"—":after||"(Kosong)",changed:before!==after};})}));
 useEffect(()=>setPage(1),[query,sort,day,month,year,size]);
 function chosen(row){return row?[row]:history.filter(r=>selection.selected.includes(r.id));}
 function openDelete(row){if(!allowed)return;const targets=chosen(row);if(!targets.length){notify("Pilih riwayat ijazah terlebih dahulu.","validation");return;}setPending(targets);}
 function remove(){if(!allowed||!pending)return;const ids=new Set(pending.map(r=>r.id));setHistory(old=>old.filter(r=>!ids.has(r.id)));setPending(null);notify("Log perubahan dihapus dari pratinjau. Arsip ijazah tetap tersimpan.","success");}
 async function exportData(){if(!allowed||busy)return;const targets=chosen();if(!targets.length){notify("Pilih riwayat ijazah yang akan diekspor.","validation");return;}setBusy(true);try{const book=await newWorkbook(),sheet=book.addWorksheet("Riwayat Ijazah");sheet.addRow(["ID",...DIPLOMA_FIELDS.flatMap(f=>[`${f.label} Sebelum`,`${f.label} Sesudah`]),"Pengubah","Waktu Perubahan (WIB)"]);targets.forEach(r=>sheet.addRow([r.id,...DIPLOMA_FIELDS.flatMap(f=>[r.before[f.key],r.after[f.key]]),r.actor,historyDate(r.date)]));downloadWorkbook(await book.xlsx.writeBuffer(),"RIWAYAT_IJAZAH");}catch{notify("Riwayat ijazah gagal diekspor.","error");}finally{setBusy(false);}}
 return {allowed,query,setQuery,sort,setSort,day,setDay,month,setMonth,year,setYear,years,size,setSize,page:current,pages,start,shown,total:filtered.length,pending,close:()=>setPending(null),remove,openDelete,exportData,setPage,selected:selection.selected,select:selection.select,selectPage:checked=>selection.selectPage(shown,checked)};
}
