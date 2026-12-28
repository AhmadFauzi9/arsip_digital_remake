import { newWorkbook, styleWorkbookSheet } from "@/utils/workbook";
import { downloadWorkbook } from "@/utils/download";
import { printDocument } from "@/utils/printDocument";
import { ledgerReport, LEDGER_SUPPORT } from "../models/ledger";
import { prepareRaportPrint } from "./reportPrint";

export async function exportLedger(context, rows) {
  const data = ledgerReport(context, rows), book = await newWorkbook(), sheet = book.addWorksheet("Leger Nilai");
  sheet.addRow(data.headers); data.rows.forEach(row => sheet.addRow(row)); styleWorkbookSheet(sheet);
  sheet.columns.forEach((column, index) => { column.width = index === 2 ? 30 : index > 3 && index < data.headers.length - 2 ? 18 : 14; });
  sheet.getColumn(2).numFmt = "@";
  const support = book.addWorksheet("Ekskul Akhlak Absensi");
  support.addRow(["NIS", "Nama Siswa", ...LEDGER_SUPPORT.map(field => field.label)]);
  rows.forEach(row => support.addRow([String(row.nis), row.nama, ...LEDGER_SUPPORT.map(field => row.support[field.key] ?? "")]));
  styleWorkbookSheet(support); support.getColumn(1).numFmt = "@"; support.columns.forEach(column => { column.width = 23; });
  const meta = book.addWorksheet("Periode");
  [["Keterangan", "Isi"], ["Kelas", context.klass.name], ["Tahun Ajaran", context.period.year], ["Semester", context.period.semester], ["Status", context.stale ? "Terkunci · perlu diperiksa" : context.state.locked ? "Terkunci" : "Nilai dapat diedit"], ["Penyimpanan", "Pratinjau frontend; bukan dokumen resmi"]].forEach(row => meta.addRow(row));
  styleWorkbookSheet(meta); meta.columns = [{ width: 22 }, { width: 58 }];
  downloadWorkbook(await book.xlsx.writeBuffer(), `LEGER_${context.klass.name}_${context.period.year.replaceAll("/", "-")}_${context.period.semester}`);
}

export async function printStudentReports(source, selectedIndex = null) {
  const frames = [...(source?.querySelectorAll("iframe.ledger-report-frame") || [])].filter((frame, index) => selectedIndex === null || index === selectedIndex);
  if (!frames.length || frames.some(frame => !frame.contentDocument?.querySelector(".print-container"))) throw Error("Pratinjau belum siap dicetak. Tunggu laporan dimuat.");
  const copy = document.implementation.createHTMLDocument("Raport STS Pratinjau");
  copy.documentElement.lang = "id";
  const style = copy.createElement("link"); style.rel = "stylesheet"; style.href = new URL("/reports/radister.css", location.origin).href; copy.head.appendChild(style);
  for (const [index, frame] of frames.entries()) {
    await prepareRaportPrint(frame.contentDocument.body);
    const page = copy.createElement("section");
    if (index < frames.length - 1) page.className = "print-page-break";
    page.appendChild(copy.importNode(frame.contentDocument.querySelector(".print-container"), true));
    copy.body.appendChild(page);
  }
  return printDocument(copy);
}

