import { resolveTeacherIdentity, teacherCodeCellIssue } from "@/utils/teacherCode";
import { newWorkbook, styleWorkbookSheet } from "@/utils/workbook";
import { coordinatorRoleKey, planCoordinatorChanges } from "./coordinators";

const key = value => String(value || "").toLowerCase().replace(/[\s./_-]+/g, "");
export async function readCoordinatorWorkbook(file, selectedYear) {
  if (!/\.xlsx$/i.test(file.name) || file.size > 2 * 1024 * 1024) throw new Error("Gunakan file .xlsx maksimal 2 MB.");
  const book = await newWorkbook();
  try { await book.xlsx.load(await file.arrayBuffer()); } catch { throw new Error("File Excel tidak dapat dibaca. Gunakan template penugasan Jabatan."); }
  const sheet = book.worksheets[0], headers = new Map();
  if (!sheet || sheet.rowCount > 101 || sheet.columnCount > 16) throw new Error("Gunakan maksimal 100 baris data dan 16 kolom.");
  sheet.getRow(1).eachCell((cell, index) => {
    if (cell.isMerged && cell.master.address !== cell.address) return;
    if (cell.value == null) return;
    const name = key(cell.text);
    if (headers.has(name)) throw new Error("Judul kolom duplikat.");
    headers.set(name, index);
  });
  if (!headers.has("jabatan") || (!headers.has("kodeguru") && !headers.has("username"))) throw new Error("Gunakan template Jabatan, Tahun Ajaran dan Kode Guru. File lama dengan Username juga diterima. Nama pada Excel tidak otomatis membuat akun.");
  const records = [];
  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const issues = [];
    function get(name) {
      if (!headers.has(name)) return "";
      const cell = row.getCell(headers.get(name));
      if (cell.value == null) return "";
      if (name === "kodeguru" && teacherCodeCellIssue(cell.value)) issues.push(teacherCodeCellIssue(cell.value));
      if (typeof cell.value === "object" && ("formula" in cell.value || "sharedFormula" in cell.value)) { issues.push("Gunakan nilai biasa, bukan rumus."); return ""; }
      if (name === "username" && typeof cell.value === "number") issues.push("Username harus berformat teks.");
      return cell.text.trim();
    }
    const draft = { jabatan: get("jabatan"), code: get("kodeguru"), username: get("username"), year: get("tahunajaran") || selectedYear };
    if (!draft.jabatan && !draft.code && !draft.username && !issues.length) return;
    draft.year = draft.year.replace(/\s*[-/]\s*/g, "/");
    if (draft.year !== selectedYear) issues.push("Tahun ajaran berbeda dari pilihan halaman.");
    records.push({ rowNumber, draft, issues });
  });
  if (!records.length) throw new Error("Belum ada penugasan yang terisi.");
  return records;
}
export function planCoordinatorImport(records, roles, assignments, teachers, years) {
  const seen = new Set();
  return records.map(record => {
    const errors = [...record.issues], role = roles.find(item => coordinatorRoleKey(item.jabatan) === coordinatorRoleKey(record.draft.jabatan));
    const { teacher, issue: identityIssue } = resolveTeacherIdentity({ code: record.draft.code, username: record.draft.username }, teachers);
    if (!role) errors.push("Jabatan tidak ditemukan. Gunakan nama pada template.");
    if (identityIssue) errors.push(identityIssue);
    const pair = role?.id + ":" + teacher?.id;
    if (role && teacher) {
      if (seen.has(pair)) errors.push("Guru dan jabatan ganda dalam file.");
      seen.add(pair);
      const existing = assignments.filter(row => row.year === record.draft.year && row.roleId === role.id).map(row => row.teacherId);
      if (existing.includes(teacher.id)) errors.push("Guru sudah ditugaskan pada jabatan ini. Gunakan Edit.");
      if (!errors.length) {
        const issue = planCoordinatorChanges(record.draft.year, [{ roleId: role.id, teacherIds: [...existing, teacher.id] }], roles, assignments, teachers, years).issue;
        if (issue) errors.push(issue);
      }
    }
    return { ...record, teacher, payload: { roleId: role?.id, teacherId: teacher?.id }, errors };
  });
}
export async function writeCoordinatorWorkbook(rows, year, { template = false } = {}) {
  const book = await newWorkbook(), sheet = book.addWorksheet("Penugasan Jabatan");
  const columns = template ? ["Jabatan", "Tahun Ajaran", "Kode Guru"] : ["No", "Jabatan", "Kode Guru", "Nama Guru", "NIP / NIY", "Nomor HP", "Username", "Tahun Ajaran"];
  sheet.columns = columns.map(header => ({ header, width: header === "Jabatan" ? 65 : header === "Nama Guru" ? 30 : 23, style: { numFmt: "@" } }));
  let no = 0;
  for (const row of rows) {
    if (template) sheet.addRow([row.jabatan, year, ""]);
    else for (const teacher of row.teachers.length ? row.teachers : [null]) sheet.addRow([String(++no), row.jabatan, teacher?.kode_guru || "", teacher?.nama || "", teacher?.nip_niy || "", teacher?.no_hp || "", teacher?.username || "", year]);
  }
  styleWorkbookSheet(sheet);
  if (template) {
    const help = book.addWorksheet("Petunjuk");
    ["Isi Kode Guru yang terdaftar di Daftar Guru. File lama dengan Username tetap diterima. Hapus baris yang tidak akan diimpor.", "Satu jabatan boleh diulang untuk beberapa guru berbeda. Satu guru boleh memegang beberapa jabatan.", "Pasangan jabatan dan guru yang sama tidak boleh ganda. Guru harus aktif.", "Impor menambahkan guru tanpa melepas guru lama. Tahun harus sesuai pilihan halaman.", "Maksimal 100 baris, file .xlsx 2 MB. Perubahan hanya di memori frontend."].forEach(text => help.addRow([text]));
    help.getColumn(1).width = 110;
  }
  return book.xlsx.writeBuffer();
}
