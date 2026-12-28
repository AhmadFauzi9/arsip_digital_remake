import { newWorkbook, styleWorkbookSheet } from "@/utils/workbook";
import { emptyStudent, STUDENT_FIELDS, STUDENT_PHOTOS, STUDENT_REQUIRED_CONDITIONS, normalizeStudentFieldRules } from "./students";

export async function writeStudentWorkbook(rows, master, template = false) {
  const book = await newWorkbook(), sheet = book.addWorksheet("Data Siswa");
  sheet.columns = STUDENT_FIELDS.map(item => ({ key: item.key, header: item.label, width: item.key === "nama" ? 30 : 24, style: { numFmt: "@" } }));
  rows.forEach(row => sheet.addRow({ ...row, classId: master.classes.find(item => item.id === row.classId)?.name || "", kelas_keluar_id: master.classes.find(item => item.id === row.kelas_keluar_id)?.name || "" }));
  styleWorkbookSheet(sheet);
  const reference = book.addWorksheet("Referensi");
  reference.columns = [{ header: "Kelas Saat Ini", width: 25 }, { header: "Tahun Ajaran Masuk", width: 25 }];
  for (let i = 0; i < Math.max(master.classes.length, master.years.length); i++) reference.addRow([master.classes[i]?.name || "", master.years[i]?.name || ""]);
  styleWorkbookSheet(reference);
  if (template) {
    const rules = normalizeStudentFieldRules(master.fieldRules), ruleSheet = book.addWorksheet("Aturan Isian");
    ruleSheet.columns = [{ header: "Isian", width: 40 }, { header: "Kewajiban", width: 18 }, { header: "Kondisi", width: 55 }];
    [...STUDENT_FIELDS, ...STUDENT_PHOTOS].forEach(item => ruleSheet.addRow([item.label, rules[item.key] ? "Wajib" : "Opsional", rules[item.key] ? STUDENT_REQUIRED_CONDITIONS[item.requiredWhen] || "Semua siswa" : ""]));
    styleWorkbookSheet(ruleSheet);
    const help = book.addWorksheet("Petunjuk");
    ["Isi Data Siswa, maksimal 100 baris. Semua kolom template harus dipertahankan.", "Kewajiban isian mengikuti Master Data Siswa saat impor. Lembar Aturan Isian mencatat pengaturan saat template diunduh; mengedit lembar itu tidak mengubah aturan aplikasi.", "Jenis Kelamin: Laki-laki atau Perempuan. Status: Aktif, Lulus, Pindah, Keluar, Meninggal.", "Tanggal: YYYY-MM-DD. NIS/NISN/NIK/KK wajib bertipe teks agar nol awal tidak hilang.", "NIS unik; NISN 10 digit dan NIK 16 digit bila diisi. Nomor KK boleh sama untuk saudara.", "Impor menambah siswa baru; tidak menimpa siswa lama. Seluruh batch diperiksa sebelum disimpan.", "Foto tidak disertakan pada Excel. Jika Foto Siswa diwajibkan, impor ditolak; lengkapi lewat form manual atau atur foto opsional untuk impor.", ...STUDENT_FIELDS.filter(item => item.options).map(item => `${item.label}: ${item.options.join(", ")}`)].forEach(text => help.addRow([text]));
    help.getColumn(1).width = 110;
  }
  return book.xlsx.writeBuffer();
}
export async function readStudentWorkbook(file, master) {
  if (!/\.xlsx$/i.test(file.name) || file.size > 2 * 1024 * 1024) throw new Error("Gunakan Excel .xlsx maksimal 2 MB.");
  const book = await newWorkbook();
  try { await book.xlsx.load(await file.arrayBuffer()); } catch { throw new Error("Excel tidak dapat dibaca. Gunakan template Data Siswa."); }
  const sheet = book.getWorksheet("Data Siswa");
  if (!sheet || sheet.rowCount > 101 || sheet.columnCount > STUDENT_FIELDS.length) throw new Error("Gunakan lembar Data Siswa dari template, maksimal 100 baris.");
  const headers = new Map();
  sheet.getRow(1).eachCell((cell, index) => {
    const label = cell.text.trim();
    if (headers.has(label)) throw new Error(`Header ${label} ganda.`);
    headers.set(label, index);
  });
  if (STUDENT_FIELDS.some(item => !headers.has(item.label))) throw new Error("Kolom belum lengkap. Unduh dan gunakan template Data Siswa.");
  const rows = [];
  sheet.eachRow((row, number) => {
    if (number === 1 || !row.values.some(value => value !== null && value !== undefined && value !== "")) return;
    const draft = emptyStudent();
    for (const item of STUDENT_FIELDS) {
      const cell = row.getCell(headers.get(item.label));
      if (cell.value && typeof cell.value === "object" && ("formula" in cell.value || "sharedFormula" in cell.value)) throw new Error(`Baris ${number}, ${item.label}: gunakan nilai biasa, bukan rumus.`);
      draft[item.key] = cell.value instanceof Date ? cell.value.toISOString().slice(0, 10) : cell.text.trim();
    }
    for (const key of ["classId", "kelas_keluar_id"]) if (draft[key]) {
      const found = master.classes.find(item => item.name.toLowerCase() === draft[key].toLowerCase());
      if (!found) throw new Error(`Baris ${number}: kelas ${draft[key]} tidak ditemukan.`);
      draft[key] = found.id;
    }
    rows.push(draft);
  });
  if (!rows.length) throw new Error("Excel belum berisi siswa.");
  return rows;
}
