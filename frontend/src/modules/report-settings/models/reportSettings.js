import { DEFAULT_ACADEMIC_YEAR, ACADEMIC_SEMESTERS } from "@/utils/academicPeriod";
import { isAdminRole } from "@/utils/previewRoles";
import { assignmentClassKey } from "@/utils/assignments";

export const REPORT_IMAGE_LIMIT = 1024 * 1024;
export const REPORT_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];
export const REPORT_SCHOOL_FIELDS = [
  { key: "yayasan", label: "Yayasan / Naungan", maxLength: 180 },
  { key: "namaMadrasah", label: "Nama Madrasah / Sekolah", maxLength: 180, required: true },
  { key: "nsm", label: "NSM", maxLength: 12, inputMode: "numeric" },
  { key: "npsn", label: "NPSN", maxLength: 8, inputMode: "numeric" },
  { key: "alamatKop", label: "Alamat Singkat Kop", maxLength: 250, wide: true },
  { key: "alamatLengkap", label: "Alamat Lengkap & Kontak", maxLength: 600, multiline: true, wide: true },
];
export const REPORT_PERIOD_FIELDS = [
  { key: "judulRaport", label: "Judul Dokumen Raport", maxLength: 180, required: true, wide: true },
  { key: "deadlineSetor", label: "Batas Pengiriman Nilai", type: "date", wide: true },
  { key: "tglRaport", label: "Tanggal Pembagian Raport", maxLength: 60, placeholder: "Contoh: 10 Oktober 2026" },
  { key: "titimangsa", label: "Tempat Titimangsa", maxLength: 100, placeholder: "Contoh: Blokagung" },
];
export const REPORT_HEAD_FIELDS = [
  { key: "kepalaMadrasah", label: "Nama Kepala Madrasah", maxLength: 150 },
  { key: "nipyKepala", label: "NIPY Kepala Madrasah", maxLength: 50 },
];
export const REPORT_SUPPORT_RULES = [
  { key: "wajibPengembanganDiri", label: "Pengembangan Diri", fields: [{ key: "activity", label: "jenis pengembangan diri" }, { key: "predicate", label: "predikat pengembangan diri" }] },
  { key: "wajibAkhlak", label: "Akhlak & Kepribadian", fields: ["kelakuan", "kerajinan", "kerapian"].map(key => ({ key, label: key })) },
  { key: "wajibAbsensi", label: "Ketidakhadiran", fields: ["sakit", "izin", "alpa"].map(key => ({ key, label: key })) },
  { key: "wajibCatatanWali", label: "Catatan Wali", fields: [{ key: "note", label: "catatan wali" }] },
];
export const DEFAULT_REPORT_LOGO = "/logos/madrasah-report-default.png";
export const DEFAULT_REPORT_SCHOOL = {
  yayasan: "YAYASAN PONDOK PESANTREN DARUSSALAM", namaMadrasah: "MTs AL AMIRIYYAH", nsm: "121235100017", npsn: "20581701",
  alamatKop: "Blokagung Tegalsari Banyuwangi",
  alamatLengkap: "Jl. PP Darussalam Blokagung Karangdoro Tegalsari Banyuwangi Jawa Timur | Telp : 0333-845973 | web: blokagung.net | e-mail : mts.alamiriyyah@ymail.com",
  logoKop: DEFAULT_REPORT_LOGO, kepalaMadrasah: "AHMADI, M.Pd.I", nipyKepala: "51005980040021", ttdKepala: "",
};
export const DEFAULT_REPORT_PERIOD = { judulRaport: "LAPORAN HASIL (STS) SUMATIF TENGAH SEMESTER", tglRaport: "", titimangsa: "", deadlineSetor: "", ...Object.fromEntries(REPORT_SUPPORT_RULES.map(rule => [rule.key, false])) };
export const reportPeriodKey = period => JSON.stringify([period.year, period.semester]);
export const initialReportSettings = () => ({ school: { ...DEFAULT_REPORT_SCHOOL },
  periods: { [reportPeriodKey({ year: DEFAULT_ACADEMIC_YEAR, semester: ACADEMIC_SEMESTERS[0] })]: { ...DEFAULT_REPORT_PERIOD, tglRaport: "30 Desember 2026", titimangsa: "Blokagung", deadlineSetor: "2026-12-28" } },
  wali: {}, version: 0 });
const filled = value => value !== null && value !== undefined && String(value).trim() !== "";
export const reportForm = (state, period) => ({ ...state.school, ...DEFAULT_REPORT_PERIOD, ...state.periods[reportPeriodKey(period)] });
// Keep unsaved school details while loading the selected period's own fields.
export const withReportPeriod = (form, selectedForm) => ({ ...form, ...Object.fromEntries(Object.keys(DEFAULT_REPORT_PERIOD).map(key => [key, selectedForm[key]])) });

