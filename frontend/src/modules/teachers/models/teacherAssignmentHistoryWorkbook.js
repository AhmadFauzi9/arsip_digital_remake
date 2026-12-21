import { newWorkbook, styleWorkbookSheet } from "@/utils/workbook";

export async function writeAssignmentHistoryWorkbook(rows) {
  const workbook = await newWorkbook();
  const sheet = workbook.addWorksheet("Riwayat Penugasan");
  sheet.columns = [
    ["year", "Tahun Ajaran", 18], ["nama", "Guru", 28], ["nip", "NIP / NIY", 24],
    ["wali", "Wali Kelas", 20], ["roles", "Jabatan / Koordinator", 65],
  ].map(([key, header, width]) => ({ key, header, width, style: { numFmt: "@", alignment: { vertical: "top", wrapText: true } } }));
  rows.forEach(row => sheet.addRow({ year: row.year, nama: row.teacher.nama, nip: row.teacher.nip_niy, wali: row.wali.join(", "), roles: row.roles.join("\n") }));
  styleWorkbookSheet(sheet);
  return workbook.xlsx.writeBuffer();
}
