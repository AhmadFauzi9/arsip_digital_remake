import { newWorkbook } from "@/utils/workbook";
import { ALUMNI_COLUMNS, alumniReportValues } from "./studentAlumni";

export async function writeAlumniWorkbook(rows, summary) {
  const book = await newWorkbook();
  const sheet = book.addWorksheet("Alumni");
  sheet.columns = ALUMNI_COLUMNS.map(column => ({ width: column.width }));
  const lastColumn = sheet.getColumn(ALUMNI_COLUMNS.length).letter;
  sheet.mergeCells(`A1:${lastColumn}1`); sheet.getCell("A1").value = "DAFTAR ALUMNI";
  sheet.getCell("A1").font = { bold: true, size: 16 }; sheet.getRow(1).height = 28;
  sheet.mergeCells(`A2:${lastColumn}2`); sheet.getCell("A2").value = summary;
  sheet.getCell("A2").alignment = { wrapText: true }; sheet.getRow(2).height = 32;
  sheet.getRow(3).values = ALUMNI_COLUMNS.map(column => column.label);
  rows.forEach((row, index) => sheet.addRow(alumniReportValues(row, index)));
  for (let i = 3; i <= sheet.rowCount; i++) {
    sheet.getRow(i).eachCell({ includeEmpty: true }, cell => {
      cell.font = { name: "Calibri", size: 11, bold: i === 3 };
      cell.alignment = { vertical: "middle", wrapText: true };
      cell.border = { top: { style: "thin" }, bottom: { style: "thin" }, left: { style: "thin" }, right: { style: "thin" } };
    });
  }
  ALUMNI_COLUMNS.forEach((column, index) => { if (["NIS", "NISN"].includes(column.label)) sheet.getColumn(index + 1).numFmt = "@"; });
  sheet.views = [{ state: "frozen", ySplit: 3 }]; sheet.autoFilter = `A3:${lastColumn}3`;
  return book.xlsx.writeBuffer();
}
