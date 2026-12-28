import { attendanceDisplay, compareAttendance } from "./studentAttendance";
import { assignmentClassParts } from "@/utils/assignments";
import { getJakartaDate } from "@/utils/identity";
import { validateStudent } from "./students";

export const GRADUATION_LOCKED_FIELDS = ["status", "classId", "kelas_keluar_id", "tahun_keluar"];

export function graduationClasses(master) {
  return master.classes.filter(row => assignmentClassParts(row.name).grade === "9");
}

export function graduationCandidates(students, classId) {
  return students.filter(row => row.classId === classId && ["Aktif", "Lulus"].includes(row.status))
    .sort((a, b) => a.nama.localeCompare(b.nama, "id-ID"));
}

export function graduationIdentityIssue(row, master, year, classId) {
  if (!row.nis) return "NIS wajib diisi sebelum menetapkan alumni.";
  const klass = graduationClasses(master).find(item => item.id === classId);
  if (!klass) return "Kelulusan hanya tersedia untuk kelas 9 yang ada di Master Kelas.";
  if (!master.years.some(item => item.name === year)) return "Pilih tahun kelulusan yang ada di Periode Akademik.";
  if (row.tahun_masuk && row.tahun_masuk > year) return "Tahun kelulusan tidak boleh sebelum tahun masuk.";
  return "";
}

export function graduationStamp(master, classId, year, actor, now = new Date()) {
  return { classId, className: master.classes.find(item => item.id === classId)?.name || "", year, at: now.toISOString(), by: actor };
}

// Satu hasil kelulusan berada pada identitas siswa yang sama, bukan salinan biodata.
export function planGraduation(students, master, draft, actor, now = new Date()) {
  if (!draft.ids.length) return { issue: "Pilih minimal satu siswa yang belum lulus." };
  if (draft.year !== master.activeYear?.name) return { issue: "Tahun aktif berubah. Tutup modal dan periksa kembali tahun kelulusan." };
  const updates = [];
  for (const id of new Set(draft.ids)) {
    const row = students.find(item => item.id === id);
    if (!row) return { issue: "Siswa tidak lagi tersedia. Buka ulang daftar kelulusan." };
    if (row.graduation || row.status !== "Aktif" || row.classId !== draft.classId) return { issue: `${row.nama || row.nis}: siswa sudah diproses atau bukan siswa aktif kelas asal.` };
    const identityIssue = graduationIdentityIssue(row, master, draft.year, draft.classId);
    if (identityIssue) return { issue: `${row.nama || row.nis}: ${identityIssue}` };
    const date = getJakartaDate(now);
    const next = { ...row, status: "Lulus", kelas_keluar_id: draft.classId, tahun_keluar: draft.year,
      tanggal_keluar: row.tanggal_keluar || date, tanggal_lulus: row.tanggal_lulus || date,
      alasan_keluar: row.alasan_keluar || "Lulus", graduation: graduationStamp(master, draft.classId, draft.year, actor, now) };
    const issue = validateStudent(next, students.filter(item => item.id !== id), master);
    if (issue) return { issue: `${row.nama || row.nis}: ${issue.message}` };
    updates.push(next);
  }
  return { updates };
}

export function filterAlumni(students, { query = "", year = "" }) {
  const search = query.trim().toLocaleLowerCase("id-ID");
  return students.filter(row => row.graduation && (!year || row.graduation.year === year)
    && `${row.nama} ${row.nis}`.toLocaleLowerCase("id-ID").includes(search))
    .sort(compareAttendance);
}

export function alumniDate(value) {
  return value ? new Date(value).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "short", year: "numeric" }) : "—";
}

export const ALUMNI_COLUMNS = [
  { label: "No", width: 6 }, { label: "No. Absen", width: 12 }, { label: "NIS", width: 16 }, { label: "NISN", width: 18 },
  { label: "Nama Siswa", width: 32 }, { label: "L/P", width: 6 },
  { label: "Kelas Terakhir", width: 16 }, { label: "Tahun Kelulusan", width: 20 }, { label: "Ditetapkan", width: 18 },
];
export function alumniReportValues(row, index) {
  return [index + 1, attendanceDisplay(row), row.nis || "—", row.nisn || "—", row.nama || row.nis || row.username || "Siswa",
    row.jenis_kelamin === "Laki-laki" ? "L" : row.jenis_kelamin === "Perempuan" ? "P" : "—",
    row.graduation.className, row.graduation.year, alumniDate(row.graduation.at)];
}
export function alumniFilterSummary(query, year) {
  return [year ? `Tahun Kelulusan ${year}` : "Semua Tahun Kelulusan", query.trim() && `Pencarian: ${query.trim()}`].filter(Boolean).join(" · ");
}