export function reportWali(klass, year, assignments, teachers) {
  const assignment = assignments.find(row => row.year === year && assignmentClassKey(row.className) === assignmentClassKey(klass?.name));
  return teachers.find(row => row.id === assignment?.teacherId);
}
export function reportSettingsClasses(user, classes, year, assignments) {
  return classes.filter(klass => isAdminRole(user?.role) || ["wali_kelas", "guru"].includes(user?.role) && assignments.some(row => row.teacherId === user.teacherId && row.year === year && assignmentClassKey(row.className) === assignmentClassKey(klass.name)));
}
export function reportImageIssue(file) {
  return !REPORT_IMAGE_TYPES.includes(file?.type) || !file.size || file.size > REPORT_IMAGE_LIMIT ? "Gunakan gambar PNG, JPEG, atau WebP maksimal 1 MB." : "";
}
const imageValueValid = (value, builtInLogo = false) => !value || builtInLogo && value === DEFAULT_REPORT_LOGO || /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value) && value.split(",")[1].length * 0.75 <= REPORT_IMAGE_LIMIT + 2;

export function schoolSettingsIssue(form) {
  for (const field of [...REPORT_SCHOOL_FIELDS, ...REPORT_PERIOD_FIELDS, ...REPORT_HEAD_FIELDS]) {
    const text = String(form[field.key] ?? "").trim();
    if (field.required && !text) return `${field.label} wajib diisi.`;
    if (field.maxLength && text.length > field.maxLength) return `${field.label} maksimal ${field.maxLength} karakter.`;
  }
  if (form.nsm && !/^\d{12}$/.test(form.nsm)) return "NSM harus terdiri dari 12 digit angka.";
  if (form.npsn && !/^\d{8}$/.test(form.npsn)) return "NPSN harus terdiri dari 8 digit angka.";
  if (form.deadlineSetor && (!/^\d{4}-\d{2}-\d{2}$/.test(form.deadlineSetor) || !Number.isFinite(Date.parse(form.deadlineSetor)) || new Date(form.deadlineSetor).toISOString().slice(0, 10) !== form.deadlineSetor)) return "Batas pengiriman nilai harus berupa tanggal yang valid.";
  for (const key of ["logoKop", "ttdKepala"]) if (!imageValueValid(form[key], key === "logoKop")) return "Gambar kop atau tanda tangan tidak valid. Pilih ulang gambar maksimal 1 MB.";
  if (REPORT_SUPPORT_RULES.some(rule => typeof form[rule.key] !== "boolean")) return "Pilihan kewajiban data pendukung tidak valid.";
  return "";
}
export function waliSettingsIssue(form) {
  if (String(form.nipy ?? "").trim().length > 50) return "NIPY Wali Kelas maksimal 50 karakter.";
  return imageValueValid(form.signature) ? "" : "Tanda tangan tidak valid. Pilih ulang gambar maksimal 1 MB.";
}
const pick = (source, keys) => Object.fromEntries(keys.map(key => [key, typeof source[key] === "string" ? source[key].trim() : source[key]]));
export function applySchoolSettings(state, period, form) {
  return { ...state, school: pick(form, Object.keys(DEFAULT_REPORT_SCHOOL)), periods: { ...state.periods, [reportPeriodKey(period)]: pick(form, Object.keys(DEFAULT_REPORT_PERIOD)) }, version: state.version + 1 };
}
export function applyWaliSettings(state, teacherId, form) {
  return { ...state, wali: { ...state.wali, [teacherId]: { nipy: String(form.nipy || "").trim(), signature: form.signature || "" } }, version: state.version + 1 };
}
export function reportConfiguration(state, context, teacher) {
  const form = reportForm(state, context.period);
  return { schoolSettings: { ...form, tahunAjaran: context.period.year, semester: context.period.semester },
    waliReportSettings: { [context.klass?.id]: teacher ? { nipy: teacher.nip_niy || "", signature: "", ...state.wali[teacher.id] } : {} } };
}
export function reportPrintIssue(entries, configurations) {
  for (let i = 0; i < entries.length; i++) {
    const { student, context } = entries[i], settings = configurations[i].schoolSettings;
    const missingSubject = context.subjects.find(subject => !filled(student.cells[subject.id]?.value));
    if (!context.subjects.length || missingSubject) return `${student.nama} (${context.klass.name}): ${missingSubject ? `nilai ${missingSubject.name} belum diisi` : "mata pelajaran belum tersedia"}. Lengkapi di Leger Nilai.`;
    for (const rule of REPORT_SUPPORT_RULES) {
      if (!settings[rule.key]) continue;
      const field = rule.fields.find(field => !filled(student.support?.[field.key]));
      if (field) return `${student.nama} (${context.klass.name}): ${field.label} wajib diisi. Lengkapi di Leger Nilai.`;
    }
  }
  return "";
}
export function reportSubmissionIssue(state, period, now = new Date()) {
  const deadline = reportForm(state, period).deadlineSetor;
  if (!deadline) return "";
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  return today > deadline ? "Batas pengiriman nilai telah lewat. Hubungi Admin untuk mengubah batas pengiriman pada Pengaturan Raport." : "";
}
