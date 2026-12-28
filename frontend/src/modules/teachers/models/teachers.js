import { TEACHER_CODE_PATTERN, teacherCodeIssue } from "@/utils/teacherCode";
import { getJakartaDate, validateIdentity } from "@/utils/identity";
import { PREVIEW_RESET_PASSWORD } from "@/utils/previewCredentials";
import { teacherEmploymentStatus } from "@/utils/teacherEmployment";

export const TEACHER_JOBS = ["Kepala Madrasah", "Wakil Kepala", "Guru Mapel", "Wali Kelas", "Staf Tata Usaha"];
export const TEACHER_PAGE_SIZES = [5, 10, 25, 50];
export const TEACHER_RESET_PASSWORD = PREVIEW_RESET_PASSWORD;
export const TEACHER_FIELDS = [
  { key: "kode_guru", label: "Kode Guru", maxLength: 16, inputMode: "numeric", pattern: TEACHER_CODE_PATTERN, placeholder: "Contoh: 35" },
  { key: "nama", label: "Nama Lengkap", required: true, maxLength: 150 },
  { key: "nip_niy", label: "NIP / NIY", maxLength: 50 },
  { key: "email", label: "Email", type: "email", maxLength: 100 },
  { key: "no_hp", label: "Nomor Telepon / WhatsApp", type: "tel", maxLength: 20 },
  { key: "tempat_lahir", label: "Tempat Lahir", maxLength: 100 },
  { key: "tanggal_lahir", label: "Tanggal Lahir", type: "date" },
];

export const TEACHER_EDIT_FIELDS = [...TEACHER_FIELDS.filter(field => field.key !== "email"), { key: "jenis_kelamin", label: "Jenis Kelamin" }];

export function teacherDetailRows(teacher) {
  return [
    ...TEACHER_FIELDS.map(field => ({ label: field.label, value: teacher[field.key] })),
    { label: "Jenis Kelamin", value: teacher.jenis_kelamin === "L" ? "Laki-laki" : teacher.jenis_kelamin === "P" ? "Perempuan" : "" },
    { label: "Username contoh", value: teacher.username },
    { label: "Status akun contoh", value: teacher.active ? "Aktif" : "Nonaktif" },
    { label: "Status Kepegawaian", value: teacherEmploymentStatus(teacher) },
    { label: "Tanggal Perubahan Kepegawaian", value: teacher.employmentChange?.date },
    { label: "Catatan Kepegawaian", value: teacher.employmentChange?.reason },
  ];
}
const EXAMPLE_NAMES = ["Ahmad Fauzi", "Siti Aminah", "Muhammad Yusuf", "Nur Aisyah", "Abdul Rahman", "Dewi Lestari", "Hasan Basri", "Fitri Handayani", "Mochammad Ridwan", "Nurul Hidayah", "Agus Setiawan", "Rina Wulandari"];

export function emptyTeacher() {
  return { kode_guru: "", nama: "", nip_niy: "", email: "", tempat_lahir: "", tanggal_lahir: "", jenis_kelamin: "", no_hp: "", jabatans: [] };
}

export function createTeacherExamples() {
  return EXAMPLE_NAMES.map((nama, index) => ({
    ...emptyTeacher(), id: index + 1, kode_guru: String(index + 1), nama, nip_niy: `NIY-CONTOH-${String(index + 1).padStart(3, "0")}`,
    email: `guru${index + 1}@example.test`, tempat_lahir: "Jombang", tanggal_lahir: "1990-01-15",
    jenis_kelamin: index % 2 ? "P" : "L", no_hp: `08000000${String(index + 1).padStart(4, "0")}`,
    jabatans: index === 0 ? ["Kepala Madrasah"] : index === 1 ? ["Wakil Kepala", "Guru Mapel"] : index === 11 ? ["Staf Tata Usaha"] : index % 3 === 0 ? ["Guru Mapel", "Wali Kelas"] : ["Guru Mapel"],
    username: `guru${String(index + 1).padStart(2, "0")}`, active: index !== 10, passwordPreview: "contoh123", employmentStatus: "Aktif",
  }));
}

export function normalizeTeacher(draft) {
  return { ...Object.fromEntries(Object.keys(emptyTeacher()).filter(key => key !== "jabatans").map(key => [key, String(draft[key] ?? "").trim()])), jabatans: TEACHER_JOBS.filter(job => draft.jabatans.includes(job)) };
}

export function validateTeacher(draft, rows, id) {
  const codeIssue = teacherCodeIssue(draft.kode_guru, rows, id, !id);
  if (codeIssue) return codeIssue;
  if (draft.tanggal_lahir) {
    const birthDate = new Date(`${draft.tanggal_lahir}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(draft.tanggal_lahir) || Number.isNaN(birthDate.getTime()) || birthDate.toISOString().slice(0, 10) !== draft.tanggal_lahir) return "Tanggal lahir harus valid dengan format YYYY-MM-DD.";
  }
  const issue = validateIdentity(draft, getJakartaDate());
  if (issue) return issue;
  const tooLong = TEACHER_FIELDS.find(field => field.maxLength && String(draft[field.key] ?? "").trim().length > field.maxLength);
  if (tooLong) return `${tooLong.label} maksimal ${tooLong.maxLength} karakter.`;
  if (draft.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) return "Format email guru belum sesuai.";
  if (draft.nip_niy.trim() && rows.some(row => row.id !== id && row.nip_niy.toLocaleLowerCase("id-ID") === draft.nip_niy.trim().toLocaleLowerCase("id-ID"))) return "NIP / NIY sudah digunakan guru lain.";
  return "";
}

export function planTeacherEdits(drafts, teachers) {
  const ids = new Set(drafts.map(row => row.id));
  if (!drafts.length || ids.size !== drafts.length || drafts.some(row => !teachers.some(teacher => teacher.id === row.id))) {
    return { issue: "Pilihan guru tidak lagi tersedia. Tutup form dan pilih ulang guru." };
  }
  const candidates = teachers.map(row => {
    const draft = drafts.find(item => item.id === row.id);
    return draft ? { ...row, ...normalizeTeacher(draft) } : row;
  });
  for (const draft of drafts) {
    const issue = validateTeacher(draft, candidates, draft.id);
    if (issue) return { issue: `${draft.nama.trim() || "Guru terpilih"}: ${issue}`, invalidId: draft.id };
  }
  return { candidates };
}

export function filterTeachers(rows, query, sort, employmentStatus = "") {
  const search = query.trim().toLocaleLowerCase("id-ID");
  const result = rows.filter(row => (!employmentStatus || teacherEmploymentStatus(row) === employmentStatus) && [row.kode_guru, row.nama, row.nip_niy, row.no_hp, row.username].join(" ").toLocaleLowerCase("id-ID").includes(search));
  if (sort) result.sort((a, b) => (sort === "nip" ? a.nip_niy.localeCompare(b.nip_niy, "id", { numeric: true }) : a.nama.localeCompare(b.nama, "id")) * (sort === "name-desc" ? -1 : 1));
  return result;
}
