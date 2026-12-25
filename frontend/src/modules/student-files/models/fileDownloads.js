export const safeFileName = name => String(name || "siswa").replace(/[^\p{L}\p{N}_. -]/gu, "_").slice(0, 100);
export async function verifyFile(file) {
  const data = new Uint8Array(await file.arrayBuffer());
  if (/\.pdf$/i.test(file.name)) {
    const { PDFDocument } = await import("pdf-lib");
    try { const doc = await PDFDocument.load(data); if (!doc.getPageCount()) throw new Error(); }
    catch { throw new Error(`${file.name}: PDF tidak dapat dibaca atau dilindungi sandi.`); }
  } else if (/\.png$/i.test(file.name)) {
    if (![137, 80, 78, 71, 13, 10, 26, 10].every((value, index) => data[index] === value)) throw new Error(`${file.name}: isi file bukan PNG.`);
  } else if (!(data[0] === 255 && data[1] === 216 && data[2] === 255)) throw new Error(`${file.name}: isi file bukan JPEG.`);
}
export async function mergeIjazah(files) {
  const sources = [...new Set([files.depan, files.belakang].filter(Boolean))];
  if (!sources.length) return null;
  const { PDFDocument } = await import("pdf-lib"), output = await PDFDocument.create();
  for (const file of sources) {
    const bytes = await file.arrayBuffer();
    if (/\.pdf$/i.test(file.name)) {
      const input = await PDFDocument.load(bytes);
      for (const page of await output.copyPages(input, input.getPageIndices())) output.addPage(page);
    } else {
      const image = /\.png$/i.test(file.name) ? await output.embedPng(bytes) : await output.embedJpg(bytes);
      const page = output.addPage([595.28, 841.89]), ratio = Math.min(563.28 / image.width, 809.89 / image.height);
      const width = image.width * ratio, height = image.height * ratio;
      page.drawImage(image, { x: (595.28 - width) / 2, y: (841.89 - height) / 2, width, height });
    }
  }
  return new Blob([await output.save()], { type: "application/pdf" });
}
export async function studentDownloads(row) {
  const name = safeFileName(row.nama || row.nis), files = [];
  const ijazah = await mergeIjazah(row.files);
  if (ijazah) files.push({ name: `BERKAS_IJAZAH_${name}.pdf`, blob: ijazah });
  if (row.files.kk) files.push({ name: `BERKAS_KK_${name}.${row.files.kk.name.split(".").pop().toLowerCase()}`, blob: row.files.kk });
  return files;
}
export async function classZip(rows) {
  const { default: JSZip } = await import("jszip"), zip = new JSZip();
  let count = 0;
  for (const row of rows) {
    for (const item of await studentDownloads(row)) { zip.file(`${safeFileName(row.nis || row.id)}_${safeFileName(row.nama)}/${item.name}`, await item.blob.arrayBuffer()); count++; }
  }
  if (!count) throw new Error("Tidak ada file yang tersedia pada kelas dan tahun ini.");
  return zip.generateAsync({ type: "blob", compression: "DEFLATE" });
}
