import { appendPrintHeader, appendPrintText, createPrintDocument, printDocument } from "@/utils/printDocument";
import { ALUMNI_COLUMNS, alumniReportValues } from "../models/studentAlumni";

export function printAlumni(rows, summary) {
  const copy = createPrintDocument("Daftar Alumni", { portrait: true });
  appendPrintHeader(copy.body, "DAFTAR ALUMNI", summary);
  const table = copy.createElement("table"); table.className = "print-table"; copy.body.appendChild(table);
  const head = table.createTHead().insertRow();
  ALUMNI_COLUMNS.forEach(column => { appendPrintText(head, "th", column.label).scope = "col"; });
  const body = table.createTBody();
  rows.forEach((row, index) => {
    const tr = body.insertRow();
    alumniReportValues(row, index).forEach((value, i) => appendPrintText(tr, "td", value, ALUMNI_COLUMNS[i].label === "Nama Siswa" ? "print-name" : undefined));
  });
  return printDocument(copy);
}
