import { assignmentClassParts } from "./assignments";

export const classFilterGrade = value => assignmentClassParts(value).grade;
const className = row => typeof row === "string" ? row : row?.name || row?.className || "";

export function classFilterOptions(classes, grade = "") {
  const selected = classFilterGrade(grade), parts = classes.map(row => assignmentClassParts(className(row)));
  return {
    grades: [...new Set(parts.map(row => row.grade).filter(Boolean))].sort((a, b) => Number(a) - Number(b)),
    sections: selected ? [...new Set(parts.filter(row => row.grade === selected).map(row => row.section).filter(Boolean))].sort((a, b) => a.localeCompare(b, "id-ID", { numeric: true })) : [],
  };
}

export function changeClassFilter(current, key, value) {
  return key === "grade" ? { grade: classFilterGrade(value), section: "" } : { grade: classFilterGrade(current.grade), section: current.grade ? value : "" };
}

export function matchesClassFilter(name, { grade = "", section = "" } = {}) {
  const parts = assignmentClassParts(name), selected = classFilterGrade(grade);
  return (!selected || parts.grade === selected) && (!selected || !section || parts.section === section);
}

export const matchesClassId = (id, classes, filter) => matchesClassFilter(classes.find(row => row.id === id)?.name, filter);
export const matchingClassIds = (classes, filter) => classes.filter(row => matchesClassFilter(row.name, filter)).map(row => row.id);
