import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../src/", import.meta.url)), cache = new Map();
async function loadURL(file) {
  if (cache.has(file)) return cache.get(file);
  let source = await readFile(file, "utf8");
  for (const match of [...source.matchAll(/from\s+"([@.][^"]+)"/g)]) {
    let target = match[1].startsWith("@/") ? path.join(root, match[1].slice(2)) : path.resolve(path.dirname(file), match[1]);
    if (!path.extname(target)) target += ".js";
    source = source.replace(match[0], `from ${JSON.stringify(await loadURL(target))}`);
  }
  const url = `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
  cache.set(file, url); return url;
}
const load = async file => import(await loadURL(path.join(root, file)));
const filters = await load("utils/classFilters.js");
const classes = [{ id: "a", name: "VII A" }, { id: "b", name: "7-B" }, { id: "c", name: "VIII C" }, { id: "d", name: "IX B" }];
assert.deepEqual(filters.classFilterOptions(classes), { grades: ["7", "8", "9"], sections: [] });
assert.deepEqual(filters.classFilterOptions(classes, "7").sections, ["A", "B"]);
assert.deepEqual(filters.classFilterOptions([...classes, "VIII D"], "VIII").sections, ["C", "D"]);
assert.deepEqual(filters.changeClassFilter({ grade: "7", section: "A" }, "grade", "8"), { grade: "8", section: "" });
assert.deepEqual(filters.changeClassFilter({ grade: "8", section: "C" }, "grade", ""), { grade: "", section: "" });
assert.deepEqual(filters.changeClassFilter({ grade: "", section: "" }, "section", "B"), { grade: "", section: "" });
assert.deepEqual(filters.matchingClassIds(classes, { grade: "7", section: "" }), ["a", "b"]);
assert.equal(filters.matchesClassId("b", classes, { grade: "7", section: "B" }), true);
assert.equal(filters.matchesClassId("b", classes, { grade: "8", section: "C" }), false);
assert.equal(filters.matchesClassId("missing", classes, { grade: "7" }), false);
assert.equal(filters.matchesClassId("missing", classes, {}), true, "No active filter must not discard old records");

const { filterWaliRows } = await load("modules/teachers/models/waliKelas.js");
const wali = classes.map(row => ({ ...row, className: row.name, teacher: null }));
assert.equal(filterWaliRows(wali, { query: "", level: "7", section: "B", sort: "" })[0].id, "b");
const { buildSubjectTeacherRows } = await load("modules/subject-teachers/models/subjectTeachers.js");
const teachers = [{ id: 1, nama: "Guru Satu" }, { id: 2, nama: "Guru Dua" }], subjects = [{ id: "m1", name: "Matematika" }, { id: "m2", name: "Bahasa Arab" }], period = { year: "2026/2027", semester: "Ganjil" };
const tasks = [{ teacherId: 1, classId: "a", subjectId: "m1", ...period }, { teacherId: 1, classId: "c", subjectId: "m2", ...period }, { teacherId: 2, classId: "b", subjectId: "m2", ...period }];
const context = { ...period, query: "", status: "", grade: "7", section: "A", subjectId: "m2" };
assert.equal(buildSubjectTeacherRows(teachers, tasks, context, classes, subjects).length, 0, "Class and subject must match the same task");
assert.equal(buildSubjectTeacherRows(teachers, tasks, { ...context, subjectId: "m1" }, classes, subjects)[0].id, 1);
assert.equal(buildSubjectTeacherRows(teachers, tasks, { ...context, section: "" }, classes, subjects)[0].id, 2);

const { filterKleper, kleperFilterSummary } = await load("modules/kleper/models/kleper.js");
const entries = [{ id: "1", nama: "A", nis: "1", letter: "A", entryClass: "VII A", entryYear: "2024/2025", exitClass: "IX B", exitYear: "2026/2027", description: "" }, { id: "2", nama: "B", nis: "2", letter: "B", entryClass: "VIII C", exitClass: "IX B", description: "" }];
const selection = { query: "", entryGrade: "7", entrySection: "A", exitGrade: "9", exitSection: "B" };
assert.deepEqual(filterKleper(entries, selection).map(row => row.id), ["1"]);
assert.match(kleperFilterSummary(selection), /Kelas masuk: 7 A.*Kelas keluar: 9 B/);

const views = ["ledger/views/LedgerView.jsx", "students/views/StudentsView.jsx", "subject-teachers/views/SubjectTeachersView.jsx", "teachers/views/WaliKelasView.jsx", "grade-submissions/views/GradeSubmissionsView.jsx", "student-files/views/StudentFilesView.jsx", "student-reports/views/SemesterReportsView.jsx", "diplomas/views/DiplomasView.jsx", "skl/views/SklView.jsx", "kleper/views/KleperView.jsx"];
for (const view of views) assert.ok((await readFile(path.join(root, "modules", view), "utf8")).includes("<ClassSectionFilters"), `Missing shared filter: ${view}`);
console.log("Class filters: available options, Roman/numeric names, dependent reset, ID matching, Wali, task-pair matching, historical Kleper and all ten shared views passed.");
