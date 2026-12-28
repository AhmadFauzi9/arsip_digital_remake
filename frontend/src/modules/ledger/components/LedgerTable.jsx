import RowActionMenu from "@/components/ui/RowActionMenu";
import { gradeStudentSex, PREVIEW_KKM } from "../../grade-submissions/models/grades";
import { LEDGER_CONDUCT, LEDGER_SUPPORT } from "../models/ledger";
import LedgerCell from "./LedgerCell";

const IDENTITY_COLUMNS = [{ label: "No", width: 32 }, { label: "NIS", width: 68 }, { label: "Nama Siswa", width: 190, flexible: true }, { label: "L/P", width: 32 }, { label: "Kelas", width: 44 }];
const RESULT_COLUMNS = [{ label: "Jumlah", width: 56 }, { label: "Rata-rata", width: 64 }, { label: "Rank", width: 44 }];
const SUBJECT_WIDTH = 44, ACTION_WIDTH = 42;
function CellText({ children, tooltip }) { return <span className="ledger-cell-text" data-tooltip={tooltip || undefined}>{children}</span>; }

export default function LedgerTable({ state: s }) {
  const c = s.context, scores = s.tab === "nilai", disabled = Boolean(s.issue || c.state.locked);
  const valueColumns = scores ? [...c.subjects.map(subject => ({ key: subject.id, width: SUBJECT_WIDTH })), ...RESULT_COLUMNS] : LEDGER_SUPPORT;
  const minWidth = [...IDENTITY_COLUMNS, ...valueColumns].reduce((sum, column) => sum + column.width, ACTION_WIDTH);
  return <div className="data-table-scroll ledger-scroll" role="region" aria-label="Tabel Leger Interaktif" tabIndex={0}><table className={`data-table ledger-table ${scores ? "ledger-table-scores" : "ledger-table-support"}`} style={{ "--ledger-min-width": `${minWidth}px` }}>
    <colgroup>{IDENTITY_COLUMNS.map(column => <col key={column.label} style={column.flexible ? undefined : { width: column.width }} />)}{valueColumns.map(column => <col key={column.key || column.label} style={{ width: column.width }} />)}<col style={{ width: ACTION_WIDTH }} /></colgroup>
    <thead><tr>{IDENTITY_COLUMNS.map(({ label }, i) => <th rowSpan={2} scope="col" key={label} className={`ledger-identity-${i}`}><span className="ledger-header-text">{label}</span></th>)}
      {scores ? <>{c.subjects.length > 0 && <th colSpan={c.subjects.length} scope="colgroup"><span className="ledger-header-text">Nilai Setiap Mata Pelajaran (Skala 0–100)</span></th>}{RESULT_COLUMNS.map(({ label }) => <th key={label} rowSpan={2} scope="col" className="ledger-result-heading"><span className="ledger-header-text">{label}</span></th>)}</> : <><th colSpan={2} scope="colgroup"><span className="ledger-header-text">Kegiatan Peng. Diri</span></th><th colSpan={3} scope="colgroup"><span className="ledger-header-text">Akhlak & Kepribadian</span></th><th colSpan={3} scope="colgroup"><span className="ledger-header-text">Absensi (Hari)</span></th><th scope="colgroup"><span className="ledger-header-text">Catatan Wali Kelas</span></th></>}
      <th rowSpan={2} scope="col" className="ledger-action"><span className="ledger-header-text">Aksi</span></th></tr><tr>
      {scores ? c.subjects.map(subject => <th scope="col" key={subject.id} className="ledger-subject"><span data-tooltip={subject.name}>{subject.code || subject.name}</span></th>) : LEDGER_SUPPORT.map(field => <th scope="col" key={field.key}><span className="ledger-header-text">{field.label}</span></th>)}
    </tr></thead><tbody>{s.shown.map((row, index) => <tr key={row.id}>
      <td className="ledger-identity-0"><CellText>{s.start + index + 1}</CellText></td><td className="ledger-identity-1"><CellText tooltip={row.nis}>{row.nis}</CellText></td><td className="ledger-identity-2"><CellText tooltip={row.nama}>{row.ranking && row.ranking <= 3 && <span className="ledger-rank-mark" aria-label={`Peringkat ${row.ranking}`}>★ </span>}{row.nama}</CellText></td><td><CellText>{gradeStudentSex(row)}</CellText></td><td><CellText tooltip={c.klass?.name}>{c.klass?.name}</CellText></td>
      {scores ? <>{c.subjects.map(subject => <td key={subject.id} className={`ledger-value ${row.cells[subject.id].value !== null && row.cells[subject.id].value < PREVIEW_KKM ? "ledger-below" : ""}`}><LedgerCell label={`${subject.name} - ${row.nama}`} value={row.cells[subject.id].value} disabled={disabled} inputMode="decimal" maxLength={6} placeholder="—" onCommit={value => s.editScore(row.id, subject.id, value)} /></td>)}<td>{row.total ?? "—"}</td><td>{row.average ?? "—"}</td><td><span className={row.ranking && row.ranking <= 3 ? "ledger-rank" : ""}>{row.ranking ?? "—"}</span></td></> : LEDGER_SUPPORT.map(field => <td key={field.key} className={`ledger-support ledger-support-${field.key}`}>
        {field.type === "conduct" ? <select aria-label={`${field.label} ${row.nama}`} value={row.support[field.key] || ""} disabled={disabled} onChange={event => s.editSupport(row.id, field.key, event.target.value)}><option value="">Belum diisi</option>{LEDGER_CONDUCT.map(value => <option key={value}>{value}</option>)}</select>
          : <LedgerCell label={`${field.label} ${row.nama}`} value={row.support[field.key]} disabled={disabled} maxLength={field.maxLength} inputMode={field.type === "days" ? "numeric" : "text"} placeholder={field.key === "activity" ? "Pramuka/Banjari..." : field.key === "note" ? "Catatan wali kelas..." : field.type === "predicate" ? "A" : "—"} tooltip={field.type === "text" ? row.support[field.key] : undefined} onCommit={value => s.editSupport(row.id, field.key, field.type === "predicate" ? value.toUpperCase() : value)} />}
      </td>)}
      <td className="ledger-action"><RowActionMenu label={`Aksi leger ${row.nama}`} iconSource="fontawesome" items={[{ label: "Pratinjau Raport", icon: "print", onSelect: () => s.open("report", row) }]} menuWidth={178} /></td>
    </tr>)}{!s.shown.length && <tr><td colSpan={scores ? c.subjects.length + 9 : 15}>{s.issue || "Tidak ada siswa sesuai filter."}</td></tr>}</tbody>
  </table></div>;
}
