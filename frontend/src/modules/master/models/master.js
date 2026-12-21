export const CLASS_LEVELS = ["VII", "VIII", "IX"];
export const CLASS_SECTIONS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
export const MASTER_PAGES = {
  kelas: { title: "Master Kelas", singular: "Kelas", icon: "school", href: "/settings/master/kelas" },
  tahun: { title: "Master Tahun Ajaran", singular: "Tahun Ajaran", icon: "calendar-days", href: "/settings/master/tahun" },
};
export const INITIAL_CLASSES = CLASS_LEVELS.flatMap((level, index) => ["A", "B"].map((suffix, offset) => ({ id: `class-${index * 2 + offset + 1}`, name: `${level} ${suffix}`, level })));
export const INITIAL_YEARS = [2024, 2025, 2026, 2027].map(start => ({ id: `year-${start}`, start, name: `${start}/${start + 1}` }));

export function compareClasses(a, b) {
  return CLASS_LEVELS.indexOf(a.level) - CLASS_LEVELS.indexOf(b.level) || a.name.localeCompare(b.name, "id-ID", { numeric: true });
}

export function normalizeMaster(kind, draft) {
  if (kind === "tahun") {
    const start = Number(draft.start);
    return { start, name: `${start}/${start + 1}` };
  }
  return { name: draft.name.trim().replace(/\s+/g, " ").toLocaleUpperCase("id-ID"), level: draft.level };
}
export function emptyMaster(kind) {
  return kind === "tahun" ? { start: "" } : { name: "", level: "VII" };
}
export function usageCount(kind, row, assignments) {
  return assignments.filter(item => item[kind === "tahun" ? "year" : "className"] === row.name).length;
}
export function validateMaster(kind, draft, rows, previous, assignments) {
  const normalized = normalizeMaster(kind, draft);
  if (kind === "tahun") {
    if (!/^\d{4}$/.test(String(draft.start)) || normalized.start < 2000 || normalized.start > 2199) return "Tahun mulai harus berupa 4 angka antara 2000 dan 2199.";
  } else {
    if (normalized.name.length < 2 || normalized.name.length > 40) return "Nama kelas harus berisi 2–40 karakter.";
    if (!CLASS_LEVELS.includes(normalized.level)) return "Pilih tingkat kelas yang tersedia.";
  }
  if (rows.some(row => row.id !== previous?.id && row.name === normalized.name)) return `${kind === "tahun" ? "Tahun ajaran" : "Nama kelas"} sudah tersedia.`;
  if (previous && usageCount(kind, previous, assignments) && (normalized.name !== previous.name || (kind === "kelas" && normalized.level !== previous.level))) return "Data ini sedang dipakai penugasan wali kelas. Perubahan identitas tidak dapat diterapkan.";
  return "";
}
export function deletionIssue(kind, row, activeYearId, assignments) {
  if (kind === "tahun" && row.id === activeYearId) return "Tahun ajaran aktif tidak dapat dihapus. Aktifkan tahun ajaran lain terlebih dahulu.";
  if (usageCount(kind, row, assignments)) return "Data ini sedang dipakai penugasan wali kelas dan tidak dapat dihapus.";
  return "";
}
