import ClearableInput from "@/components/ui/ClearableInput";
import { GRADE_COLUMNS, GRADE_HEADERS, gradeAverage, gradeStudentSex, PREVIEW_KKM, scoreValue } from "../models/grades";

export default function GradeTable({ students, values, start = 0, onChange, disabled = false }) {
  return <div className="data-table-scroll" role="region" aria-label="Tabel nilai siswa" tabIndex={0}><table className="data-table grade-entry-table">
    <thead><tr>{GRADE_HEADERS.map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
    <tbody>{students.map((student, index) => {
      const scores = values[student.id] || {}, average = gradeAverage(scores);
      return <tr key={student.id}><td>{start + index + 1}</td><td>{student.nis}</td><td>{student.nama}</td><td>{gradeStudentSex(student)}</td>
        {GRADE_COLUMNS.map(column => <td key={column.key}>{onChange ? <ClearableInput className={`grade-score-input${column.key === "sts" && average !== null && average < PREVIEW_KKM ? " is-below-kkm" : ""}`} aria-label={`${column.label} ${student.nama}`} aria-invalid={Number.isNaN(scoreValue(scores[column.key])) || undefined} inputMode="decimal" maxLength={6} value={scores[column.key] ?? ""} disabled={disabled} onValueChange={value => onChange(student.id, column.key, value)} /> : scores[column.key] ?? "—"}</td>)}
        <td>{average ?? "—"}</td><td>{average === null ? "—" : <span className={`grade-status ${average >= PREVIEW_KKM ? "is-sent" : "is-review"}`}>{average >= PREVIEW_KKM ? "Tercapai" : "Perlu Bimbingan"}</span>}</td>
      </tr>;
    })}{!students.length && <tr><td colSpan={GRADE_HEADERS.length}>Belum ada siswa aktif pada kelas ini.</td></tr>}</tbody>
  </table></div>;
}
