"use client";
import {useEffect,useState} from "react";
import {useStudents} from "@/modules/students";
import {useMasterData} from "@/modules/master";
import {usePreviewSession} from "@/modules/auth/context";
import {isAdminRole} from "@/utils/previewRoles";
import {useFeedback} from "@/components/ui/FeedbackProvider";
import {downloadWorkbook} from "@/utils/download";
import {deriveKleperStudents,filterKleper,groupKleper,kleperFilterSummary} from "../models/kleper";
import {writeKleperWorkbook} from "../models/workbook";
import {printKleper} from "./printKleper";

export default function useKleper(){
 const {students}=useStudents(),master=useMasterData(),{user}=usePreviewSession(),notify=useFeedback(),allowed=isAdminRole(user?.role);
 const [filters,setFilters]=useState({query:"",letter:"",entryGrade:"",entrySection:"",entryYear:"",exitGrade:"",exitSection:"",exitYear:""}),[size,setSize]=useState(10),[page,setPage]=useState(1),[detailId,setDetailId]=useState(null),[busy,setBusy]=useState(false);
 const all=deriveKleperStudents(students,master),filtered=filterKleper(all,filters),limit=size==="all"?Math.max(1,filtered.length):Number(size),pages=Math.max(1,Math.ceil(filtered.length/limit)),current=Math.min(page,pages),start=(current-1)*limit,groups=groupKleper(filtered.slice(start,start+limit));
 useEffect(()=>setPage(1),[filters,size]);
 const filterSummary=kleperFilterSummary(filters),detail=all.find(r=>r.id===detailId);
 async function action(kind){if(!allowed||busy)return;if(!filtered.length){notify("Tidak ada data Kleper sesuai filter.","validation");return;}setBusy(true);try{if(kind==="export"){downloadWorkbook(await writeKleperWorkbook(filtered,filterSummary),"BUKU_KLEPER");notify(`${filtered.length} siswa diekspor sesuai filter.` ,"success");}else await printKleper(filtered,filterSummary);}catch(error){notify(error.message||"Kleper tidak dapat diproses.","error");}finally{setBusy(false);}}
 return {allowed,master,entryClasses:[...master.classes,...all.map(row=>row.entryClass)],exitClasses:[...master.classes,...all.map(row=>row.exitClass)],filters,setClassFilter:(scope,next)=>{setFilters(old=>({...old,[scope+"Grade"]:next.grade,[scope+"Section"]:next.section}));setPage(1);},change:(key,value)=>setFilters(old=>({...old,[key]:value})),size,setSize,page:current,pages,start,end:Math.min(start+limit,filtered.length),total:filtered.length,groups,setPage,detail,setDetailId,action};
}
