export async function newWorkbook() {
  const library = await import("exceljs");
  return new (library.default || library).Workbook();
}

export function styleWorkbookSheet(sheet) {
  sheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
  sheet.getRow(1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FF075443" } };
  sheet.views = [{ state: "frozen", ySplit: 1 }];
}
