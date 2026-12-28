// Seluruh identitas/nomor fiktif dan tidak membuat akun siswa.
export function createDiplomaExamples() {
  const names = ["Aditya Pratama", "Nabila Putri", "Rafi Ramadhan", "Alya Safitri", "Fajar Maulana", "Nadia Lestari", "Ahmad Zaid", "Salsabila Putri", "Farhan Hakim", "Naila Zahra", "Ilham Maulana", "Aisyah Rahma", "Yusuf Adnan", "Hanifah Safira", "Rizal Fathoni", "Maryam Azizah", "Fikri Ramadhan", "Khadijah Salma"];
  return names.map((nama, i) => ({ id: `diploma-dummy-${i + 1}`, demo: true, nama, nisn: `990000${String(i + 1).padStart(4, "0")}`, tempat: i % 2 ? "Jombang" : "Mojokerto", lahir: `2010-03-${String(i + 1).padStart(2, "0")}`, classId: `class-${5 + i % 2}`, year: i % 2 ? "2024/2025" : "2025/2026", nomor: `DUMMY-IJAZAH-${String(i + 1).padStart(3, "0")}`, keputusan: "SK-DUMMY/001/2026", keterangan: ["Lengkap", "Tanggungan SPP", "Belum diambil"][i % 3], file: null, trashed: i >= 12, deletedAt: i >= 12 ? "2026-12-26T08:00:00+07:00" : null }));
}

export async function createDiplomaExampleFiles(rows) {
  const { PDFDocument, StandardFonts } = await import("pdf-lib");
  return Promise.all(rows.map(async row => {
    const pdf = await PDFDocument.create(), font = await pdf.embedFont(StandardFonts.Helvetica), page = pdf.addPage();
    page.drawText("DUMMY - BUKAN IJAZAH RESMI", { x: 40, y: 780, size: 20, font });
    page.drawText(`${row.nama} / ${row.nisn}`, { x: 40, y: 740, size: 12, font });
    page.drawText(`${row.nomor} / ${row.year}`, { x: 40, y: 710, size: 12, font });
    return { id: row.id, file: new File([await pdf.save()], `${row.nomor}.pdf`, { type: "application/pdf" }) };
  }));
}
