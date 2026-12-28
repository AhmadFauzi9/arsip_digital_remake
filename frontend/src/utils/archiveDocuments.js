export const ARCHIVE_IDENTITY_FIELDS = [
  {key:"nama",label:"Nama Siswa"},{key:"nisn",label:"NISN"},
  {key:"tempat",label:"Tempat Lahir"},{key:"lahir",label:"Tanggal Lahir",type:"date"},
  {key:"classId",label:"Kelas",source:"classes"},{key:"year",label:"Tahun Lulus",source:"years"},
];
export const MAX_ARCHIVE_PDF_BYTES=1024*1024;
export function archiveIdentityIssue(row,master){
 if(!row.nama.trim())return "Nama siswa wajib diisi.";
 if(!/^\d{10}$/.test(row.nisn))return "NISN harus 10 digit angka.";
 if(!row.tempat.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(row.lahir)||Number.isNaN(Date.parse(row.lahir))||new Date(row.lahir).toISOString().slice(0,10)!==row.lahir)return "Lengkapi tempat dan tanggal lahir yang valid.";
 if(!master.classes.some(c=>c.id===row.classId))return "Pilih kelas yang terdaftar.";
 if(!master.years.some(y=>y.name===row.year))return "Pilih tahun lulus yang terdaftar.";
 return "";
}
export function archivePdfIssue(file,required=false){
 if(required&&!file)return "Pilih file PDF.";
 if(file&&(!/\.pdf$/i.test(file.name)||(file.type&&file.type!=="application/pdf")||!file.size||file.size>MAX_ARCHIVE_PDF_BYTES))return "Gunakan PDF tidak kosong maksimal 1 MB.";
 return "";
}
export async function verifyArchivePdf(file){
 const {PDFDocument}=await import("pdf-lib");
 try{const pdf=await PDFDocument.load(await file.arrayBuffer());if(!pdf.getPageCount())throw Error();}
 catch{throw Error(`${file.name}: PDF tidak dapat dibaca atau dilindungi sandi.`);}
}
export function archiveDescriptionTone(value){
 const text=String(value||"").trim().replace(/\s+/g," ").toLowerCase();
 if(["lengkap","aman","lunas","sudah diambil","tidak ada tanggungan"].includes(text))return "complete";
 if(/tanggungan|tunggakan|belum lunas/.test(text))return "danger";
 if(/belum|kurang|menunggu/.test(text))return "waiting";
 return "neutral";
}
