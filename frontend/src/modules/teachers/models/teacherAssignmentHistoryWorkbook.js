import { newWorkbook, styleWorkbookSheet } from "@/utils/workbook";
import { assignmentHistoryDate, assignmentPeriodStatus, assignmentKindLabel } from "./teacherAssignmentHistory";

export async function writeAssignmentHistoryWorkbook(rows) {
  const workbook = await newWorkbook();
  const sheet = workbook.addWorksheet("Riwayat Penugasan");
  sheet.columns = [
    ["year", "Tahun Ajaran", 18], ["kode_guru", "Kode Guru", 18], ["nama", "Guru", 28], ["nip", "NIP / NIY", 24],
    ["kind", "Jenis", 16], ["label", "Penugasan", 40], ["status", "Status", 18],
    ["start", "Mulai Dicatat (WIB)", 25], ["end", "Diakhiri (WIB)", 25], ["reason", "Keterangan", 45], ["by", "Oleh", 24],
  ].map(([key, header, width]) => ({ key, header, width, style: { numFmt: "@", alignment: { vertical: "top", wrapText: true } } }));
  rows.forEach(row => row.records.forEach(record => sheet.addRow({ year: row.year, kode_guru: row.teacher.kode_guru || "", nama: row.teacher.nama, nip: row.teacher.nip_niy,
    kind: assignmentKindLabel(record.kind), label: record.label, status: assignmentPeriodStatus(record),
    start: assignmentHistoryDate(record.startedAt), end: assignmentHistoryDate(record.endedAt), reason: record.endReason || "—", by: record.endedBy || record.startedBy || "—" })));
  styleWorkbookSheet(sheet);
  return workbook.xlsx.writeBuffer();
}
