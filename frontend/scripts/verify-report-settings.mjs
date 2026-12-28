import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../src/", import.meta.url)), cache = new Map();
const encode = text => `data:text/javascript;base64,${Buffer.from(text).toString("base64")}`;
async function load(file) {
  if (cache.has(file)) return cache.get(file);
  let text = await readFile(file, "utf8");
  for (const match of [...text.matchAll(/from\s+"([@.][^"]+)"/g)]) {
    let target = match[1].startsWith("@/") ? path.join(root, match[1].slice(2)) : path.resolve(path.dirname(file), match[1]);
    if (!path.extname(target)) target += ".js";
    text = text.replace(match[0], `from ${JSON.stringify(await load(target))}`);
  }
  const url = encode(text); cache.set(file, url); return url;
}
const m = await import(await load(path.join(root, "modules/report-settings/models/reportSettings.js")));
const period = { year: "2026/2027", semester: "Ganjil" }, klass = { id: "c1", name: "VII A" };
const teachers = [{ id: 1, nama: "Guru Satu", nip_niy: "NIY-1", active: true }, { id: 2, nama: "Guru Dua", nip_niy: "NIY-2", active: true }];
const assignments = [{ teacherId: 1, year: period.year, className: klass.name }];
let state = m.initialReportSettings(), form = m.reportForm(state, period);
const defaults = m.reportForm(state, { year: "2027/2028", semester: "Ganjil" });
assert.equal(defaults.yayasan, "YAYASAN PONDOK PESANTREN DARUSSALAM");
assert.equal(defaults.namaMadrasah, "MTs AL AMIRIYYAH");
assert.equal(defaults.nsm, "121235100017"); assert.equal(defaults.npsn, "20581701");
assert.equal(defaults.nipyKepala, "51005980040021"); assert.equal(defaults.kepalaMadrasah, "AHMADI, M.Pd.I");
assert.equal(defaults.tglRaport, "30 Desember 2026"); assert.equal(defaults.deadlineSetor, "2026-12-28");
assert.equal(defaults.titimangsa, "Blokagung"); assert.equal(defaults.logoKop, m.DEFAULT_REPORT_LOGO);
assert.equal(defaults.ttdKepala, ""); assert.deepEqual(state.wali, {});
const logo = await readFile(new URL(`../public${m.DEFAULT_REPORT_LOGO}`, import.meta.url));
assert.deepEqual([...logo.subarray(0, 8)], [137, 80, 78, 71, 13, 10, 26, 10]); assert.ok(logo.length <= m.REPORT_IMAGE_LIMIT);
assert.equal(m.schoolSettingsIssue(defaults), "");
assert.match(m.schoolSettingsIssue({ ...defaults, logoKop: "/logos/unknown.png" }), /tidak valid/);
assert.match(m.schoolSettingsIssue({ ...defaults, ttdKepala: m.DEFAULT_REPORT_LOGO }), /tidak valid/);
assert.equal(m.schoolSettingsIssue(form), "");
assert.match(m.schoolSettingsIssue({ ...form, namaMadrasah: " " }), /wajib/);
assert.match(m.schoolSettingsIssue({ ...form, npsn: "123" }), /8 digit/);
assert.match(m.schoolSettingsIssue({ ...form, nsm: "123" }), /12 digit/);
assert.match(m.schoolSettingsIssue({ ...form, deadlineSetor: "2026-02-30" }), /tanggal/);
assert.match(m.reportImageIssue({ type: "image/svg+xml", size: 20 }), /PNG/);
assert.match(m.reportImageIssue({ type: "image/png", size: 1024 * 1024 + 1 }), /1 MB/);
assert.equal(m.reportImageIssue({ type: "image/png", size: 1024 * 1024 }), "");
assert.match(m.waliSettingsIssue({ nipy: "NIY-1", signature: "javascript:alert(1)" }), /tidak valid/);
state = m.applySchoolSettings(state, period, { ...form, namaMadrasah: "Sekolah Contoh", tglRaport: "10 Oktober 2026", deadlineSetor: "2026-10-10", wajibAbsensi: true });
assert.equal(m.reportForm(state, period).tglRaport, "10 Oktober 2026");
const other = m.reportForm(state, { ...period, semester: "Genap" });
assert.equal(other.namaMadrasah, "Sekolah Contoh"); assert.equal(other.tglRaport, ""); assert.equal(other.deadlineSetor, ""); assert.equal(other.wajibAbsensi, false);
const switched = m.withReportPeriod({ ...form, namaMadrasah: "Draft sekolah", tglRaport: "Tanggal lama" }, other);
assert.equal(switched.namaMadrasah, "Draft sekolah"); assert.equal(switched.tglRaport, "");
assert.equal(m.reportSubmissionIssue(state, period, new Date("2026-10-10T16:59:59Z")), "");
assert.match(m.reportSubmissionIssue(state, period, new Date("2026-10-10T17:00:00Z")), /Batas pengiriman/);
state = m.applyWaliSettings(state, 1, { nipy: "OVERRIDE-1", signature: "data:image/png;base64,YQ==" });
const student = { nama: "Siswa Satu", cells: { m1: { value: 0 } }, support: { sakit: 0, izin: 0, alpa: 0 } };
const context = { klass, period, subjects: [{ id: "m1", name: "Matematika" }] }, entry = { student, context };
const config = m.reportConfiguration(state, context, teachers[0]);
assert.equal(config.waliReportSettings.c1.nipy, "OVERRIDE-1");
assert.equal(m.reportConfiguration(state, context, teachers[1]).waliReportSettings.c1.signature, "");
assert.equal(m.reportPrintIssue([entry], [config]), "");
assert.match(m.reportPrintIssue([{ ...entry, student: { ...student, cells: { m1: { value: null } } } }], [config]), /nilai Matematika/);
assert.match(m.reportPrintIssue([{ ...entry, student: { ...student, support: { sakit: 0, izin: 0 } } }], [config]), /alpa wajib/);
assert.equal(m.reportSettingsClasses({ role: "guru", teacherId: 2 }, [klass], period.year, assignments).length, 0);
assert.equal(m.reportSettingsClasses({ role: "wali_kelas", teacherId: 1 }, [klass], period.year, assignments).length, 1);
assert.equal(m.reportWali(klass, period.year, assignments, teachers).id, 1);

