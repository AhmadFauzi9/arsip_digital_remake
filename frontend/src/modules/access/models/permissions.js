import { isAdminRole, isSuperRole } from "@/utils/previewRoles";

export function permissionEditIssue(actorRole, targetRole) {
  if (isSuperRole(targetRole)) return "Superuser/Superadmin memiliki akses penuh dan hak aksesnya tidak dapat diubah.";
  if (!isAdminRole(actorRole)) return "Pengaturan hak akses hanya tersedia untuk Admin atau Superuser.";
  if (isAdminRole(targetRole) && !isSuperRole(actorRole)) return "Hanya Superuser/Superadmin yang dapat mengatur hak akses Admin, termasuk akun Admin Anda sendiri.";
  return "";
}

export const ACCESS_GROUPS = [
  { id: "master", label: "Master Data" },
  { id: "arsip", label: "Arsip Akademik" },
  { id: "akses", label: "Administrasi" },
];
export const ACCESS_ACTIONS = {
  read: "Lihat", create: "Tambah", update: "Edit", delete: "Hapus",
  import: "Impor", export: "Ekspor", upload: "Unggah", download: "Unduh",
  reset: "Reset Sandi", status: "Status Akun", manage: "Kelola", activate: "Aktifkan",
};
export const ACCESS_FEATURES = [
  { id: "teacher", label: "Data Guru", group: "master", ready: true, actions: ["read", "create", "update", "delete", "import", "export", "reset", "status"] },
  { id: "wali", label: "Wali Kelas", group: "master", ready: true, actions: ["read", "manage"] },
  { id: "coordinator", label: "Master Jabatan", group: "master", ready: true, actions: ["read", "create", "update", "delete", "import", "export"] },
  { id: "assignment_history", label: "Riwayat Penugasan", group: "master", ready: true, actions: ["read", "export", "manage"] },
  { id: "student", label: "Data Siswa", group: "master", ready: true, actions: ["read", "create", "update", "delete", "import", "export"] },
  { id: "student_fields", label: "Master Data Siswa", group: "master", ready: true, actions: ["read", "update"] },
  { id: "class", label: "Master Kelas", group: "master", ready: true, actions: ["read", "create", "update", "delete"] },
  { id: "year", label: "Master Tahun Ajaran", group: "master", ready: true, actions: ["read", "create", "update", "delete", "activate"] },
  { id: "berkas", label: "Berkas Siswa", group: "arsip", ready: false, actions: ["read", "upload", "update", "delete", "download"] },
  { id: "raport", label: "Arsip Raport", group: "arsip", ready: false, actions: ["read", "upload", "update", "delete", "download"] },
  { id: "ijazah", label: "Arsip Ijazah", group: "arsip", ready: false, actions: ["read", "upload", "update", "delete", "download"] },
  { id: "skl", label: "SKL", group: "arsip", ready: false, actions: ["read", "upload", "update", "delete", "download"] },
  { id: "induk", label: "Buku Induk Siswa", group: "arsip", ready: false, actions: ["read", "update", "download"] },
  { id: "access", label: "Hak Akses Pengguna", group: "akses", ready: true, actions: ["read", "manage"] },
];
export const ALL_PERMISSIONS = ACCESS_FEATURES.flatMap(feature => feature.actions.map(action => `${feature.id}.${action}`));
export const ACCESS_PRESETS = [
  { id: "guru", label: "Guru" }, { id: "wali", label: "Wali Kelas" }, { id: "staf", label: "Staf" },
];

export function normalizePermissions(values) {
  const result = new Set(values.filter(code => ALL_PERMISSIONS.includes(code)));
  for (const feature of ACCESS_FEATURES) {
    if (feature.actions.some(action => result.has(`${feature.id}.${action}`))) result.add(`${feature.id}.read`);
  }
  return [...result].sort();
}
export function presetPermissions(preset) {
  const base = ["student.read", "berkas.read", "raport.read", "ijazah.read", "skl.read", "induk.read"];
  if (preset === "wali") base.push("student.update", "berkas.upload", "berkas.download", "raport.upload", "raport.download");
  if (preset === "staf") base.push("class.read", "year.read", "berkas.upload", "berkas.download", "ijazah.upload", "ijazah.download", "skl.upload", "skl.download", "induk.download");
  return normalizePermissions(base);
}
export function defaultPermissions(user) {
  if (isAdminRole(user.roleKey)) return [...ALL_PERMISSIONS].sort();
  return presetPermissions(user.jobs.includes("Staf Tata Usaha") ? "staf" : user.jobs.includes("Wali Kelas") ? "wali" : "guru");
}
export function togglePermission(values, featureId, action) {
  const code = `${featureId}.${action}`;
  if (values.includes(code)) return action === "read" ? values.filter(value => !value.startsWith(`${featureId}.`)) : values.filter(value => value !== code);
  return normalizePermissions([...values, code]);
}
export function permissionChanges(saved, draft) {
  return { added: draft.filter(code => !saved.includes(code)), removed: saved.filter(code => !draft.includes(code)) };
}
export function permissionLabel(code) {
  const [id, action] = code.split(".");
  return `${ACCESS_FEATURES.find(feature => feature.id === id)?.label || id} · ${ACCESS_ACTIONS[action] || action}`;
}
