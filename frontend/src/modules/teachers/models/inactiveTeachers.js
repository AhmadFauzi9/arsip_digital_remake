import { getJakartaDate } from "@/utils/identity";
import { TEACHER_RESET_PASSWORD } from "./teachers";

export function planTeacherAccountStatus(teacher, expectedActive, draft, actor, now = new Date()) {
  if (!teacher) return { issue: "Guru tidak lagi tersedia." };
  if (teacher.active !== expectedActive) return { issue: "Status akun berubah. Tutup modal dan periksa daftar terbaru." };
  if (expectedActive) {
    const reason = String(draft?.reason || "").trim(), date = draft?.date || "";
    if (!reason || reason.length > 1000) return { issue: "Isi alasan penonaktifan, maksimal 1.000 karakter." };
    const parsed = new Date(`${date}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date || date > getJakartaDate(now)) return { issue: "Tanggal nonaktif harus valid dan tidak melewati hari ini." };
    const event = { kind: "deactivate", reason, date, at: now.toISOString(), by: actor };
    return { patch: { active: false, inactiveAccount: event, accountStatusHistory: [...(teacher.accountStatusHistory || []), event] } };
  }
  const event = { kind: "reactivate", date: getJakartaDate(now), at: now.toISOString(), by: actor };
  return { patch: { active: true, passwordPreview: TEACHER_RESET_PASSWORD, accountStatusHistory: [...(teacher.accountStatusHistory || []), event] } };
}

export function inactiveTeacherRows(teachers, query = "", sort = "name") {
  const needle = query.trim().toLocaleLowerCase("id-ID");
  return teachers.filter(row => !row.active && [row.kode_guru, row.nama, row.nip_niy, row.username, row.inactiveAccount?.reason].join(" ").toLocaleLowerCase("id-ID").includes(needle))
    .sort((a, b) => a.nama.localeCompare(b.nama, "id-ID") * (sort === "name-desc" ? -1 : 1));
}

export function inactiveTeacherDate(value) {
  return value ? new Date(`${value}T00:00:00Z`).toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "short", year: "numeric" }) : "—";
}
