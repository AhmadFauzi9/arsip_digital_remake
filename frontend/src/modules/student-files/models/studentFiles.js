import { matchesClassFilter } from "@/utils/classFilters";
import { assignmentClassParts } from "@/utils/assignments";

export const FILE_PAGE_SIZES = [10, 25, 50, 100];
export const MAX_FILE_BYTES = 1024 * 1024;
export const FILE_TYPES = [{ key: "depan", label: "Ijazah Depan" }, { key: "belakang", label: "Transkrip" }, { key: "kk", label: "KK" }];
export const UPLOAD_SCOPES = [
  { value: "lengkap_gabung", label: "Lengkap (Satu file)" }, { value: "depan", label: "Hanya Depan" },
  { value: "lengkap", label: "Depan + Belakang" }, { value: "belakang", label: "Hanya Transkrip" },
];
export const FILE_DESCRIPTIONS = [
  ["LENGKAP", "Lengkap"], ["BELUM LENGKAP", "Belum Lengkap"], ["KURANG IJAZAH", "Kurang Ijazah (Semua)"],
  ["KURANG IJAZAH (DEPAN)", "Kurang Ijazah (Depan)"], ["KURANG IJAZAH (BELAKANG)", "Kurang Ijazah (Belakang)"],
  ["KURANG KK", "Kurang KK"], ["IJAZAH BLUR", "Ijazah Blur (Semua)"], ["IJAZAH DEPAN BLUR", "Ijazah Depan Blur"],
  ["IJAZAH BELAKANG BLUR", "Ijazah Belakang Blur"], ["KK BLUR", "KK Blur"], ["KURANG KK & IJAZAH BLUR", "Kurang KK & Ijazah Blur"],
];
export function classParts(name) {
  return assignmentClassParts(name);
}
export function describeStatus(description = "") {
  const text = description.toUpperCase();
  return /KURANG|BELUM/.test(text) ? "missing" : text.includes("BLUR") ? "blur" : text.includes("LENGKAP") ? "complete" : "neutral";
}
export function fileIsBlurred(description, key) {
  const text = (description || "").toUpperCase();
  return text === "BLUR" || (key === "kk" ? text.includes("KK BLUR") : text.includes("IJAZAH BLUR") || text.includes(`IJAZAH ${key === "depan" ? "DEPAN" : "BELAKANG"} BLUR`));
}
export function buildFileRows(students, entries, master, includeInactive = false) {
  return Object.entries(entries).flatMap(([id, entry]) => {
    const student = ["archived", "trash"].includes(entry.state) && entry.snapshot ? entry.snapshot : students.find(row => row.id === id) || entry.record;
    if (!student) return [];
    const klass = master.classes.find(row => row.id === student.classId);
    const className = ["archived", "trash"].includes(entry.state) ? entry.className || klass?.name || "" : klass?.name || "";
    return [{ id, student, nama: student.nama, nis: student.nis, nisn: student.nisn,
      classId: student.classId, className, year: entry.year || master.activeYear?.name || "",
      keterangan: entry.keterangan || "BELUM LENGKAP", files: entry.files || {}, state: entry.state || "active", ...classParts(className) }];
  }).filter(row => includeInactive || row.state === "active");
}
export function filterFileRows(rows, { query, grade, section, year, description, sort }) {
  const text = query.trim().toLocaleLowerCase("id-ID"), ket = description.trim().toLocaleLowerCase("id-ID");
  return rows.filter(row => matchesClassFilter(row.className, { grade, section }) && (!year || row.year === year) &&
    (!ket || row.keterangan.toLocaleLowerCase("id-ID").includes(ket)) && (!text || [row.nama, row.nis, row.nisn, row.className, row.year, row.keterangan].some(value => String(value || "").toLocaleLowerCase("id-ID").includes(text))))
    .sort((a, b) => sort === "nama_asc" ? a.nama.localeCompare(b.nama, "id-ID") : sort === "tahun_desc" ? b.year.localeCompare(a.year, "id-ID", { numeric: true }) : sort === "kelas_asc" ? Number(a.grade) - Number(b.grade) || a.section.localeCompare(b.section, "id-ID", { numeric: true }) || a.nama.localeCompare(b.nama, "id-ID") : 0);
}
export function uploadFilesForScope(scope, files) {
  return { ...(scope === "lengkap_gabung" ? { depan: files.gabung, belakang: files.gabung } : { ...(scope !== "belakang" ? { depan: files.depan } : {}), ...(scope !== "depan" ? { belakang: files.belakang } : {}) }), kk: files.kk };
}
export function validateFile(file) {
  if (!file) return "";
  if (!file.size) return "File kosong tidak dapat diunggah.";
  if (file.size > MAX_FILE_BYTES) return "Ukuran file terlalu besar. Maksimal 1 MB.";
  if (!/\.(pdf|jpe?g|png)$/i.test(file.name) || !["application/pdf", "image/jpeg", "image/png", ""].includes(file.type)) return "Gunakan PDF, JPG, JPEG atau PNG.";
  return "";
}
export function validateUpload(row, draft, master) {
  if (!/^\d{10}$/.test(row.nisn || "")) return "NISN harus diisi dengan 10 digit angka. Lengkapi melalui Data Siswa.";
  if (!row.nis) return "Nomor Induk wajib diisi melalui Data Siswa.";
  if (!row.nama?.trim() || row.nama.length > 50) return "Nama Siswa wajib diisi, maksimal 50 karakter. Perbaiki melalui Data Siswa.";
  if (!row.classId || !row.className) return "Kelas wajib dipilih melalui Data Siswa.";
  if (!/^\d{4}\/\d{4}$/.test(row.year) || Number(row.year.slice(5)) !== Number(row.year.slice(0, 4)) + 1) return "Tahun ajaran tidak valid.";
  if (!master.years.some(item => item.name === row.year)) return "Tahun ajaran belum terdaftar pada Periode Akademik.";
  if (!FILE_DESCRIPTIONS.some(([value]) => value === draft.keterangan)) return "Pilih keterangan yang tersedia.";
  if (!UPLOAD_SCOPES.some(item => item.value === draft.scope)) return "Pilih mode ijazah yang tersedia.";
  if (draft.scope === "lengkap" && Boolean(draft.files.depan) !== Boolean(draft.files.belakang)) return "Untuk mode Depan + Belakang, unggah kedua file. Gunakan Hanya Depan atau Hanya Transkrip untuk satu bagian.";
  for (const file of Object.values(uploadFilesForScope(draft.scope, draft.files))) { const issue = validateFile(file); if (issue) return issue; }
  return "";
}
export function yearAfter(year) { const start = Number(year.slice(0, 4)); return `${start + 1}/${start + 2}`; }
export function planPromotion(rows, grade, year, master) {
  const nextYear = yearAfter(year);
  if (!year || !master.years.some(row => row.name === year) || !master.years.some(row => row.name === nextYear)) return { issue: "Tahun asal dan tujuan harus terdaftar pada Periode Akademik. Siapkan tahun tujuan terlebih dahulu." };
  if (rows.some(row => row.year === year && row.grade === "9")) return { issue: `Arsipkan seluruh kelas 9 tahun ${year} terlebih dahulu.` };
  if (grade === "7" && rows.some(row => row.year === year && row.grade === "8")) return { issue: "Kelas 8 harus dinaikkan terlebih dahulu sebelum kelas 7 → 8." };
  const targets = rows.filter(row => row.year === year && row.grade === grade);
  if (!targets.length) return { issue: "Tidak ada data siswa pada tingkat dan tahun yang dipilih." };
  const moves = targets.map(row => ({ id: row.id, classId: master.classes.find(item => { const parts = classParts(item.name); return parts.grade === String(Number(grade) + 1) && parts.section === row.section; })?.id }));
  if (moves.some(move => !move.classId)) return { issue: "Kelas tujuan belum tersedia pada Master Kelas." };
  return { moves, nextYear };
}
