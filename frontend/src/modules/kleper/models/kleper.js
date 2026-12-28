import { matchesClassFilter } from "@/utils/classFilters";
export const KLEPER_PAGE_SIZES=[10,25,50,100];
export const KLEPER_LETTERS="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
export const KLEPER_COLUMNS=[
 {key:"number",label:"No",width:6},{key:"nis",label:"No Induk",width:14},
 {key:"nama",label:"Nama",width:38},{key:"entryClass",label:"Kelas Masuk",width:14},
 {key:"entryYear",label:"Tahun Masuk",width:16},{key:"exitClass",label:"Kelas Keluar",width:14},
 {key:"exitYear",label:"Tahun Keluar",width:16},{key:"description",label:"Keterangan",width:35},
];
export function kleperInitial(name){
 const first=String(name||"").trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").charAt(0).toUpperCase();
 return /^[A-Z]$/.test(first)?first:"#";
}
export function deriveKleperStudents(students,master){
 return students.map(student=>{
  const entry=master.classes.find(c=>c.name===student.kelas_diterima),exit=master.classes.find(c=>c.id===student.kelas_keluar_id),entryYear=master.years.find(y=>y.name===student.tahun_masuk),exitYear=master.years.find(y=>y.name===student.tahun_keluar);
  const left=Boolean(student.status&&student.status!=="Aktif");
  return {id:student.id,nis:student.nis||"",nama:student.nama||"",letter:kleperInitial(student.nama),entryClassId:entry?.id||"",entryClass:entry?.name||student.kelas_diterima||"",entryYear:entryYear?.name||student.tahun_masuk||"",exitClassId:left?exit?.id||student.kelas_keluar_id||"":"",exitClass:left?exit?.name||"":"",exitYear:left?exitYear?.name||student.tahun_keluar||"":"",description:[left?student.status:"",left?student.alasan_keluar:"",student.catatan].filter(Boolean).join(" · "),status:student.status||""};
 });
}
export function filterKleper(rows,filters){
 const query=filters.query.trim().toLocaleLowerCase("id-ID");
 const filtered=rows.filter(r=>(!filters.letter||r.letter===filters.letter)&&matchesClassFilter(r.entryClass,{grade:filters.entryGrade,section:filters.entrySection})&&(!filters.entryYear||r.entryYear===filters.entryYear)&&matchesClassFilter(r.exitClass,{grade:filters.exitGrade,section:filters.exitSection})&&(!filters.exitYear||r.exitYear===filters.exitYear)&&[r.nama,r.nis,r.entryClass,r.entryYear,r.exitClass,r.exitYear,r.description].some(v=>String(v).toLocaleLowerCase("id-ID").includes(query)));
 filtered.sort((a,b)=>a.letter.localeCompare(b.letter,"id")||a.nama.localeCompare(b.nama,"id",{numeric:true})||a.nis.localeCompare(b.nis,"id",{numeric:true}));
 const counts=new Map();return filtered.map(r=>{const number=(counts.get(r.letter)||0)+1;counts.set(r.letter,number);return {...r,number};});
}
export function groupKleper(rows){return [...new Set(rows.map(r=>r.letter))].map(letter=>({letter,rows:rows.filter(r=>r.letter===letter)}));}
export function kleperFilterSummary(filters){
 return [filters.query&&`Cari: ${filters.query}`,filters.letter&&`Huruf: ${filters.letter}`,filters.entryGrade&&`Kelas masuk: ${filters.entryGrade}${filters.entrySection?" "+filters.entrySection:""}`,filters.entryYear&&`Tahun masuk: ${filters.entryYear}`,filters.exitGrade&&`Kelas keluar: ${filters.exitGrade}${filters.exitSection?" "+filters.exitSection:""}`,filters.exitYear&&`Tahun keluar: ${filters.exitYear}`].filter(Boolean).join(" · ")||"Semua data siswa";
}
