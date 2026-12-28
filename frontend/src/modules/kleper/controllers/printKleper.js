import { appendPrintHeader, appendPrintText as text, createPrintDocument, printDocument } from "@/utils/printDocument";
import { KLEPER_COLUMNS, groupKleper } from "../models/kleper";

export function printKleper(rows, filterSummary) {
  const copy = createPrintDocument("Buku Kleper", { portrait: true });
  for (const group of groupKleper(rows)) {
    const section = text(copy.body, "section", "", "print-group");
    appendPrintHeader(section, `BUKU KLEPER (${group.letter})`, filterSummary);
    const table = copy.createElement("table"); table.className = "print-table"; section.appendChild(table);
    const head = table.createTHead().insertRow();
    KLEPER_COLUMNS.forEach(column => { text(head, "th", column.label).scope = "col"; });
    const body = table.createTBody();
    group.rows.forEach(row => {
      const tr = body.insertRow();
      KLEPER_COLUMNS.forEach((column, i) => text(tr, "td", row[column.key] || "—", i === 2 ? "print-name" : i < 7 ? "print-nowrap" : undefined));
    });
  }
  return printDocument(copy);
}
