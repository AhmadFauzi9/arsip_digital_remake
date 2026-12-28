import {ARCHIVE_IDENTITY_FIELDS,archiveIdentityIssue,archivePdfIssue,archiveDescriptionTone} from "@/utils/archiveDocuments";
export const DIPLOMA_FIELDS = [...ARCHIVE_IDENTITY_FIELDS,{key:"nomor",label:"No Ijazah"},{key:"keputusan",label:"No Keputusan"},{key:"keterangan",label:"Keterangan"}];
export const DIPLOMA_HEADERS = ["Nama","NISN","Tempat Lahir","Tanggal Lahir","Kelas","Tahun Lulus","No Ijazah","No Keputusan","Keterangan","File PDF"];
export const diplomaDescriptionTone=archiveDescriptionTone;
export function emptyDiploma(year="") { return {nama:"",nisn:"",tempat:"",lahir:"",classId:"",year,nomor:"",keputusan:"",keterangan:"",file:null}; }
export function diplomaIssue(row,master,requireFile=false) {
  const identityIssue=archiveIdentityIssue(row,master);if(identityIssue)return identityIssue;
  if (!row.nomor.trim() || !row.keputusan.trim()) return "Nomor ijazah dan nomor keputusan wajib diisi.";
  if (requireFile && !row.file) return "Pilih PDF ijazah.";
  const pdfIssue=archivePdfIssue(row.file);if(pdfIssue)return pdfIssue;
  return "";
}
