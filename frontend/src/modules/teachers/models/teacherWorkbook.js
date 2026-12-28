import { newWorkbook, styleWorkbookSheet } from "@/utils/workbook";
import { emptyTeacher, TEACHER_FIELDS, validateTeacher } from "./teachers";
import { attachInitialAssignmentSheet } from "./teacherInitialWorkbook";
import { INITIAL_ASSIGNMENT_HEADERS } from "./teacherIntake";
import { teacherEmploymentStatus } from "@/utils/teacherEmployment";
import { teacherCodeCellIssue } from "@/utils/teacherCode";

export const MAX_IMPORT_ROWS = 100;
export const MAX_IMPORT_BYTES = 2 * 1024 * 1024;
export const IMPORT_COLUMNS = [...TEACHER_FIELDS.map(field => ({ key: field.key, label: field.label })),
  { key: "jenis_kelamin", label: "Jenis Kelamin" }];
const headerKey = value => value.trim().toLocaleLowerCase("id-ID").replace(/[\s/]+/g, "");

export async function readTeacherWorkbook(file) {
  if (!/\.xlsx$/i.test(file.name)) throw new Error("Pilih file Excel .xlsx.");
  if (file.size > MAX_IMPORT_BYTES) throw new Error("Ukuran file maksimal 2 MB.");
  const workbook = await newWorkbook();
  try { await workbook.xlsx.load(await file.arrayBuffer()); }
  catch { throw new Error("File Excel tidak dapat dibaca. Gunakan file .xlsx dari template."); }
  const sheet = workbook.getWorksheet("Data Guru") || workbook.worksheets[0];
  if (!sheet) throw new Error("File tidak memiliki lembar kerja.");
  if (sheet.rowCount > MAX_IMPORT_ROWS + 1 || sheet.columnCount > 16) throw new Error(`Maksimal ${MAX_IMPORT_ROWS} baris data dan 16 kolom pada Data Guru.`);
  const headers = new Map();
  sheet.getRow(1).eachCell((cell, index) => {
    const key = headerKey(cell.text);
    if (headers.has(key) && (key === "kodeguru" || IMPORT_COLUMNS.some(column => headerKey(column.label) === key))) throw new Error(`Kolom ${cell.text} ditulis lebih dari sekali.`);
    headers.set(key, index);
  });
  const missing = IMPORT_COLUMNS.filter(column => !headers.has(headerKey(column.label)));
  if (missing.length) throw new Error(`Kolom belum lengkap: ${missing.map(column => column.label).join(", ")}. Gunakan template.`);
  const records = [];
  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const draft = emptyTeacher(), issues = [];
    for (const column of IMPORT_COLUMNS) {
      const cell = row.getCell(headers.get(headerKey(column.label)));
      if (column.key === "kode_guru" && teacherCodeCellIssue(cell.value)) issues.push(teacherCodeCellIssue(cell.value));
      if (cell.value && typeof cell.value === "object" && ("formula" in cell.value || "sharedFormula" in cell.value)) issues.push(`${column.label}: gunakan nilai biasa, bukan rumus.`);
      const value = cell.value instanceof Date ? cell.value.toISOString().slice(0, 10) : cell.text.trim();
      draft[column.key] = value;
    }
    const reference = draft.kode_guru;
    if (reference || Object.values(draft).some(value => Array.isArray(value) ? value.length : value)) records.push({ rowNumber, draft, issues, reference, initialAssignments: [] });
  });
  if (!records.length) throw new Error("Belum ada baris guru yang terisi pada lembar pertama.");
  attachInitialAssignmentSheet(workbook, records);
  return records;
}

export function planTeacherImport(records, teachers) {
  const seen = [...teachers];
  return records.map(record => {
    const errors = [...record.issues];
    const issue = validateTeacher(record.draft, seen);
    if (issue) errors.push(issue);
    if (!errors.length) seen.push({ ...record.draft, id: `file-${record.rowNumber}` });
    return { ...record, errors };
  });
}

export async function writeTeacherWorkbook(teachers, { template = false, includePasswords = false, reference } = {}) {
  const workbook = await newWorkbook();
  const sheet = workbook.addWorksheet("Data Guru");
  const columns = template ? IMPORT_COLUMNS : [...IMPORT_COLUMNS, { key: "username", label: "Username Contoh" }, { key: "status", label: "Status Akun Contoh" }, { key: "employmentStatus", label: "Status Kepegawaian" }, { key: "employmentDate", label: "Tanggal Status Kepegawaian" }, { key: "employmentReason", label: "Catatan Kepegawaian" }, ...(includePasswords ? [{ key: "passwordPreview", label: "Sandi Contoh" }] : [])];
  sheet.columns = columns.map(column => ({ key: column.key, header: column.label, width: column.key === "nama" ? 28 : 23, style: { numFmt: "@" } }));
  teachers.forEach(teacher => sheet.addRow({ ...teacher, status: teacher.active ? "Aktif" : "Nonaktif", employmentStatus: teacherEmploymentStatus(teacher), employmentDate: teacher.employmentChange?.date || "", employmentReason: teacher.employmentChange?.reason || "" }));
  styleWorkbookSheet(sheet);
  if (template) {
    const initial = workbook.addWorksheet("Penugasan Awal");
    initial.columns = INITIAL_ASSIGNMENT_HEADERS.map(header => ({ header, width: header === "Tujuan" ? 48 : 26, style: { numFmt: "@" } }));
    styleWorkbookSheet(initial);
    if (reference) {
      const catalog = workbook.addWorksheet("Referensi");
      catalog.columns = ["Tahun Ajaran", "Kelas", "Jabatan"].map(header => ({ header, width: header === "Jabatan" ? 64 : 24, style: { numFmt: "@" } }));
      const count = Math.max(reference.years.length, reference.classes.length, reference.roles.length);
      for (let i = 0; i < count; i++) catalog.addRow([reference.years[i]?.name || "", reference.classes[i]?.name || "", reference.roles[i]?.jabatan || ""]);
      styleWorkbookSheet(catalog);
    }
    const help = workbook.addWorksheet("Petunjuk");
    ["Isi biodata pada Data Guru. Nama dan Kode Guru wajib; NIP / NIY yang terisi harus unik.", "Tanggal lahir: YYYY-MM-DD. Jenis kelamin: L atau P.", "Penugasan Awal opsional. Jika diisi, beri Kode Guru unik di Data Guru, misalnya 35, lalu gunakan kode yang sama pada Penugasan Awal.", "Kode Guru tersimpan pada Data Guru: 1–16 digit unik, bukan username akun. Gunakan sel teks untuk mempertahankan nol awal.", "Jenis Penugasan: Wali Kelas atau Jabatan. Tujuan berisi kelas atau nama jabatan sesuai Referensi.", "Contoh: 35 | 2026/2027 | Wali Kelas | VII A. Baris lain: 35 | 2026/2027 | Jabatan | Koord. PIP.", "Ulangi Kode Guru untuk beberapa jabatan/tahun. Satu guru hanya satu kelas per tahun; kelas yang sudah terisi tidak ditimpa.", "Kosongkan Penugasan Awal jika hanya mengimpor biodata. Kode Guru wajib tersedia pada Data Guru, termasuk jika hanya mengimpor biodata.", "Seluruh biodata dan penugasan harus valid sebelum disimpan bersama. Perubahan selanjutnya melalui Wali Kelas/Master Jabatan.", "Maksimal 100 guru, 500 penugasan, 2 MB. Hasil hanya sementara di frontend."].forEach(text => help.addRow([text]));
    help.getColumn(1).width = 115;
  }
  return workbook.xlsx.writeBuffer();
}
