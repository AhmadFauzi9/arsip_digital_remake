import { getJakartaDate } from "@/utils/identity";
import { TEACHER_EMPLOYMENT_STATUSES, teacherEmploymentStatus } from "@/utils/teacherEmployment";

export function planTeacherEmployment(teacher, expectedStatus, draft, actor, now = new Date()) {
  if (!teacher) return { issue: "Guru tidak lagi tersedia." };
  const previous = teacherEmploymentStatus(teacher);
  if (previous !== expectedStatus) return { issue: "Status kepegawaian berubah. Tutup modal dan periksa kembali." };
  if (!TEACHER_EMPLOYMENT_STATUSES.includes(draft?.status)) return { issue: "Pilih status kepegawaian yang tersedia." };
  if (draft.status === previous) return { issue: "Pilih status kepegawaian yang berbeda." };
  const date = draft.date || "", parsed = new Date(`${date}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date || date > getJakartaDate(now)) return { issue: "Tanggal perubahan harus valid dan tidak melewati hari ini." };
  if (teacher.employmentChange?.date && date < teacher.employmentChange.date) return { issue: "Tanggal perubahan tidak boleh mendahului perubahan kepegawaian terakhir." };
  if (teacher.tanggal_lahir && date < teacher.tanggal_lahir) return { issue: "Tanggal perubahan tidak boleh mendahului tanggal lahir guru." };
  const reason = String(draft.reason || "").trim();
  if (!reason || reason.length > 1000) return { issue: "Isi catatan perubahan kepegawaian, maksimal 1.000 karakter." };
  const event = { from: previous, to: draft.status, date, reason, at: now.toISOString(), by: actor };
  return { patch: { employmentStatus: draft.status, employmentChange: event,
    employmentStatusHistory: [...(teacher.employmentStatusHistory || []), event] } };
}
