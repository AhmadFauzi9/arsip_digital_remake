import { newWorkbook, styleWorkbookSheet } from "@/utils/workbook";
import { GRADE_COLUMNS, GRADE_HEADERS, gradeAverage, gradeStudentSex, planGradeImport, PREVIEW_KKM, scoreValue, validateGrades } from "./grades";

export const gradeWorkbookContext = row => [row.year, row.semester, String(row.teacherId), row.classId, row.subjectId];

export async function writeGradeWorkbook(assignment, students, values = {}) {
  const issue = validateGrades(values, students); if (issue) throw Error(issue);
  const book = await newWorkbook(), sheet = book.addWorksheet("DKN"), metadata = book.addWorksheet("Periode");
  metadata.addRow(["Tahun", "Semester", "Guru ID", "Kelas ID", "Mapel ID"]); metadata.addRow(gradeWorkbookContext(assignment));
  sheet.addRow(GRADE_HEADERS);
  students.forEach((student, index) => {
    const scores = values[student.id] || {}, average = gradeAverage(scores);
    const line = index + 2;
    sheet.addRow([index + 1, String(student.nis), student.nama, gradeStudentSex(student), ...GRADE_COLUMNS.map(col => scoreValue(scores[col.key]) ?? ""),
      { formula: `IF(J${line}="","",ROUND(AVERAGE(E${line}:J${line}),0))`, result: average ?? "" },
      { formula: `IF(K${line}="","",IF(K${line}>=${PREVIEW_KKM},"Tuntas","Belum tuntas"))`, result: average === null ? "" : average >= PREVIEW_KKM ? "Tuntas" : "Belum tuntas" }]);
    GRADE_COLUMNS.forEach((column, i) => { sheet.getRow(line).getCell(i + 5).dataValidation = { type: "decimal", operator: "between", allowBlank: true, formulae: [0, 100], showErrorMessage: true, error: "Nilai harus 0–100." }; });
  });
  styleWorkbookSheet(sheet); sheet.getColumn(2).numFmt = "@";
  sheet.columns.forEach((col, index) => { col.width = index === 2 ? 30 : index === 1 || index === 11 ? 18 : 12; });
  return book.xlsx.writeBuffer();
}

export async function readGradeWorkbook(file, assignment, students) {
  if (!file || !file.name.toLowerCase().endsWith(".xlsx")) throw Error("Pilih file Excel .xlsx dari template DKN.");
  const book = await newWorkbook(); await book.xlsx.load(await file.arrayBuffer());
  const sheet = book.getWorksheet("DKN"), metadata = book.getWorksheet("Periode");
  if (!sheet || !metadata) throw Error("Gunakan template DKN dari halaman ini, termasuk lembar Periode.");
  const context = gradeWorkbookContext(assignment);
  if (context.some((value, index) => String(metadata.getRow(2).getCell(index + 1).value ?? "") !== value)) throw Error("Tahun, semester, guru, kelas atau mapel pada Excel tidak sesuai pilihan saat ini.");
  if (GRADE_HEADERS.some((label, index) => sheet.getRow(1).getCell(index + 1).value !== label)) throw Error("Susunan kolom DKN berubah. Unduh ulang template.");
  if (sheet.rowCount > students.length + 1) throw Error("Jumlah baris melebihi siswa kelas ini. Periksa baris tambahan.");
  const rows = [];
  sheet.eachRow((row, line) => {
    if (line === 1) return;
    const values = Object.fromEntries(GRADE_COLUMNS.map((col, index) => [col.key, row.getCell(index + 5).value ?? ""]));
    if (Object.values(values).some(value => value !== "" && !["string", "number"].includes(typeof value))) throw Error(`Baris ${line}: isikan angka sumber UH/STS, bukan formula.`);
    rows.push({ line, nis: String(row.getCell(2).value ?? ""), nama: String(row.getCell(3).value ?? ""), values });
  });
  return planGradeImport(rows, students);
}
