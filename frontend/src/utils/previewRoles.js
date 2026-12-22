export const PREVIEW_ROLE_LABELS = { superuser: "Superuser", superadmin: "Superadmin", admin: "Admin", wali_kelas: "Wali Kelas", guru: "Guru Mapel", siswa: "Siswa" };
export const isSuperRole = role => ["superuser", "superadmin"].includes(String(role).toLowerCase());
export const isAdminRole = role => role === "admin" || isSuperRole(role);
export const previewRoleLabel = role => PREVIEW_ROLE_LABELS[role] || "Pengguna";
