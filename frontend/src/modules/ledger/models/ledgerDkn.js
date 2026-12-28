import { newWorkbook } from "@/utils/workbook";
import { gradeAverage, scoreValue, GRADE_COLUMNS } from "../../grade-submissions/models/grades";
import { assignmentClassKey } from "@/utils/assignments";

export async function readLedgerDkn(file, context, subjectId) {
  if (!file?.name.toLowerCase().endsWith(".xlsx")) throw Error("Pilih file Excel .xlsx.");
  const book = await newWorkbook(); await book.xlsx.load(await file.arrayBuffer());
  const sheet = book.getWorksheet("DKN") || book.worksheets[0], metadata = book.getWorksheet("Periode");
  if (!sheet) throw Error("Excel tidak memiliki lembar nilai.");
  if (metadata && [context.period.year, context.period.semester, null, context.period.classId, subjectId].some((value, i) => value !== null && String(metadata.getCell(2, i + 1).value ?? "") !== value)) throw Error("Tahun, semester, kelas atau mapel Excel tidak sesuai tujuan.");
  const raw = []; sheet.eachRow({ includeEmpty: true }, row => raw.push(row.values.slice(1)));
  if (raw.slice(0, 8).some(row => row.some(value => String(value).toUpperCase() === "DATA CONTOH - JANGAN DIIMPOR"))) throw Error("File contoh RADISTER tidak dapat diimpor. Gunakan data siswa sebenarnya.");
  const classLine = raw.slice(0, 8).flatMap(row => row.map(String)).join(" ").match(/KELAS\s*:?\s*((?:VIII|VII|IX|[789])[.\s-]*[A-Z]+)/i);
  if (classLine && assignmentClassKey(classLine[1]) !== assignmentClassKey(context.klass.name)) throw Error("Kelas pada Excel berbeda dari kelas tujuan.");
  let headers, line = -1;
  for (let i = 0; i < Math.min(raw.length, 15); i++) { const labels = raw[i].map(value => String(value ?? "").trim().toUpperCase()); if (labels.some(value => ["NAMA", "NAMA SISWA", "NAMA LENGKAP"].includes(value))) { headers = labels; line = i; break; } }
  if (!headers) throw Error("Header Nama Siswa tidak ditemukan.");
  const column = labels => headers.findIndex(value => labels.includes(value)), nameIndex = column(["NAMA", "NAMA SISWA", "NAMA LENGKAP"]), nisIndex = column(["NIS", "INDUK", "NO INDUK"]);
  const sourceColumns = GRADE_COLUMNS.map(col => headers.indexOf(col.label.toUpperCase())), source = sourceColumns.every(i => i >= 0);
  const finalIndex = column(["N. R", "N.R", "RAPORT", "N.PTS", "NILAI", "NILAI STS", "RATA-RATA"]);
  if (finalIndex < 0 && !source) throw Error("Kolom nilai DKN tidak ditemukan.");
  const seen = new Set(), changes = {};
  for (let i = line + 1; i < raw.length; i++) {
    const row = raw[i], nis = String(row[nisIndex] ?? "").trim(), name = String(row[nameIndex] ?? "").trim();
    if ((!nis && !name) || (!nis && /^(JUMLAH|RATA[- ]?RATA)(\s|$)/i.test(name))) continue;
    const matches = context.rows.filter(student => nis ? String(student.nis) === nis : student.nama.trim().toLocaleLowerCase("id-ID") === name.toLocaleLowerCase("id-ID"));
    if (matches.length !== 1) throw Error(`Baris ${i + 1}: identitas tidak cocok dengan satu siswa kelas tujuan.`);
    const student = matches[0];
    if (student.nama.trim().toLocaleLowerCase("id-ID") !== name.toLocaleLowerCase("id-ID")) throw Error(`Baris ${i + 1}: nama tidak sesuai NIS ${nis}.`);
    if (seen.has(student.id)) throw Error(`Baris ${i + 1}: siswa tercatat lebih dari sekali.`);
    const sources = source ? Object.fromEntries(GRADE_COLUMNS.map((col, index) => [col.key, row[sourceColumns[index]] ?? ""])) : null;
    if (sources && Object.values(sources).some(value => Number.isNaN(scoreValue(value)))) throw Error(`Baris ${i + 1}: UH/STS harus angka 0–100.`);
    const value = source ? gradeAverage(sources) : scoreValue(row[finalIndex]);
    if (value === null || Number.isNaN(value)) throw Error(`Baris ${i + 1}: nilai kosong atau tidak valid (0–100).`);
    seen.add(student.id); changes[student.id] = { [subjectId]: Math.round(value) };
  }
  if (!seen.size) throw Error("Excel tidak memiliki baris siswa untuk diterapkan.");
  return changes;
}
