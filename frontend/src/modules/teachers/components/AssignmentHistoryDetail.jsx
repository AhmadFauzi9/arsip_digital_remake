import FormDialog from "@/components/ui/FormDialog";
import StaticField from "@/components/ui/StaticField";
import { ASSIGNMENT_HISTORY_STATUSES, assignmentHistoryDate, assignmentPeriodStatus, assignmentKindLabel } from "../models/teacherAssignmentHistory";

export default function AssignmentHistoryDetail({ row, onClose }) {
  return <FormDialog title="Detail Penugasan" className="assignment-history-dialog" subtitle={`${row.teacher.nama} · ${row.year}`} onClose={onClose} footer={<button type="button" onClick={onClose}>Tutup</button>}>
    <div className="assignment-history-detail">
      <StaticField label="Kode Guru" value={row.teacher.kode_guru || "—"} /><StaticField label="NIP / NIY" value={row.teacher.nip_niy} />
      <StaticField label="Status Penugasan" value={ASSIGNMENT_HISTORY_STATUSES[row.status]} />
    </div>
    <div className="data-table-scroll assignment-history-periods" role="region" aria-label="Periode penugasan" tabIndex={0}><table className="data-table"><thead><tr>{["Jenis", "Penugasan", "Status", "Mulai Dicatat", "Diakhiri", "Keterangan", "Oleh"].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead><tbody>{row.records.map(record => <tr key={record.id}><td>{assignmentKindLabel(record.kind)}</td><td>{record.label}</td><td>{assignmentPeriodStatus(record)}</td><td>{assignmentHistoryDate(record.startedAt)}</td><td>{assignmentHistoryDate(record.endedAt)}</td><td>{record.endReason || "—"}</td><td>{record.endedBy || record.startedBy || "—"}</td></tr>)}</tbody></table></div>
    <p className="data-note">Waktu menunjukkan pencatatan perubahan pada pratinjau (WIB), bukan tanggal SK. Tanggal awal data contoh lama tidak tersedia. Status Aktif berlaku pada tahun ajaran yang ditampilkan, bukan status akun/kepegawaian atau bukti masih bertugas pada tahun aktif aplikasi.</p>
  </FormDialog>;
}
