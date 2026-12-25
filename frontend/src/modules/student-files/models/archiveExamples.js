// Identitas fiktif, tidak membuat akun atau file arsip sebenarnya.
export function createArchiveExamples() {
  const names = ["Ahmad Zaid", "Salsabila Putri", "Farhan Hakim", "Naila Zahra", "Ilham Maulana", "Aisyah Rahma", "Yusuf Adnan", "Hanifah Safira", "Rizal Fathoni", "Maryam Azizah", "Fikri Ramadhan", "Khadijah Salma"];
  const descriptions = ["BELUM LENGKAP", "KURANG KK", "KURANG IJAZAH (DEPAN)", "KURANG IJAZAH (BELAKANG)"];
  return Object.fromEntries(names.map((nama, index) => {
    const id = `arsip-dummy-${index + 1}`, year = index < 6 ? "2025/2026" : "2024/2025", classId = `class-${index % 2 + 5}`;
    return [id, { state: "archived", demo: true, year, classId, className: index % 2 ? "IX B" : "IX A", snapshot: { id, nama, nis: `DUMMY-${String(index + 1).padStart(3, "0")}`, nisn: `990000${String(index + 1).padStart(4, "0")}`, classId }, files: {}, keterangan: descriptions[index % descriptions.length] }];
  }));
}

export async function createArchiveExampleFiles(entries) {
  const { PDFDocument, StandardFonts } = await import("pdf-lib");
  const result = {};
  for (const [id, entry] of Object.entries(entries).filter(([, row]) => row.demo)) {
    const keys = entry.keterangan === "KURANG KK" ? ["depan", "belakang"] : entry.keterangan === "KURANG IJAZAH (DEPAN)" ? ["belakang", "kk"] : entry.keterangan === "KURANG IJAZAH (BELAKANG)" ? ["depan", "kk"] : [];
    const files = {};
    for (const key of keys) {
      const pdf = await PDFDocument.create(), font = await pdf.embedFont(StandardFonts.Helvetica);
      const page = pdf.addPage();
      page.drawText("DOKUMEN DUMMY - BUKAN DOKUMEN RESMI", { x: 40, y: 780, size: 15, font });
      page.drawText(`${entry.snapshot.nama} - ${entry.snapshot.nis}`, { x: 40, y: 745, size: 12, font });
      page.drawText(`${key === "depan" ? "Ijazah Depan" : key === "belakang" ? "Transkrip" : "Kartu Keluarga"} / ${entry.year}`, { x: 40, y: 720, size: 12, font });
      files[key] = new File([await pdf.save()], `DUMMY_${id}_${key}.pdf`, { type: "application/pdf" });
    }
    result[id] = files;
  }
  return result;
}

export function createTrashExamples() {
  return Object.fromEntries(Object.values(createArchiveExamples()).slice(0, 6).map((entry, index) => { const id = `trash-dummy-${index + 1}`; const snapshot = { ...entry.snapshot, id, nis: `TRASH-${String(index + 1).padStart(3, "0")}`, nisn: `980000${String(index + 1).padStart(4, "0")}` }; return [id, { ...entry, state: "trash", snapshot, record: snapshot }]; }));
}
