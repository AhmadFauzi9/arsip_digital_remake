"use client";
import { useState, useEffect } from "react";
import { useStudentFilesStore } from "./StudentFilesStore";
import { filterUploadLogs } from "../models/uploadLogs";
import useRowSelection from "@/hooks/useRowSelection";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { newWorkbook } from "@/utils/workbook";
import { downloadWorkbook } from "@/utils/download";

export default function useUploadLogs() {
  const { logs } = useStudentFilesStore(), feedback = useFeedback();
  const [filters,setFilters] = useState({query:"",status:"",year:"",month:"",day:"",sort:"newest"});
  const [page,setPage] = useState(1), [size,setSize] = useState(10), [detail,setDetail] = useState(null);
  const rows = filterUploadLogs(logs, filters), selection = useRowSelection(rows);
  const limit = size === "all" ? Math.max(1, rows.length) : Number(size), pages = Math.max(1, Math.ceil(rows.length / limit)), current = Math.min(page,pages), start = (current-1)*limit, shown = rows.slice(start,start+limit);
  const clearSelection = selection.setSelected;
  useEffect(()=>{setPage(1);clearSelection([]);},[filters, clearSelection]); // Selection belongs to the current filter.
  async function exportLogs() {
    if (!rows.length) { feedback("Tidak ada log sesuai filter.","validation");return; }
    try { const book=await newWorkbook(), sheet=book.addWorksheet("Log Upload");sheet.addRow(["Nama","NISN","Kelas","Tahun Ajaran","Status","Keterangan","Tindakan","Uploader","Tanggal Upload"]);rows.forEach(r=>sheet.addRow([r.nama,r.nisn,r.kelas,r.year,r.status,r.message,r.action,r.uploader,r.date]));downloadWorkbook(await book.xlsx.writeBuffer(),"LOG_UPLOAD_BERKAS"); } catch { feedback("Ekspor log gagal.","error"); }
  }
  function unavailable() { feedback("Penghapusan log belum tersedia. Catatan proses diperlukan untuk pemeriksaan dan pemulihan upload.","validation"); }
  return {filters,change:(key,value)=>setFilters(old=>({...old,[key]:value})),rows,shown,logs,selected:selection.selected,select:selection.select,selectPage:checked=>selection.selectPage(shown,checked),page:current,pages,start,size,setSize,setPage,detail,setDetail,exportLogs,unavailable,refresh:()=>{selection.setSelected([]);feedback("Log pratinjau diperiksa. Belum terhubung ke proses server.","info");}};
}
