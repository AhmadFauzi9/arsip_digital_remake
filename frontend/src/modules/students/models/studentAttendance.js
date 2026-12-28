// Nomor absen milik record siswa, bukan nomor baris hasil filter/pagination.
export const STUDENT_ATTENDANCE_FIELD = { key: "no_absen", label: "No. Absen", type: "number", min: 1, max: 9999, maxLength: 4 };
export function attendanceNumber(student) {
  const value = String(student.no_absen ?? "").trim();
  return /^\d+$/.test(value) && Number(value) >= 1 && Number(value) <= STUDENT_ATTENDANCE_FIELD.max ? Number(value) : null;
}
export const attendanceDisplay = student => attendanceNumber(student) ?? "—";

export function compareAttendance(a, b, descending = false) {
  const left = attendanceNumber(a), right = attendanceNumber(b);
  if (left === null || right === null) {
    if (left !== right) return left === null ? 1 : -1;
  } else if (left !== right) return (left - right) * (descending ? -1 : 1);
  return String(a.nama || "").localeCompare(String(b.nama || ""), "id-ID")
    || String(a.nis || "").localeCompare(String(b.nis || ""), "id-ID", { numeric: true })
    || String(a.id || "").localeCompare(String(b.id || ""), "id-ID", { numeric: true });
}

export function sortStudentRows(rows, sort = "absen") {
  return [...rows].sort((a, b) => ["absen", "absen-desc", ""].includes(sort) ? compareAttendance(a, b, sort === "absen-desc")
    : sort === "nis" ? String(a.nis || "").localeCompare(String(b.nis || ""), "id-ID", { numeric: true })
      : String(a.nama || "").localeCompare(String(b.nama || ""), "id-ID") * (sort === "desc" ? -1 : 1));
}
