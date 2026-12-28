import { newWorkbook, styleWorkbookSheet } from "@/utils/workbook";
import { subjectAssignmentKey } from "./subjectTeachers";
import { resolveTeacherIdentity, teacherCodeCellIssue } from "@/utils/teacherCode";

const HEADERS = ["Kode Guru", "Nama Guru", "Kelas", "Mata Pelajaran"];
export async function writeSubjectWorkbook(rows, classes, { template = false, subjects } = {}) {
  const book = await newWorkbook(), sheet = book.addWorksheet("Penugasan");
  sheet.columns = (template ? HEADERS : ["Kode Guru", "Nama Guru", "NIP/NIY", "Username", "Kelas", "Mata Pelajaran", "Tahun Ajaran", "Semester"]).map(header => ({ header, width: header === "Mata Pelajaran" ? 35 : 24, style: { numFmt: "@" } }));
  if (!template) rows.forEach(teacher => teacher.items.forEach(row => sheet.addRow([teacher.kode_guru || "", teacher.nama, teacher.nip_niy, teacher.username, classes.find(item => item.id === row.classId)?.name || "", subjects.find(item => item.id === row.subjectId)?.name || "", row.year, row.semester])));
  styleWorkbookSheet(sheet);
  if (template) {
    const available = subjects.filter(row => row.active);
    const reference = book.addWorksheet("Referensi"); reference.addRow(["Kode Guru", "Nama Guru", "Username", "Kelas", "Mata Pelajaran"]);
    for (let i = 0; i < Math.max(rows.length, classes.length, available.length); i++) reference.addRow([rows[i]?.kode_guru || "", rows[i]?.nama || "", rows[i]?.username || "", classes[i]?.name || "", available[i]?.name || ""]);
    reference.columns.forEach(column => { column.width = 30; });
    book.addWorksheet("Petunjuk").addRow(["Isi Kode Guru dan Nama Guru sesuai Daftar Guru, kelas/mapel dari Referensi. Tahun/semester mengikuti halaman. Kode 1–16 digit disimpan sebagai teks. Maksimal 500 baris, 2 MB. Impor menambah tugas, tidak membuat guru/akun baru. Template lama berbasis Username masih diterima; bila kode dan username ada keduanya harus sesuai guru yang sama."]);
  }
  return book.xlsx.writeBuffer();
}

export async function readSubjectWorkbook(file, teachers, classes, period, assignments, subjects) {
  if (!file || !/\.xlsx$/i.test(file.name) || file.size > 2 * 1024 * 1024) throw Error("Gunakan Excel .xlsx maksimal 2 MB.");
  const book = await newWorkbook();
  try { await book.xlsx.load(await file.arrayBuffer()); } catch { throw Error("File Excel tidak dapat dibaca."); }
  const sheet = book.getWorksheet("Penugasan");
  if (!sheet || sheet.rowCount > 501 || sheet.columnCount > 10) throw Error("Gunakan lembar Penugasan dari template, maksimal 500 baris.");
  const headers = sheet.getRow(1).values.slice(1).map(value => String(value).trim());
  if (["Kelas", "Mata Pelajaran"].some(header => headers.filter(value => value === header).length !== 1) || (!headers.includes("Kode Guru") && !headers.includes("Username")) || ["Kode Guru", "Username", "Nama Guru"].some(header => headers.filter(value => value === header).length > 1) || (headers.includes("Kode Guru") && !headers.includes("Nama Guru"))) throw Error("Gunakan Kode Guru, Nama Guru, Kelas dan Mata Pelajaran dari template. Template lama dengan Username juga diterima.");
  const added = [], problems = [];
  sheet.eachRow((row, number) => {
    if (number === 1) return;
    const fields = ["Kode Guru", "Nama Guru", "Username", "Kelas", "Mata Pelajaran"], cells = fields.map(header => headers.includes(header) ? row.getCell(headers.indexOf(header) + 1) : null);
    if (cells.every(cell => !cell?.text.trim())) return;
    const [code, name, username, className, subjectName] = cells.map(cell => cell?.text.trim() || "");
    const { teacher, issue } = resolveTeacherIdentity({ code, name, username }, teachers), klass = classes.find(item => item.name.toLowerCase() === className.toLowerCase()), subject = subjects.find(item => item.name.toLowerCase() === subjectName.toLowerCase());
    if (cells.some(cell => cell?.value && typeof cell.value === "object" && ("formula" in cell.value || "sharedFormula" in cell.value))) problems.push(`Baris ${number}: gunakan nilai biasa, bukan rumus.`);
    else if (teacherCodeCellIssue(cells[0]?.value)) problems.push(`Baris ${number}: ${teacherCodeCellIssue(cells[0].value)}`);
    else if (headers.includes("Kode Guru") && (!code || !name)) problems.push(`Baris ${number}: Kode Guru dan Nama Guru wajib diisi.`);
    else if (issue) problems.push(`Baris ${number}: ${issue}`);
    else if (subject && !subject.active) problems.push(`Baris ${number}: mapel ${subject.name} nonaktif.`);
    else if (!klass || !subject) problems.push(`Baris ${number}: ${!klass ? "kelas" : "mapel"} tidak dikenal.`);
    else {
      const item = { ...period, teacherId: teacher.id, classId: klass.id, subjectId: subject.id };
      if ([...assignments, ...added].some(old => subjectAssignmentKey(old) === subjectAssignmentKey(item))) problems.push(`Baris ${number}: penugasan ${teacher.nama} sudah tersedia/berulang.`);
      added.push(item);
    }
  });
  if (problems.length) throw Error(problems.slice(0, 12).join("\n"));
  if (!added.length) throw Error("Tidak ada penugasan pada file.");
  return added;
}
