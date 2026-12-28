export {formatArchiveDate as historyDate,archiveDateParts as historyDateParts} from "@/utils/archiveDateTime";
import { DIPLOMA_FIELDS } from "./diplomas";
import { createDiplomaExamples } from "./examples";

export const HISTORY_COLUMNS = [
  { key: "nama", label: "Nama Siswa" }, { key: "nisn", label: "NISN" },
  { key: "ttl", label: "TTL" }, { key: "classId", label: "Kelas" },
  { key: "year", label: "Tahun Lulus" }, { key: "keterangan", label: "Keterangan" },
  { key: "nomor", label: "No Ijazah" }, { key: "keputusan", label: "No Keputusan" },
];
export function diplomaSnapshot(row, classes) {
  return Object.fromEntries(DIPLOMA_FIELDS.map(({key}) => [key, key === "classId" ? classes.find(c => c.id === row.classId)?.name || row.classId : row[key] || ""]));
}
export function diplomaChanged(before, after) {
  return DIPLOMA_FIELDS.some(({key}) => before[key] !== after[key]);
}
export function historyCell(snapshot, key) {
  if (key === "ttl") return [snapshot.tempat, snapshot.lahir].filter(Boolean).join(", ");
  return snapshot[key] || "";
}
export function createDiplomaHistoryExamples() {
  const fields = ["nama","nisn","tempat","lahir","classId","year","keterangan","nomor","keputusan"];
  return createDiplomaExamples().slice(0,12).map((row,i) => {
    const after = diplomaSnapshot(row, [{id:row.classId,name:i%2?"IX B":"IX A"}]);
    const key = fields[i % fields.length];
    const before = {...after, [key]: {nama:row.nama.replace(/a$/, "o"),nisn:`980000${String(i+1).padStart(4,"0")}`,tempat:"Surabaya",lahir:"2010-02-01",classId:"VIII A",year:"2023/2024",keterangan:"Belum lengkap",nomor:`DUMMY-LAMA-${i+1}`,keputusan:"SK-DUMMY/LAMA"}[key]};
    return {id:`diploma-history-dummy-${i+1}`,diplomaId:row.id,before,after,actor:i%2?"Superuser (dummy)":"Admin (dummy)",date:`2026-${i<6?"12":"11"}-${String(i%6+10).padStart(2,"0")}T08:30:00+07:00`,demo:true};
  });
}
