export const UPLOAD_STATUSES = { processing: "Diproses", completed: "Tersimpan", failed: "Gagal", interrupted: "Terputus" };
export function createUploadLogExamples() {
  return Array.from({ length: 12 }, (_, i) => ({ id: `log-dummy-${i}`, nama: `Siswa Contoh ${i + 1}`, nisn: `990000${String(i + 1).padStart(4, "0")}`, kelas: i % 2 ? "IX B" : "IX A", year: "2025/2026", status: Object.keys(UPLOAD_STATUSES)[i % 4], message: ["Antrean pratinjau sedang menunggu proses.", "Contoh berkas telah tersimpan pada simulasi.", "PDF contoh tidak dapat dibaca.", "Koneksi contoh terputus; status perlu diperiksa."][i % 4], action: ["Tunggu", "—", "Unggah ulang", "Hubungi admin"][i % 4], uploader: "Admin (dummy)", date: `2026-${i < 6 ? "12" : "11"}-${String(i % 6 + 10).padStart(2, "0")}T08:00:00+07:00`, demo: true }));
}
export function filterUploadLogs(rows, filters) {
  const q = filters.query.trim().toLowerCase();
  const calendar = row => new Intl.DateTimeFormat("en-CA", {timeZone:"Asia/Jakarta",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(row.date));
  return rows.filter(row => (!q || [row.nama, row.nisn, row.kelas, row.message].some(value => String(value).toLowerCase().includes(q))) && (!filters.status || row.status === filters.status) && (!filters.year || calendar(row).slice(0,4) === filters.year) && (!filters.month || calendar(row).slice(5,7) === filters.month) && (!filters.day || calendar(row).slice(8,10) === filters.day)).sort((a,b) => filters.sort.startsWith("name") ? a.nama.localeCompare(b.nama,"id") * (filters.sort === "name_desc" ? -1 : 1) : a.date.localeCompare(b.date) * (filters.sort === "oldest" ? 1 : -1));
}
