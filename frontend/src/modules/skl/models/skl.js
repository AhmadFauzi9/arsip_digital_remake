import {ARCHIVE_IDENTITY_FIELDS,archiveIdentityIssue,archivePdfIssue} from "@/utils/archiveDocuments";
export const SKL_FIELDS=[...ARCHIVE_IDENTITY_FIELDS,{key:"keterangan",label:"Keterangan"}];
export const SKL_HEADERS=["Nama","NISN","Tempat Lahir","Tanggal Lahir","Kelas","Tahun Lulus","Keterangan","File PDF"];
export const SKL_PAGE_SIZES=[10,25,50,100];
export const MAX_SKL_BATCH_FILES=50;
export function emptySkl(year=""){return {nama:"",nisn:"",tempat:"",lahir:"",classId:"",year,keterangan:"",file:null};}
export function sklIssue(row,master,requireFile=false){return archiveIdentityIssue(row,master)||archivePdfIssue(row.file,requireFile);}
export function sklDuplicateIssue(drafts,rows){
 const seen=new Set(),edited=new Set(drafts.map(r=>r.id).filter(Boolean));
 for(const row of drafts){if(seen.has(row.nisn)||rows.some(r=>!edited.has(r.id)&&r.nisn===row.nisn))return `NISN ${row.nisn} sudah memiliki arsip SKL.`;seen.add(row.nisn);}
 return "";
}
export function createSklExamples(){
 return ["Aditya Pratama","Nabila Putri","Rafi Ramadhan","Alya Safitri","Fajar Maulana","Nadia Lestari","Ahmad Zaid","Salsabila Putri","Farhan Hakim","Naila Zahra","Ilham Maulana","Aisyah Rahma"].map((nama,i)=>({...emptySkl(i%2?"2024/2025":"2025/2026"),id:`skl-dummy-${i+1}`,demo:true,nama,nisn:`960000${String(i+1).padStart(4,"0")}`,tempat:i%2?"Jombang":"Mojokerto",lahir:`2010-03-${String(i+1).padStart(2,"0")}`,classId:`class-${5+i%2}`,keterangan:["Lengkap","Tanggungan SPP","Belum diambil"][i%3]}));
}
export async function createSklExampleFiles(){
 const {PDFDocument,StandardFonts}=await import("pdf-lib");
 return Promise.all(createSklExamples().map(async row=>{const pdf=await PDFDocument.create(),font=await pdf.embedFont(StandardFonts.Helvetica),page=pdf.addPage();page.drawText("DUMMY - BUKAN SKL RESMI",{x:40,y:780,size:20,font});page.drawText(`${row.nama} / ${row.nisn}`,{x:40,y:740,size:12,font});return {id:row.id,file:new File([await pdf.save()],`DUMMY_SKL_${row.nisn}.pdf`,{type:"application/pdf"})};}));
}
