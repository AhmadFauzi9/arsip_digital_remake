import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

// Load the dependency-free model without changing the Next.js package module type.
const source = await readFile(new URL("../src/utils/academicPeriod.js", import.meta.url), "utf8");
const { initialAcademicPeriod, academicPeriodIssue, changeAcademicPeriod, changeGradeEntry, isGradeEntryOpen, canEnterGrades } = await import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);
const years = [{ id: "year-2026" }, { id: "year-2027" }];
const initial = initialAcademicPeriod();
const initialCopy = structuredClone(initial);
assert.equal(initial.yearId, "year-2027");
assert.equal(canEnterGrades(initial, initial.yearId, "Ganjil"), true);
assert.equal(canEnterGrades(initial, initial.yearId, "Genap"), false);
assert.equal(canEnterGrades(initial, "year-2026", "Ganjil"), false);
for (const draft of [{ yearId: "missing", semester: "Ganjil" }, { yearId: "year-2026", semester: "Semester 3" }]) {
  assert.ok(academicPeriodIssue(initial, years, draft, 0));
}
const next = changeAcademicPeriod(initial, { yearId: "year-2027", semester: "Genap" });
assert.equal(academicPeriodIssue(next, years, { yearId: "year-2026", semester: "Ganjil" }, 0).includes("Periode berubah"), true);
assert.equal(next.revision, 1);
assert.equal(isGradeEntryOpen(next, "year-2027", "Genap"), false, "Activation must not open grade entry");
assert.equal(canEnterGrades(next, initial.yearId, initial.semester), false, "An open historical period is not the active entry period");
const opened = changeGradeEntry(next, true);
assert.equal(canEnterGrades(opened, "year-2027", "Genap"), true);
const returned = changeAcademicPeriod(opened, { yearId: "year-2026", semester: "Ganjil" });
const closed = changeGradeEntry(returned, false);
assert.equal(canEnterGrades(closed, "year-2026", "Ganjil"), false);
assert.equal(isGradeEntryOpen(closed, "year-2027", "Genap"), true, "Closing one pair must preserve the other pair");
assert.equal(canEnterGrades(changeAcademicPeriod(closed, { yearId: "year-2027", semester: "Genap" }), "year-2027", "Genap"), true);
assert.deepEqual(initial, initialCopy, "Transitions must preserve previous state snapshots");
console.log("Academic period: valid/invalid pairs, stale revision, activation, independent statuses and entry guard passed.");
