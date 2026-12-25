export const assignmentClassKey = value => String(value || "").trim().toLowerCase().replace(/[\s/._-]+/g, "").replace(/^viii/, "8").replace(/^vii/, "7").replace(/^ix/, "9");

export function assignmentClassParts(name) {
  const match = assignmentClassKey(name).match(/^(7|8|9)(.*)$/);
  return { grade: match?.[1] || "", section: match?.[2]?.toUpperCase() || "" };
}

export function upsertAssignmentRows(rows, draft) {
  const teacherId = Number(draft.teacherId);
  return [...rows.filter(row => row.year !== draft.year || (row.teacherId !== teacherId && row.className !== draft.className)), { teacherId, year: draft.year, className: draft.className }];
}

export function removeClassAssignmentRows(rows, year, className) {
  return rows.filter(row => row.year !== year || row.className !== className);
}

export function applyAssignmentChanges(rows, year, changes) {
  const touched = new Set(changes.map(row => row.className));
  return [...rows.filter(row => row.year !== year || !touched.has(row.className)),
    ...changes.filter(row => row.teacherId).map(row => ({ year, className: row.className, teacherId: Number(row.teacherId) }))];
}
