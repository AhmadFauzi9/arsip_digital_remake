import { STUDENT_ATTENDANCE_FIELD } from "./studentAttendance";
import { getJakartaDate } from "@/utils/identity";

const field = (key, label, extra = {}) => ({ key, label, ...extra });
const religions = ["Islam", "Kristen", "Katolik", "Hindu", "Buddha", "Konghucu", "Lainnya"];
const education = ["Tidak sekolah", "SD/MI", "SMP/MTs", "SMA/SMK/MA", "D1", "D2", "D3", "D4/S1", "S2", "S3"];
export const STUDENT_STATUSES = ["Aktif", "Lulus", "Pindah", "Keluar", "Meninggal"];
const parentFields = (prefix, name) => [
  field(`${prefix}_nama`, `Nama ${name}`), field(`${prefix}_nik`, `NIK ${name}`, { digits: 16 }),
  field(`${prefix}_pendidikan`, `Pendidikan ${name}`, { options: education }), field(`${prefix}_pekerjaan`, `Pekerjaan ${name}`),
  field(`${prefix}_agama`, `Agama ${name}`, { options: religions }), field(`${prefix}_hp`, `Nomor HP ${name}`, { type: "tel" }),
];
export const STUDENT_SECTIONS = [
  { id: "identitas", label: "Identitas", fields: [
    field("nis", "NIS / Nomor Induk", { required: true, maxLength: 20 }), field("nisn", "NISN", { digits: 10 }),
    field("nama", "Nama Lengkap", { required: true }),
    field("nik", "NIK Siswa", { digits: 16 }), field("kk", "Nomor KK", { digits: 16 }),
    field("jenis_kelamin", "Jenis Kelamin", { required: true, options: ["Laki-laki", "Perempuan"] }),
    field("tempat_lahir", "Tempat Lahir"), field("tanggal_lahir", "Tanggal Lahir", { required: true, type: "date" }),
    field("agama", "Agama Siswa", { options: religions }), field("kewarganegaraan", "Kewarganegaraan"),
    field("bahasa", "Bahasa Sehari-hari"), field("anak_ke", "Anak Ke", { type: "number", min: 1 }),
    field("jumlah_saudara", "Jumlah Saudara", { type: "number", min: 0 }), field("status_keluarga", "Status dalam Keluarga", { options: ["Anak kandung", "Anak tiri", "Anak angkat"] }),
  ] },
  { id: "alamat", label: "Alamat & Kontak", fields: [
    field("alamat", "Alamat Siswa", { textarea: true }), field("rt_rw", "RT / RW"), field("desa", "Desa / Kelurahan"),
    field("kecamatan", "Kecamatan"), field("kabupaten", "Kabupaten / Kota"), field("provinsi", "Provinsi"),
    field("kode_pos", "Kode Pos", { digits: 5 }), field("hp", "Nomor HP Siswa", { type: "tel" }),
    field("email", "Email Siswa", { type: "email" }), field("tinggal", "Tinggal Bersama", { options: ["Orang tua", "Wali", "Asrama / Pesantren", "Lainnya"] }),
  ] },
  { id: "orang_tua", label: "Orang Tua", fields: [...parentFields("ayah", "Ayah"), ...parentFields("ibu", "Ibu"), field("alamat_ortu", "Alamat Orang Tua", { textarea: true })] },
  { id: "wali", label: "Wali Siswa", fields: [...parentFields("wali", "Wali"), field("hubungan_wali", "Hubungan dengan Siswa"), field("alamat_wali", "Alamat Wali", { textarea: true })] },
  { id: "masuk", label: "Penerimaan", fields: [
    field("tahun_masuk", "Tahun Ajaran Masuk", { source: "years", required: true }),
    field("classId", "Kelas Saat Ini", { source: "classes", requiredWhen: "active" }), STUDENT_ATTENDANCE_FIELD, field("kelas_diterima", "Diterima di Kelas", { source: "classNames" }),
    field("tanggal_masuk", "Tanggal Masuk", { type: "date" }), field("asal_sekolah", "Asal Sekolah"),
    field("alamat_sekolah", "Alamat Sekolah Asal", { textarea: true }), field("nis_asal", "Nomor Induk Sekolah Asal"),
    field("tanggal_pindah", "Tanggal Pindah dari Sekolah Asal", { type: "date" }), field("nomor_ijazah", "Nomor Ijazah Sebelumnya"),
    field("tahun_ijazah", "Tahun Ijazah Sebelumnya", { type: "number", min: 1900, max: 2200 }), field("nilai_ijazah", "Nilai Ijazah Sebelumnya"),
  ] },
  { id: "tambahan", label: "Data Tambahan", fields: [
    field("gol_darah", "Golongan Darah", { options: ["A", "B", "AB", "O", "Belum diketahui"] }),
    field("tinggi", "Tinggi Badan (cm)", { type: "number", min: 1, max: 250 }), field("berat", "Berat Badan (kg)", { type: "number", min: 1, max: 300 }),
    field("kesehatan", "Catatan Kesehatan", { textarea: true }), field("beasiswa", "Catatan Beasiswa", { textarea: true }), field("catatan", "Catatan Buku Induk", { textarea: true }),
  ] },
  { id: "keluar", label: "Status & Keluar", fields: [
    field("status", "Status Siswa", { options: STUDENT_STATUSES, required: true }), field("tanggal_keluar", "Tanggal Meninggalkan Madrasah", { type: "date", requiredWhen: "left" }),
    field("kelas_keluar_id", "Kelas Keluar", { source: "classes" }), field("tahun_keluar", "Tahun Ajaran Keluar", { source: "years" }),
    field("alasan_keluar", "Alasan Meninggalkan Madrasah", { textarea: true, requiredWhen: "left" }), field("tujuan_keluar", "Sekolah / Tujuan Pindah"),
    field("nomor_ijazah_lulus", "Nomor Ijazah Kelulusan"), field("tanggal_lulus", "Tanggal Kelulusan", { type: "date" }),
  ] },
  { id: "foto", label: "Foto", fields: [] },
];
export const STUDENT_FIELDS = STUDENT_SECTIONS.flatMap(section => section.fields);
export const STUDENT_PHOTOS = [{ key: "foto_siswa", label: "Foto Siswa" }];
export const STUDENT_RULE_FIELDS = [...STUDENT_FIELDS, ...STUDENT_PHOTOS];
export const STUDENT_REQUIRED_CONDITIONS = { active: "Saat status Aktif", left: "Saat status Lulus/Pindah/Keluar/Meninggal" };
export function createStudentFieldRules() {
  return Object.fromEntries(STUDENT_RULE_FIELDS.map(item => [item.key, Boolean(item.required || item.requiredWhen)]));
}
export function normalizeStudentFieldRules(rules) {
  return Object.fromEntries(STUDENT_RULE_FIELDS.map(item => [item.key, typeof rules?.[item.key] === "boolean" ? rules[item.key] : Boolean(item.required || item.requiredWhen)]));
}
export function isStudentFieldRequired(key, rules, student = {}) {
  const item = STUDENT_RULE_FIELDS.find(field => field.key === key);
  if (!item) return false;
  const enabled = typeof rules?.[key] === "boolean" ? rules[key] : Boolean(item.required || item.requiredWhen);
  return enabled && (!item.requiredWhen || (item.requiredWhen === "active" ? student.status === "Aktif" : Boolean(student.status && student.status !== "Aktif")));
}
export const STUDENT_PAGE_SIZES = [5, 10, 25, 50];
export function validateStudentPhoto(file) {
  return file && (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 2 * 1024 * 1024) ? "Gunakan foto JPG, PNG atau WebP maksimal 2 MB." : "";
}
export function emptyStudent(year = "") {
  return { ...Object.fromEntries(STUDENT_FIELDS.map(item => [item.key, ""])), ...Object.fromEntries(STUDENT_PHOTOS.map(item => [item.key, null])), status: "Aktif", tahun_masuk: year, agama: "Islam", kewarganegaraan: "Indonesia" };
}
export function normalizeStudent(draft) {
  return { ...(draft.id ? { id: draft.id } : {}), ...Object.fromEntries(STUDENT_FIELDS.map(item => [item.key, String(draft[item.key] ?? "").trim()])), ...Object.fromEntries(STUDENT_PHOTOS.map(item => [item.key, draft[item.key] || null])) };
}
export function validateStudent(draft, rows, { classes, years, fieldRules }) {
  const fail = (key, message) => ({ key, message });
  for (const item of STUDENT_PHOTOS) {
    if (isStudentFieldRequired(item.key, fieldRules, draft) && !draft[item.key]) return fail(item.key, `${item.label} wajib diisi.`);
    const issue = validateStudentPhoto(draft[item.key]);
    if (issue) return fail(item.key, `${item.label}: ${issue}`);
  }
  for (const item of STUDENT_FIELDS) {
    const value = String(draft[item.key] ?? "").trim();
    if (isStudentFieldRequired(item.key, fieldRules, draft) && !value) return fail(item.key, `${item.label} wajib diisi.`);
    if (!value) continue;
    if (value.length > (item.textarea ? 2000 : item.maxLength || 150)) return fail(item.key, `${item.label} terlalu panjang.`);
    if (item.digits && !new RegExp(`^\\d{${item.digits}}$`).test(value)) return fail(item.key, `${item.label} harus ${item.digits} digit angka.`);
    if (item.options && !item.options.includes(value)) return fail(item.key, `${item.label} tidak sesuai pilihan.`);
    if (item.type === "date" && (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value)) return fail(item.key, `${item.label} harus berupa tanggal yang valid.`);
    if (item.type === "number" && (!/^\d+$/.test(value) || Number(value) < item.min || Number(value) > (item.max || 100))) return fail(item.key, `${item.label} di luar rentang yang diperbolehkan.`);
    if (item.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return fail(item.key, "Email siswa tidak valid.");
    if (item.type === "tel" && !/^[+\d ()-]{6,20}$/.test(value)) return fail(item.key, `${item.label} tidak valid.`);
  }
  if (draft.nis && !/^\d{1,20}$/.test(draft.nis)) return fail("nis", "NIS harus berupa angka, maksimal 20 digit.");
  for (const key of ["nis", "nisn", "nik"]) if (draft[key] && rows.some(row => row.id !== draft.id && row[key] === draft[key])) return fail(key, `${STUDENT_FIELDS.find(item => item.key === key).label} sudah digunakan siswa lain.`);
  if (draft.tahun_masuk && !years.some(year => year.name === draft.tahun_masuk)) return fail("tahun_masuk", "Tahun masuk tidak tersedia di Periode Akademik.");
  if (draft.tahun_keluar && !years.some(year => year.name === draft.tahun_keluar)) return fail("tahun_keluar", "Tahun keluar tidak tersedia di Periode Akademik.");
  if (draft.kelas_diterima && !classes.some(row => row.name === draft.kelas_diterima)) return fail("kelas_diterima", "Kelas masuk tidak tersedia di Master Kelas.");
  if (draft.kelas_keluar_id && !classes.some(row => row.id === draft.kelas_keluar_id)) return fail("kelas_keluar_id", "Kelas keluar tidak tersedia di Master Kelas.");
  if (draft.classId && !classes.some(row => row.id === draft.classId)) return fail("classId", "Kelas tidak tersedia di Master Kelas.");
  if (draft.tanggal_lahir > getJakartaDate()) return fail("tanggal_lahir", "Tanggal lahir tidak boleh di masa depan.");
  for (const key of ["tanggal_masuk", "tanggal_pindah", "tanggal_keluar", "tanggal_lulus"]) if (draft[key] && draft[key] < draft.tanggal_lahir) return fail(key, "Tanggal administrasi tidak boleh mendahului tanggal lahir.");
  if (draft.tanggal_keluar && draft.tanggal_masuk && draft.tanggal_keluar < draft.tanggal_masuk) return fail("tanggal_keluar", "Tanggal keluar tidak boleh mendahului tanggal masuk.");
  if (draft.status === "Aktif" && (draft.tanggal_keluar || draft.alasan_keluar)) return fail("status", "Ubah status siswa jika data meninggalkan madrasah sudah diisi.");
  return null;
}
export function createStudentExamples() {
  const rows = ["Aditya Pratama", "Zahra Amalia", "Rafi Ramadhan", "Nabila Putri", "Fajar Maulana", "Alya Safitri", "Dimas Saputra", "Nadia Lestari", "Rizky Akbar", "Salma Azzahra", "Bagas Firmansyah", "Hana Khairunnisa"].map((nama, index) => ({
    ...emptyStudent("2026/2027"), id: `siswa-contoh-${index + 1}`, no_absen: String(Math.floor(index / 6) + 1), nama, nis: `2600${String(index + 1).padStart(2, "0")}`, nisn: `90000000${String(index + 1).padStart(2, "0")}`,
    jenis_kelamin: index % 2 ? "Perempuan" : "Laki-laki", tempat_lahir: "Kota Contoh", tanggal_lahir: "2013-05-12", classId: `class-${index % 6 + 1}`,
    alamat: "Jalan Pendidikan, Desa Contoh", desa: "Desa Contoh", kabupaten: "Kabupaten Contoh", anak_ke: "1", jumlah_saudara: "2", tinggal: "Orang tua",
    ayah_nama: `Ayah Contoh ${index + 1}`, ibu_nama: `Ibu Contoh ${index + 1}`, ayah_pekerjaan: "Wiraswasta", ibu_pekerjaan: "Wiraswasta",
    ayah_pendidikan: "SMA/SMK/MA", ibu_pendidikan: "SMA/SMK/MA", ayah_agama: "Islam", ibu_agama: "Islam", alamat_ortu: "Jalan Pendidikan, Desa Contoh",
    asal_sekolah: "MI Contoh", tanggal_masuk: "2026-07-13", kelas_diterima: "VII A", catatan: "Identitas fiktif untuk pratinjau Buku Induk.",
  }));
  const additions = ["Ahmad Fikri", "Aisyah Humaira", "Bima Aryasatya", "Citra Maharani", "Daffa Alfarizi", "Dewi Anggraini", "Fahri Hakim", "Fatimah Zahra", "Gilang Permana", "Intan Permatasari", "Ilham Maulana", "Kirana Safira", "Lutfi Hidayat", "Mutiara Putri", "Naufal Farhan", "Nur Azizah", "Rangga Saputra", "Siti Khadijah", "Yoga Prasetyo", "Zaskia Rahma"].map((nama, index) => {
    const number = index + 13;
    return { ...rows[0], id: `siswa-contoh-${number}`, nama, no_absen: String(index + 3), nis: `2600${String(number).padStart(2, "0")}`, nisn: `90000000${String(number).padStart(2, "0")}`,
      jenis_kelamin: index % 2 ? "Perempuan" : "Laki-laki", ayah_nama: `Ayah Contoh ${number}`, ibu_nama: `Ibu Contoh ${number}`, catatan: "DATA DUMMY — siswa fiktif untuk pratinjau Leger Nilai kelas VII A." };
  });
  return [...rows, ...additions];
}
