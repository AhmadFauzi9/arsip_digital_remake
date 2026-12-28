import { resolveTeacherIdentity, teacherCodeCellIssue } from "@/utils/teacherCode";
import { newWorkbook, styleWorkbookSheet } from "@/utils/workbook";
import { MAX_IMPORT_BYTES, MAX_IMPORT_ROWS } from "./teacherWorkbook";
import { planAssignmentChanges } from "./teacherAssignment";
import { assignmentClassKey as classKey } from "@/utils/assignments";

export const WALI_IMPORT_HEADERS = ["Kelas", "Tahun Ajaran", "Kode Guru"];
export const WALI_EXPORT_HEADERS = ["Kelas", "Tahun Ajaran", "Kode Guru", "Nama Wali Kelas", "No. Telepon", "Username", "Password"];
const key = value => String(value).trim().toLowerCase().replace(/[\s/._-]+/g, "");
const yearKey = value => String(value).replaceAll("/", "-");

export async function readWaliWorkbook(file) {
  if (!/\.xlsx$/i.test(file.name) || file.size > MAX_IMPORT_BYTES) throw new Error("Gunakan file .xlsx maksimal 2 MB.");
  const book = await newWorkbook();
  try { await book.xlsx.load(await file.arrayBuffer()); }
  catch { throw new Error("File Excel tidak dapat dibaca. Gunakan template Wali Kelas."); }
  const sheet = book.worksheets[0];
  if (!sheet || sheet.rowCount > MAX_IMPORT_ROWS + 1 || sheet.columnCount > 16) throw new Error("Gunakan lembar pertama dengan maksimal 100 baris data dan 16 kolom.");
  const headers = new Map();
  sheet.getRow(1).eachCell((cell, index) => {
    const name = key(cell.text);
    if (headers.has(name)) throw new Error("Judul kolom duplikat.");
    headers.set(name, index);
  });
  if (!headers.has("kelas") || (!headers.has("kodeguru") && !headers.has("username"))) throw new Error("Kolom Kelas dan Kode Guru wajib tersedia. File lama dengan Username juga diterima.");
  const records = [];
  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const get = name => headers.has(name) ? row.getCell(headers.get(name)).text.trim() : "";
    const record = { rowNumber, className: get("kelas"), year: get("tahunajaran"), code: get("kodeguru"), username: get("username") };
    if (headers.has("kodeguru") && teacherCodeCellIssue(row.getCell(headers.get("kodeguru")).value)) throw new Error(`Baris ${rowNumber}: ${teacherCodeCellIssue(row.getCell(headers.get("kodeguru")).value)}`);
    if (![record.className, record.year, record.code, record.username].some(Boolean)) return;
    row.eachCell(cell => {
      if (cell.value && typeof cell.value === "object" && ("formula" in cell.value || "sharedFormula" in cell.value)) throw new Error(`Baris ${rowNumber}: gunakan nilai biasa, bukan rumus.`);
    });
    if (headers.has("username") && typeof row.getCell(headers.get("username")).value === "number") throw new Error(`Baris ${rowNumber}: Username lama harus berformat teks.`);
    records.push(record);
  });
  if (!records.length) throw new Error("Belum ada baris penugasan yang terisi.");
  return records;
}

export function planWaliImport(records, year, teachers, assignments, master) {
  const counts = new Map();
  records.forEach(row => counts.set(classKey(row.className), (counts.get(classKey(row.className)) || 0) + 1));
  const plan = records.map(record => {
    const errors = [], matches = master.classes.filter(row => classKey(row.name) === classKey(record.className));
    const { teacher, issue: identityIssue } = resolveTeacherIdentity({ code: record.code, username: record.username }, teachers);
    const className = matches[0]?.name || record.className;
    if (matches.length !== 1) errors.push("Kelas tidak terdaftar atau ambigu.");
    if (counts.get(classKey(record.className)) > 1) errors.push("Kelas duplikat dalam file.");
    if (identityIssue) errors.push(identityIssue);
    if (record.year && yearKey(record.year) !== yearKey(year)) errors.push("Tahun ajaran berbeda dari pilihan halaman.");
    const previous = assignments.find(row => row.year === year && row.className === className);
    if (previous && previous.teacherId !== teacher?.id) errors.push("Kelas sudah memiliki wali berbeda. Gunakan Edit.");
    const change = { className, teacherId: teacher?.id || null };
    if (!errors.length) {
      const issue = planAssignmentChanges(year, [change], teachers, assignments, master).issue;
      if (issue) errors.push(issue);
    }
    return { ...record, className, teacher, change, errors };
  });
  const byTeacher = new Map();
  plan.forEach(row => { if (row.teacher) byTeacher.set(row.teacher.id, (byTeacher.get(row.teacher.id) || 0) + 1); });
  return plan.map(row => ({ ...row, errors: [...row.errors, ...(byTeacher.get(row.teacher?.id) > 1 ? ["Guru dipakai lebih dari satu kelas dalam file."] : [])] }));
}

export async function writeWaliWorkbook(rows, year, { template = false } = {}) {
  const book = await newWorkbook(), sheet = book.addWorksheet(template ? "Wali Kelas" : "Penugasan Wali");
  const headers = template ? WALI_IMPORT_HEADERS : WALI_EXPORT_HEADERS;
  sheet.columns = headers.map(header => ({ header, width: header === "Nama Wali Kelas" ? 30 : 24, style: { numFmt: "@" } }));
  rows.forEach(row => sheet.addRow(template ? [row.className, year, row.teacher?.kode_guru || ""] : [row.className, year, row.teacher?.kode_guru || "", row.teacher?.nama || "", row.teacher?.no_hp || "", row.teacher?.username || "", row.teacher?.passwordPreview || ""]));
  styleWorkbookSheet(sheet);
  if (template) {
    const help = book.addWorksheet("Petunjuk");
    ["Isi Kode Guru dari Daftar Guru. Hapus baris yang tidak ingin diimpor.", `Tahun ajaran harus ${year}. Format kelas VII A atau 7-A.`, "Maksimal 100 baris; satu guru hanya untuk satu kelas per tahun.", "Wali berbeda tidak ditimpa. Gunakan Edit untuk mengganti penugasan.", "Seluruh data dan sandi hanya contoh; perubahan sementara di frontend."].forEach(text => help.addRow([text]));
    help.getColumn(1).width = 110;
  }
  return book.xlsx.writeBuffer();
}
