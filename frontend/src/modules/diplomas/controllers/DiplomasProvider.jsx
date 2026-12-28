"use client";
import {createContext,useContext,useState,useEffect,useCallback} from "react";
import {createDiplomaExamples,createDiplomaExampleFiles} from "../models/examples";
import {createDiplomaHistoryExamples,diplomaSnapshot,diplomaChanged} from "../models/history";
import {createDiplomaUploadExamples,createDiplomaUploadLog} from "../models/uploadLogs";
import { useYearReferences } from "@/modules/master";
const Context=createContext(null);
export function DiplomasProvider({children}) {
 const [store,setStore]=useState(()=>({rows:createDiplomaExamples(),history:createDiplomaHistoryExamples(),uploadLogs:createDiplomaUploadExamples()}));
 const {rows,history,uploadLogs}=store;
 useYearReferences("diplomas", [...rows.map(row=>row.year),...history.flatMap(row=>[row.before?.year,row.after?.year])]);
 const setRows=useCallback(update=>setStore(old=>({...old,rows:typeof update==="function"?update(old.rows):update})),[]);
 const setHistory=useCallback(update=>setStore(old=>({...old,history:typeof update==="function"?update(old.history):update})),[]);
 const setUploadLogs=useCallback(update=>setStore(old=>({...old,uploadLogs:typeof update==="function"?update(old.uploadLogs):update})),[]);
 function recordUpload(input){const log=createDiplomaUploadLog(input);setUploadLogs(old=>[log,...old]);}
 function saveRecords(drafts,adding,actor,classes){
  const date=new Date().toISOString(), ids=drafts.map(()=>crypto.randomUUID());
  setStore(old=>{
   const entries=adding?[]:drafts.flatMap((row,i)=>{const previous=old.rows.find(r=>r.id===row.id);if(!previous)return [];const before=diplomaSnapshot(previous,classes),after=diplomaSnapshot(row,classes);return diplomaChanged(before,after)?[{id:ids[i],diplomaId:row.id,before,after,actor,date}]:[];});
   return {...old,rows:adding?[...old.rows,...drafts.map((r,i)=>({...r,id:ids[i]}))]:old.rows.map(r=>drafts.find(d=>d.id===r.id)||r),history:[...entries,...old.history]};
  });
 }
 useEffect(()=>{let cancelled=false;createDiplomaExampleFiles(createDiplomaExamples()).then(files=>{if(!cancelled)setRows(old=>old.map(row=>({...row,file:row.file||files.find(f=>f.id===row.id)?.file||null})));}).catch(error=>console.error("PDF dummy ijazah tidak dapat dibuat",error));return()=>{cancelled=true;};},[setRows]);
 return <Context.Provider value={{rows,setRows,history,setHistory,saveRecords,uploadLogs,setUploadLogs,recordUpload}}>{children}</Context.Provider>;
}
export function useDiplomas(){return useContext(Context);}