// Check actual provider guards, atomic mutations and synchronous read-after-save.
const env = { slots: [], cursor: 0, user: { id: "admin", role: "admin" }, teachers,
  master: { classes: [klass], assignments, years: [{ id: "y1", name: period.year }, { id: "y2", name: "2027/2028" }], activeYear: { id: "y1", name: period.year }, activeYearId: "y1", activeSemester: period.semester, academicPeriod: { yearId: "y1", semester: period.semester, revision: 0 } } };
const academic = await import(await load(path.join(root, "utils/academicPeriod.js")));
env.master.saveAcademicPeriod = (selection, revision) => {
  const error = env.periodError || academic.academicPeriodIssue(env.master.academicPeriod, env.master.years, selection, revision);
  if (error) return error;
  env.master.academicPeriod = academic.changeAcademicPeriod(env.master.academicPeriod, selection);
  env.master.activeYearId = selection.yearId; env.master.activeYear = env.master.years.find(year => year.id === selection.yearId); env.master.activeSemester = selection.semester;
  return "";
};
globalThis.__reportSettingsTest = env;
const hooks = encode(`const e=globalThis.__reportSettingsTest; export const createContext=()=>({}), useContext=()=>null;
export function useState(initial){const i=e.cursor++;if(!(i in e.slots))e.slots[i]=typeof initial==='function'?initial():initial;return [e.slots[i],next=>{e.slots[i]=typeof next==='function'?next(e.slots[i]):next}];}
export function useRef(initial){const i=e.cursor++;if(!(i in e.slots))e.slots[i]={current:initial};return e.slots[i];}`);
const contexts = encode(`const e=globalThis.__reportSettingsTest;export const useMasterData=()=>e.master,useYearReferences=()=>{},useTeachers=()=>({teachers:e.teachers}),usePreviewSession=()=>({user:e.user});`);
let provider = await readFile(path.join(root, "modules/report-settings/controllers/ReportSettingsProvider.jsx"), "utf8");
provider = provider.replace('from "react"', `from ${JSON.stringify(hooks)}`);
for (const match of [...provider.matchAll(/from\s+"([@.][^"]+)"/g)]) {
  const mock = ["@/modules/master", "@/modules/teachers/context", "@/modules/auth/context"].includes(match[1]);
  let file = match[1].startsWith("@/") ? path.join(root, match[1].slice(2)) : path.resolve(root, "modules/report-settings/controllers", match[1]);
  if (!path.extname(file)) file += ".js";
  provider = provider.replace(match[0], `from ${JSON.stringify(mock ? contexts : await load(file))}`);
}
provider = provider.replace(/return <Context.Provider value=\{\{([^]+?)\}\}>\{children\}<\/Context.Provider>;/, "return {$1};");
const { ReportSettingsProvider } = await import(encode(provider));
const render = () => { env.cursor = 0; return ReportSettingsProvider({ children: null }); };
let store = render(), oldToken = store.token();
assert.equal(store.saveSchool(oldToken, { ...store.form, namaMadrasah: "Tersimpan" }), "");
assert.equal(store.readForm().namaMadrasah, "Tersimpan");
assert.match(store.saveSchool(oldToken, form), /berubah/);
store = render(); const before = store.state;
assert.match(store.saveSchool(store.token(), { ...store.form, npsn: "1" }), /8 digit/); assert.equal(store.state, before);
const target = { yearId: "y2", semester: "Genap" };
assert.match(store.saveSchool(store.token(), { ...store.form, namaMadrasah: "" }, target), /wajib/);
assert.equal(env.master.activeYearId, "y1"); assert.equal(store.state, before);
assert.match(store.saveSchool(store.token(), store.form, { ...target, yearId: "missing" }), /Tahun ajaran/);
assert.match(store.saveSchool(store.token(), store.form, { ...target, semester: "Ketiga" }), /semester/);
env.periodError = "Periode berubah";
assert.match(store.saveSchool(store.token(), store.form, target), /Periode berubah/); assert.equal(store.state, before); assert.equal(env.master.activeYearId, "y1");
env.periodError = "";
assert.equal(store.saveSchool(store.token(), { ...store.readForm(target), tglRaport: "20 Februari 2028" }, target), "");
assert.equal(env.master.activeYearId, "y2"); assert.equal(env.master.activeSemester, "Genap"); store = render();
assert.equal(store.readForm().tglRaport, "20 Februari 2028");
assert.equal(store.readForm({ yearId: "y1", semester: "Ganjil" }).tglRaport, "");
env.master.saveAcademicPeriod({ yearId: "y1", semester: "Ganjil" }, env.master.academicPeriod.revision); store = render();
const reportToken = store.reportToken(context);
env.master.assignments = [{ ...assignments[0], teacherId: 2 }]; store = render(); assert.notEqual(store.reportToken(context), reportToken);
env.user = { id: "wali", role: "wali_kelas", teacherId: 1 }; store = render();
assert.match(store.saveSchool(store.token(), form), /Admin/); assert.match(store.saveWali(store.token(), { nipy: "1", signature: "" }), /Belum ada penugasan/);
env.master.assignments = assignments; store = render();
assert.equal(store.saveWali(store.token(), { nipy: "KHUSUS-WALI", signature: "" }), "");
assert.equal(store.readWaliForm().nipy, "KHUSUS-WALI");
env.teachers[0].active = false; store = render(); assert.notEqual(store.saveWali(store.token(), { nipy: "BLOKIR", signature: "" }), "");
env.user = { id: "siswa", role: "siswa" }; store = render(); assert.notEqual(store.saveWali(store.token(), { nipy: "BLOKIR", signature: "" }), "");
console.log("Pengaturan Raport: field/image validation, per-period state, WIB deadline, zero grades, required support, signature ownership, real provider role/scope/stale guards and read-after-save passed.");
