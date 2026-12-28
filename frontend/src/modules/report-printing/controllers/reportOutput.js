import { ledgerReport } from "@/modules/ledger";
import { newWorkbook, styleWorkbookSheet } from "@/utils/workbook";
import { downloadWorkbook } from "@/utils/download";

export async function exportReports(entries, period) {
  const book = await newWorkbook(), sheet = book.addWorksheet("Leger Nilai");
  sheet.addRow(ledgerReport(entries[0].context, []).headers);
  entries.forEach(({ student, context }, index) => { const row = ledgerReport(context, [student]).rows[0]; row[0] = index + 1; sheet.addRow(row); });
  styleWorkbookSheet(sheet);
  sheet.columns.forEach((column, index) => { column.width = index === 2 ? 30 : 16; });
  sheet.getColumn(2).numFmt = "@";
  const meta = book.addWorksheet("Periode");
  [["Keterangan", "Isi"], ["Tahun Ajaran", period.year], ["Semester", period.semester], ["Jumlah Siswa", entries.length], ["Status", "Pratinjau frontend; bukan dokumen resmi"]].forEach(row => meta.addRow(row));
  styleWorkbookSheet(meta); meta.columns = [{ width: 24 }, { width: 55 }];
  downloadWorkbook(await book.xlsx.writeBuffer(), `LEGER_${period.year.replaceAll("/", "-")}_${period.semester}`);
}
