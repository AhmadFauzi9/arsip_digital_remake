export const INITIAL_PROFILE = Object.freeze({
  id: "preview-admin", nama: "Admin", username: "Admin",
  email: "admin@example.test", role: "admin", revision: 0, guru: null,
});

export const ACTIVITY_LABELS = {
  LOGIN: "Masuk ke akun", LOGOUT: "Keluar dari akun",
  PROFILE_UPDATED: "Profil diperbarui", PASSWORD_CHANGED: "Password diubah",
  AUTHENTICATOR_ENABLED: "Authenticator diaktifkan / dipindahkan",
  AUTHENTICATOR_ROTATION_STARTED: "Pemindahan Authenticator dimulai",
  BACKUP_RENEWED: "Kode cadangan diperbarui",
  EMAIL_VERIFICATION_REQUESTED: "Verifikasi email diminta",
  RECOVERY_EMAIL_VERIFIED: "Email pemulihan diverifikasi",
  OTHER_SESSIONS_REVOKED: "Sesi lain dicabut",
};

export const INITIAL_ACTIVITY = [
  { id: "example-profile", time: "2026-12-21T08:05:00+07:00", action: "PROFILE_UPDATED", result: "Data contoh" },
  { id: "example-login", time: "2026-12-21T08:00:00+07:00", action: "LOGIN", result: "Data contoh" },
];

export function createSecurityPreview() {
  return {
    managed_session: true,
    recovery: {
      tersedia: true, authenticator_aktif: false, kode_cadangan_aktif: false,
      email_terverifikasi: false, email_tersedia: true,
    },
    sessions: [
      { id: "example-current", created_at: "2026-12-21T08:00:00+07:00", expires_at: "2026-12-21T20:00:00+07:00", current: true },
      { id: "example-other", created_at: "2026-12-21T07:00:00+07:00", expires_at: "2026-12-21T19:00:00+07:00", current: false },
    ],
  };
}

export function formatAccountTime(value) {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta",
  }).format(new Date(value));
}

export function validateProfile({ profile, draft, password, next, confirm }) {
  if (!draft.nama.trim()) return "Nama lengkap tidak boleh hanya berisi spasi.";
  if (draft.username.trim().length < 3) return "Username minimal 3 karakter tanpa menghitung spasi di tepi.";
  if (next !== confirm) return "Konfirmasi password baru tidak sama.";
  const bytes = new TextEncoder().encode(next).length;
  if (next && (bytes < 8 || bytes > 72)) return "Password baru harus 8–72 byte.";
  if ((draft.username !== profile.username || draft.email !== profile.email || next) && !password)
    return "Isi Password Saat Ini dengan teks contoh untuk mencoba perubahan akun.";
  return "";
}

export function validatePhoto(file) {
  return file && (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 1048576)
    ? "Gunakan PNG, JPEG atau WebP maksimal 1 MB." : "";
}
