import { appendPrintHeader, appendPrintText as text, createPrintDocument, printDocument } from "@/utils/printDocument";
import { FILE_TYPES, describeStatus, fileIsBlurred } from "../models/studentFiles";

export function printStudentFiles(rows, context, start = 0) {
  const copy = createPrintDocument("Checklist Berkas Siswa"), root = copy.body;
  const date = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  appendPrintHeader(root, `CHECKLIST BERKAS SISWA KELAS ${context.className}`, `Tahun Pelajaran ${context.year}`);
  const info = copy.createElement("table"); info.className = "print-info"; root.appendChild(info);
  const classRow = info.insertRow();
  text(classRow, "td", "Kelas", "info-label"); text(classRow, "td", ":", "info-colon");
  text(text(classRow, "td", ""), "b", context.className);
  text(classRow, "td", `Tanggal : ${date}`, "info-date");
  const teacherRow = info.insertRow();
  text(teacherRow, "td", "Wali Kelas"); text(teacherRow, "td", ":");
  text(text(teacherRow, "td", ""), "b", context.wali); text(teacherRow, "td", "");

  const table = copy.createElement("table"); table.className = "print-table"; root.appendChild(table);
  const head = table.createTHead(), top = head.insertRow(), bottom = head.insertRow();
  const columns = [["No", 5], ["Induk", 8], ["NISN", 11], ["Nama Siswa", 35], ["Ijazah", 8], ["KK", 8], ["Keterangan", 25]];
  for (const [label, width] of columns) {
    const cell = text(top, "th", label); cell.style.width = `${width}%`;
    if (label === "Ijazah") { cell.colSpan = 2; cell.scope = "colgroup"; }
    else { cell.rowSpan = 2; cell.scope = "col"; }
  }
  for (const label of ["Depan", "Belakang"]) text(bottom, "th", label).scope = "col";
  const body = table.createTBody();
  rows.forEach((row, index) => {
    const tr = body.insertRow();
    [start + index + 1, row.nis || "-", row.nisn || "-", row.nama || "-"].forEach((value, i) => text(tr, "td", value, i === 3 ? "print-name" : "print-nowrap"));
    FILE_TYPES.forEach(type => {
      const cell = text(tr, "td", "");
      if (row.files[type.key]) {
        const blurred = fileIsBlurred(row.keterangan, type.key);
        const mark = text(cell, "span", "✓", blurred ? "file-blurred" : "file-present");
        mark.setAttribute("aria-label", blurred ? "Blur" : "Ada");
      } else cell.textContent = "-";
    });
    text(text(tr, "td", ""), "span", row.keterangan || "-", `keterangan-badge status-${describeStatus(row.keterangan)}`);
  });
  const signature = text(root, "div", "", "signature-section");
  const boxes = text(signature, "div", "", "signature-flex");
  for (const [intro, role, name, identity] of [
    ["Mengetahui,", "Kepala Madrasah", "AHMADI, M.Pd.I", "NIY. 51005980040021"],
    [`Blokagung, ${date}`, "Wali Kelas", context.wali, `NIP/NIY. ${context.nip}`],
  ]) {
    const box = text(boxes, "div", "", "signature-box");
    text(box, "p", intro); text(box, "p", role); text(box, "div", "", "signature-space");
    text(box, "p", name, "signature-name"); text(box, "p", identity);
  }
  return printDocument(copy);
}
