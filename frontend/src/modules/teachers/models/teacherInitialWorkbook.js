import { INITIAL_ASSIGNMENT_HEADERS } from "./teacherIntake";

export const MAX_INITIAL_ASSIGNMENT_ROWS = 500;
export const teacherReferenceKey = value => String(value || "").trim().toLocaleLowerCase("id-ID");

export function attachInitialAssignmentSheet(workbook, records) {
  const counts = new Map();
  records.forEach(row => { if (row.reference) counts.set(teacherReferenceKey(row.reference), (counts.get(teacherReferenceKey(row.reference)) || 0) + 1); });
  records.forEach(row => { if (row.reference && counts.get(teacherReferenceKey(row.reference)) > 1) row.issues.push("Kode Guru berulang pada lembar Data Guru."); });
  const sheet = workbook.getWorksheet("Penugasan Awal");
  if (!sheet || !sheet.rowCount) return;
  if (sheet.rowCount > MAX_INITIAL_ASSIGNMENT_ROWS + 1 || sheet.columnCount > 16) throw new Error("Penugasan Awal maksimal 500 baris dan 16 kolom.");
  const headers = new Map();
  sheet.getRow(1).eachCell((cell, index) => {
    const header = teacherReferenceKey(cell.text);
    if (headers.has(header)) throw new Error("Judul kolom berulang pada Penugasan Awal.");
    headers.set(header, index);
  });
  if (INITIAL_ASSIGNMENT_HEADERS.some(name => !headers.has(teacherReferenceKey(name)))) throw new Error("Kolom Penugasan Awal harus Kode Guru, Tahun Ajaran, Jenis Penugasan dan Tujuan.");
  const byReference = new Map(records.filter(row => row.reference).map(row => [teacherReferenceKey(row.reference), row]));
  sheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const values = INITIAL_ASSIGNMENT_HEADERS.map(name => {
      const cell = row.getCell(headers.get(teacherReferenceKey(name)));
      if (cell.value && typeof cell.value === "object" && ("formula" in cell.value || "sharedFormula" in cell.value)) throw new Error(`Penugasan Awal baris ${rowNumber}: gunakan nilai biasa, bukan rumus.`);
      return cell.text.trim();
    });
    if (!values.some(Boolean)) return;
    const [reference, year, kind, target] = values, record = byReference.get(teacherReferenceKey(reference));
    if (!record || counts.get(teacherReferenceKey(reference)) !== 1) throw new Error(`Penugasan Awal baris ${rowNumber}: Kode Guru ${reference || "(kosong)"} harus merujuk tepat satu guru baru pada lembar Data Guru.`);
    record.initialAssignments.push({ year, kind, target, rowNumber });
  });
}
