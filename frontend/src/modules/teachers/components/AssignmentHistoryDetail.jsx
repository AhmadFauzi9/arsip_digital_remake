import FormDialog from "@/components/ui/FormDialog";
import StaticField from "@/components/ui/StaticField";

export default function AssignmentHistoryDetail({ row, onClose }) {
  return <FormDialog title="Detail Penugasan" subtitle={`${row.teacher.nama} · ${row.year}`} onClose={onClose} footer={<button type="button" onClick={onClose}>Tutup</button>}>
    <div className="assignment-history-detail">
      <StaticField label="NIP / NIY" value={row.teacher.nip_niy} />
      <StaticField label="Wali Kelas" value={row.wali.join(", ")} />
      <StaticField label="Jabatan / Koordinator" value={row.roles.length ? <ul>{row.roles.map(name => <li key={name}>{name}</li>)}</ul> : "—"} />
    </div>
  </FormDialog>;
}
