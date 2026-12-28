import { ACADEMIC_SEMESTERS } from "@/utils/academicPeriod";
import { assignmentClassKey } from "@/utils/assignments";

export const REPORT_SORTS = [
  { value: "name", label: "Nama A–Z" }, { value: "name_desc", label: "Nama Z–A" },
  { value: "nis", label: "NIS ↑" }, { value: "nis_desc", label: "NIS ↓" },
  { value: "class", label: "Kelas ↑" }, { value: "class_desc", label: "Kelas ↓" },
  { value: "period_asc", label: "Tahun ↑" }, { value: "period", label: "Tahun ↓" },
];
export const REPORT_TERMS = ACADEMIC_SEMESTERS;
export const REPORT_PAGE_SIZES = [10, 25, 50, 100];
export const MAX_REPORT_PDF_BYTES = 1024 * 1024;
export const MAX_REPORT_BATCH_FILES = 50;

export function reportRecordKey(studentId, period, term, reportType = "semester") {
  return `report:${reportType}:${studentId}:${period}:${term}`;
}

export function makeReportRecord(student, period, term, reportType = "semester") {
  return { id: reportRecordKey(student.id, period, term, reportType), reportType, student, period, term, file: null, state: "kosong", identity: "belum-diproses" };
}

export function validateBatchFiles(files) {
  if (!files?.length) return "Pilih satu atau lebih file PDF.";
  if (files.length > MAX_REPORT_BATCH_FILES) return `Maksimal ${MAX_REPORT_BATCH_FILES} file PDF per batch. Anda memilih ${files.length} file.`;
  if (files.some(file => !file.size)) return "PDF kosong tidak dapat dimasukkan ke antrean.";
  const invalid = files.find(file => (file.type && file.type !== "application/pdf") || !file.name.toLowerCase().endsWith(".pdf"));
  if (invalid) return `${invalid.name}: berkas harus berformat PDF.`;
  const oversized = files.find(file => file.size > MAX_REPORT_PDF_BYTES);
  if (oversized) return `${oversized.name}: ukuran PDF maksimal ${MAX_REPORT_PDF_BYTES / 1024 / 1024} MB.`;
  return "";
}

export function filterSemesterReports(rows, { query = "", classIds = null, term = "", period = "", sort = "name", classes = [] }) {
  const q = query.trim().toLocaleLowerCase("id-ID");
  const names = new Map(classes.map(row => [String(row.id), assignmentClassKey(row.name)]));
  const field = sort.startsWith("nis") ? "nis" : sort.startsWith("class") ? "class" : sort.startsWith("period") ? "period" : "name";
  const direction = sort.endsWith("_desc") || sort === "period" ? -1 : 1;
  const value = row => String(field === "nis" ? row.student.nis || "" : field === "class" ? names.get(String(row.student.classId)) || "" : field === "period" ? row.period || "" : row.student.nama || "").trim();
  const compare = (a, b) => String(a || "").localeCompare(String(b || ""), "id-ID", { numeric: true, sensitivity: "base" });
  return rows.filter(row => (classIds === null || classIds.includes(String(row.student.classId))) && (!term || !row.term || row.term === term) && (!period || row.period === period) && (!q || `${row.student.nama} ${row.student.nis || ""} ${row.student.nisn || ""}`.toLocaleLowerCase("id-ID").includes(q)))
    .sort((a, b) => {
      const left = value(a), right = value(b);
      if (!left || !right) return left ? -1 : right ? 1 : compare(a.id, b.id);
      return direction * compare(left, right) || compare(a.student.nama, b.student.nama) || compare(a.student.nis, b.student.nis) || compare(a.id, b.id);
    });
}
