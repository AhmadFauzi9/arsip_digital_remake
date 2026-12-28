"use client";
import {createContext,useContext,useEffect,useState} from "react";
import {createSklExamples,createSklExampleFiles} from "../models/skl";
import {createArchiveUploadExamples,createArchiveUploadLog} from "@/utils/archiveUploadLogs";
import { useYearReferences } from "@/modules/master";
const Context=createContext(null);
export function SklProvider({children}){
 const [rows,setRows]=useState(createSklExamples);
 const [uploadLogs,setUploadLogs]=useState(()=>createArchiveUploadExamples("skl"));
 useYearReferences("skl", rows.map(row=>row.year));
 function recordUpload(input){const entry=createArchiveUploadLog(input);setUploadLogs(old=>[entry,...old]);}
 useEffect(()=>{let cancelled=false;createSklExampleFiles().then(files=>{if(!cancelled)setRows(old=>old.map(r=>({...r,file:r.file||files.find(f=>f.id===r.id)?.file||null})));}).catch(e=>console.error("PDF dummy SKL tidak tersedia",e));return()=>{cancelled=true;};},[]);
 return <Context.Provider value={{rows,setRows,uploadLogs,setUploadLogs,recordUpload}}>{children}</Context.Provider>;
}
export function useSklStore(){return useContext(Context);}
