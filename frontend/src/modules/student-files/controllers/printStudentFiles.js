import { FILE_TYPES, fileIsBlurred } from "../models/studentFiles";

export function printStudentFiles(rows, context, start = 0) {
  const root = document.createElement("section"); root.className = "student-files-print";
  function text(tag, value, parent = root) { const node = document.createElement(tag); node.textContent = value; parent.appendChild(node); return node; }
  const date = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  text("h1", `CHECKLIST BERKAS SISWA KELAS ${context.className}`);
  text("p", "MTS AL AMIRIYYAH BLOKAGUNG"); text("p", `Tahun Pelajaran ${context.year}`);
  text("p", `Kelas: ${context.className} · Wali Kelas: ${context.wali} · Tanggal: ${date}`);
  const table = document.createElement("table"), head = table.createTHead(), top = head.insertRow(), bottom = head.insertRow();
  for (const label of ["No", "Induk", "NISN", "Nama Siswa", "Ijazah", "KK", "Keterangan"]) {
    const cell = text("th", label, top); if (label === "Ijazah") cell.colSpan = 2; else cell.rowSpan = 2;
  }
  text("th", "Depan", bottom); text("th", "Belakang", bottom);
  const body = table.createTBody();
  rows.forEach((row, index) => { const tr = body.insertRow();
    [start + index + 1, row.nis || "-", row.nisn || "-", row.nama || "-", ...FILE_TYPES.map(type => row.files[type.key] ? fileIsBlurred(row.keterangan, type.key) ? "✓ (Blur)" : "✓" : "-"), row.keterangan].forEach(value => text("td", String(value), tr));
  });
  root.appendChild(table);
  const signature = document.createElement("div"); signature.className = "student-files-signatures";
  text("p", "Mengetahui,\nKepala Madrasah\n\n\n\nAHMADI, M.Pd.I\nNIY. 51005980040021", signature);
  text("p", `Blokagung, ${date}\nWali Kelas\n\n\n\n${context.wali}\nNIP/NIY. ${context.nip}`, signature);
  root.appendChild(signature); document.body.appendChild(root);
  try { window.print(); } finally { root.remove(); }
}
