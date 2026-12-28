import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const root = fileURLToPath(new URL("../src/", import.meta.url)), cache = new Map();
const require = createRequire(new URL("../package.json", import.meta.url));
async function loadURL(file) {
  if (cache.has(file)) return cache.get(file);
  let source = await readFile(file, "utf8");
  for (const match of [...source.matchAll(/from\s+"([@.][^"]+)"/g)]) {
    let target = match[1].startsWith("@/") ? path.join(root, match[1].slice(2)) : path.resolve(path.dirname(file), match[1]);
    if (!path.extname(target)) target += ".js";
    source = source.replace(match[0], `from ${JSON.stringify(await loadURL(target))}`);
  }
  source = source.replace('import("exceljs")', `import(${JSON.stringify(pathToFileURL(require.resolve("exceljs")).href)})`);
  const url = `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
  cache.set(file, url); return url;
}
const load = async file => import(await loadURL(path.join(root, file)));
const attendance = await load("modules/students/models/studentAttendance.js");
const students = await load("modules/students/models/students.js");
const alumni = await load("modules/students/models/studentAlumni.js");
const { writeStudentWorkbook, readStudentWorkbook } = await load("modules/students/models/studentWorkbook.js");
const { writeAlumniWorkbook } = await load("modules/students/models/alumniWorkbook.js");
const { newWorkbook } = await load("utils/workbook.js");
const rows = [{ id: "10", nama: "A", no_absen: "10" }, { id: "2", nama: "Z", no_absen: "2" }, { id: "empty", nama: "A" }, { id: "1", nama: "B", no_absen: "1" }];
const copy = structuredClone(rows);
assert.deepEqual(attendance.sortStudentRows(rows).map(row => row.id), ["1", "2", "10", "empty"]);
assert.deepEqual(attendance.sortStudentRows(rows, "absen-desc").map(row => row.id), ["10", "2", "1", "empty"]);
assert.deepEqual(rows, copy, "Sorting must not modify source state");
assert.equal(attendance.attendanceDisplay({ no_absen: "002" }), 2);
assert.equal(attendance.attendanceDisplay({}), "—");
assert.equal(attendance.attendanceNumber({ no_absen: "0" }), null);
const filtered = attendance.sortStudentRows(rows).filter(row => row.id === "10");
assert.equal(attendance.attendanceDisplay(filtered[0]), 10, "Filter must not renumber a student");
const fieldRules = students.createStudentFieldRules(), example = { ...students.createStudentExamples()[4], no_absen: "10" };
assert.equal(fieldRules.no_absen, false);
const master = { classes: Array.from({ length: 6 }, (_, i) => ({ id: `class-${i + 1}`, name: ["VII A", "VII B", "VIII A", "VIII B", "IX A", "IX B"][i] })), years: [{ name: "2026/2027" }], activeYear: { name: "2026/2027" }, fieldRules };
assert.equal(students.validateStudent(example, [], master), null);
for (const value of ["0", "-1", "2.5", "abc", "10000"]) assert.equal(students.validateStudent({ ...example, no_absen: value }, [], master).key, "no_absen");
assert.equal(students.validateStudent({ ...example, no_absen: "" }, [], master), null);
assert.equal(students.validateStudent({ ...example, no_absen: "" }, [], { ...master, fieldRules: { ...fieldRules, no_absen: true } }).key, "no_absen");
const plan = alumni.planGraduation([example], master, { classId: example.classId, year: "2026/2027", ids: [example.id] }, "Admin", new Date("2026-12-27T02:00:00Z"));
assert.equal(plan.updates[0].no_absen, "10"); assert.equal(plan.updates[0].id, example.id);
const graduates = rows.map(row => ({ ...row, graduation: { year: "2026/2027", className: "IX A", at: "2026-12-27T02:00:00Z" } }));
assert.deepEqual(alumni.filterAlumni(graduates, {}).map(row => row.id), ["1", "2", "10", "empty"]);
const buffer = await writeStudentWorkbook([example], master);
const file = { name: "SISWA.xlsx", size: buffer.byteLength, arrayBuffer: async () => buffer };
const imported = await readStudentWorkbook(file, master);
assert.equal(imported[0].no_absen, "10");
const report = await newWorkbook(); await report.xlsx.load(await writeAlumniWorkbook(alumni.filterAlumni(graduates, {}), "Semua alumni"));
const sheet = report.getWorksheet("Alumni");
assert.equal(sheet.getCell("B3").value, "No. Absen");
assert.deepEqual([4, 5, 6, 7].map(row => sheet.getCell(`B${row}`).value), [1, 2, 10, "—"]);
assert.equal(sheet.getColumn(3).numFmt, "@"); assert.equal(sheet.getColumn(4).numFmt, "@");
assert.equal(sheet.autoFilter, "A3:I3");
console.log("Student attendance: numeric sorting, missing values last, stable filtered numbers, fieldRules/validation, graduation identity and Excel exports passed.");
