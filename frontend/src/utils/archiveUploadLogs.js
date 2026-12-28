import {archiveDateParts} from "./archiveDateTime";
export const ARCHIVE_UPLOAD_STATUSES={success:"Sukses",partial:"Parsial",failed:"Gagal",processing:"Diproses",skipped:"Dilewati"};
export const archiveUploadTone=status=>({success:"complete",partial:"waiting",failed:"danger"}[status]||"neutral");
export function createArchiveUploadLog({name,files,actor,message,date=new Date().toISOString(),id=crypto.randomUUID()}){
 const success=files.filter(f=>f.status==="success").length,failed=files.filter(f=>f.status==="failed").length,skipped=files.filter(f=>f.status==="skipped").length;
 return {id,name,files,actor,message,date,total:files.length,processed:success+failed+skipped,success,failed,skipped,status:success&&failed?"partial":failed?"failed":success+skipped===files.length&&files.length?(success?"success":"skipped"):"processing"};
}
export function createArchiveUploadExamples(kind="ijazah"){
 return Array.from({length:12},(_,i)=>{const date=`2026-${i<6?"12":"11"}-${String(i%6+10).padStart(2,"0")}T09:00:00+07:00`,status=["success","partial","failed","processing"][i%4],total=i%2?3:1;
 const files=Array.from({length:total},(_,j)=>({id:`${kind}-upload-dummy-${i}-${j}`,name:`DUMMY_${kind.toUpperCase()}_${i+1}_${j+1}.pdf`,date,status:status==="partial"?(j===0?"failed":"success"):status,message:status==="partial"&&j===0||status==="failed"?"PDF contoh tidak dapat dibaca.":status==="processing"?"Menunggu proses simulasi.":"PDF contoh tersimpan pada simulasi."}));
 return {...createArchiveUploadLog({id:`${kind}-upload-dummy-${i+1}`,name:total>1?`DUMMY_BATCH_${i+1}.zip`:files[0].name,files,actor:"Admin (dummy)",date,message:status==="partial"?"Sebagian PDF contoh gagal.":status==="failed"?"PDF contoh tidak dapat dibaca.":status==="processing"?"Menunggu proses simulasi.":"Upload contoh selesai."}),demo:true};});
}
export function filterArchiveUploadLogs(logs,f){
 const contains=(value,query)=>String(value||"").toLowerCase().includes(query.trim().toLowerCase());
 return logs.filter(r=>{const d=archiveDateParts(r.date);return(!f.day||d.day===f.day)&&(!f.month||d.month===f.month)&&(!f.year||d.year===f.year)&&(!f.reason||contains(r.message,f.reason)||r.files.some(x=>contains(x.message,f.reason)))&&(!f.query||[r.id,r.name,r.message,r.actor,ARCHIVE_UPLOAD_STATUSES[r.status],...r.files.flatMap(x=>[x.name,x.message])].some(v=>contains(v,f.query)));}).sort((a,b)=>f.sort.startsWith("name")?a.name.localeCompare(b.name,"id")*(f.sort.endsWith("desc")?-1:1):(Date.parse(a.date)-Date.parse(b.date))*(f.sort.endsWith("desc")?-1:1));
}
