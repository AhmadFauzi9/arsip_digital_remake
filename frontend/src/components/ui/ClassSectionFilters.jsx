"use client";
import FilterSelect from "./FilterSelect";
import { changeClassFilter, classFilterGrade, classFilterOptions } from "@/utils/classFilters";

// Render sibling controls so DataToolbar retains its two-column/mobile layout.
export default function ClassSectionFilters({ classes, grade = "", section = "", onChange, context = "", disabled = false }) {
  const { grades, sections } = classFilterOptions(classes, grade), suffix = context ? ` ${context}` : "";
  return <>
    <FilterSelect className="data-filter-short" aria-label={`Kelas${suffix}`} value={classFilterGrade(grade)} disabled={disabled} onChange={event => onChange(changeClassFilter({ grade, section }, "grade", event.target.value))}>
      <option value="">Kelas{suffix}</option>{grades.map(value => <option key={value} value={value}>{value}</option>)}
    </FilterSelect>
    <FilterSelect className="data-filter-short" aria-label={`Bagian${suffix}`} value={classFilterGrade(grade) ? section : ""} disabled={disabled || !classFilterGrade(grade)} onChange={event => onChange(changeClassFilter({ grade, section }, "section", event.target.value))}>
      <option value="">Bagian{suffix}</option>{sections.map(value => <option key={value} value={value}>{value}</option>)}
    </FilterSelect>
  </>;
}

ClassSectionFilters.filterControlCount = 2;
