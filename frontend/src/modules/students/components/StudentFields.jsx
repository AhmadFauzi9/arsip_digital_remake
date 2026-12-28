import ClearableInput from "@/components/ui/ClearableInput";
import StaticField from "@/components/ui/StaticField";
import { STUDENT_PHOTOS, STUDENT_SECTIONS, isStudentFieldRequired } from "../models/students";
import StudentPhoto from "./StudentPhoto";
import { GRADUATION_LOCKED_FIELDS } from "../models/studentAlumni";

export default function StudentFields({ row, section, master, fieldRules, onChange, readOnly = false }) {
  const group = STUDENT_SECTIONS.find(item => item.id === section);
  if (section === "foto") return <div className="student-photo-grid">{STUDENT_PHOTOS.map(item => <StudentPhoto key={item.key} label={item.label} required={!readOnly && isStudentFieldRequired(item.key, fieldRules, row)} file={row[item.key]} onChange={readOnly ? null : value => onChange(item.key, value)} />)}</div>;
  return <div className={readOnly ? "data-detail-grid" : "data-form-grid"}>{group.fields.map(item => {
    const value = row[item.key] || "", options = item.source === "classes" ? master.classes.map(data => ({ value: data.id, label: data.name })) : item.source === "classNames" ? master.classes.map(data => ({ value: data.name, label: data.name })) : item.source === "years" ? master.years.map(data => ({ value: data.name, label: data.name })) : item.options?.map(text => ({ value: text, label: text }));
    const required = isStudentFieldRequired(item.key, fieldRules, row);
    const label = `${item.label}${required ? " *" : ""}`;
    if (readOnly || (row.graduation && GRADUATION_LOCKED_FIELDS.includes(item.key))) return <StaticField key={item.key} className={item.textarea ? "student-full" : ""} label={item.label} value={options ? options.find(option => option.value === value)?.label || value : value} />;
    return <label key={item.key} className={item.textarea ? "student-full" : ""}><span>{label}</span>{options ? <select aria-label={item.label} aria-required={required} value={value} onChange={event => onChange(item.key, event.target.value)}><option value="">Pilih {item.label.toLowerCase()}</option>{options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select>
      : item.textarea ? <ClearableInput as="textarea" aria-label={item.label} aria-required={required} maxLength={2000} value={value} onValueChange={text => onChange(item.key, text)} />
      : <ClearableInput aria-label={item.label} aria-required={required} type={item.type || "text"} min={item.min} max={item.max} maxLength={item.digits || item.maxLength || 150} inputMode={item.digits || item.key === "nis" ? "numeric" : undefined} value={value} onValueChange={text => onChange(item.key, text)} />}</label>;
  })}</div>;
}
