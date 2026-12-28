// Kode kurikulum manual RADISTER; bukan ID relasi atau username akun.
export const TEACHER_CODE_PATTERN = "[0-9]{1,16}";
export const normalizeTeacherCode = value => String(value ?? "").trim();
export const teacherChoiceLabel = teacher => `${teacher.kode_guru ? `${teacher.kode_guru} · ` : ""}${teacher.nama}`;
export const teacherCodeCellIssue = value => typeof value === "number" && !Number.isSafeInteger(value) ? "Kode Guru harus berformat teks agar angka tidak terpotong atau dibulatkan Excel." : "";

export function teacherCodeIssue(value, teachers, id, required = true) {
  const code = normalizeTeacherCode(value);
  if (!code) return required ? "Kode Guru wajib diisi (1–16 digit)." : "";
  if (!new RegExp(`^${TEACHER_CODE_PATTERN}$`).test(code)) return "Kode Guru harus berupa 1–16 digit angka.";
  if (teachers.some(row => row.id !== id && normalizeTeacherCode(row.kode_guru) === code)) return `Kode Guru ${code} sudah digunakan guru lain. Gunakan Edit pada guru yang sudah terdaftar.`;
  return "";
}

// File penugasan lama berbasis username tetap dapat dibaca; bila dua identitas
// disediakan keduanya harus menunjuk ID yang sama, tanpa fallback kode yang salah.
export function resolveTeacherIdentity({ code, username, name }, teachers) {
  const normalized = normalizeTeacherCode(code), login = String(username || "").trim().toLocaleLowerCase("id-ID");
  if (!normalized && !login) return { issue: "Isi Kode Guru sesuai Daftar Guru." };
  if (normalized && !new RegExp(`^${TEACHER_CODE_PATTERN}$`).test(normalized)) return { issue: "Kode Guru harus berupa 1–16 digit angka." };
  const matches = teachers.filter(row => normalized ? normalizeTeacherCode(row.kode_guru) === normalized : row.username?.toLocaleLowerCase("id-ID") === login);
  if (matches.length !== 1) return { issue: normalized ? "Kode Guru tidak ditemukan atau ambigu pada Daftar Guru." : "Username tidak ditemukan atau ambigu pada Daftar Guru." };
  const teacher = matches[0];
  if (login && teacher.username?.toLocaleLowerCase("id-ID") !== login) return { issue: "Kode Guru dan username menunjuk guru berbeda." };
  if (name && teacher.nama.trim().toLocaleLowerCase("id-ID") !== name.trim().toLocaleLowerCase("id-ID")) return { issue: "Nama tidak sesuai Kode Guru. Periksa Daftar Guru." };
  return { teacher, issue: "" };
}
