import ClearableInput from "@/components/ui/ClearableInput";
import { useId } from "react";
import FormDialog from "@/components/ui/FormDialog";
import Icon from "@/components/ui/Icon";
import useTeacherExportController from "../controllers/useTeacherExportController";

export default function TeacherExportDialog({ state }) {
  const formId = useId();
  const exporter = useTeacherExportController(state);
  return <FormDialog title="Ekspor Data Guru" onClose={state.closeDialog} closeDisabled={exporter.busy} footer={<>
    <button type="button" disabled={exporter.busy} onClick={state.closeDialog}>Batal</button><button type="submit" form={formId} className="data-primary" disabled={exporter.busy || !exporter.targets.length}><Icon name="file-excel" />{exporter.busy ? "Menyiapkan..." : "Unduh Excel"}</button>
  </>}>
    <form id={formId} className="data-editor" onSubmit={exporter.save}>
      <div className="data-form-grid">
        <label>Data yang diekspor<select aria-label="Data yang diekspor" disabled={exporter.busy} value={exporter.scope} onChange={event => exporter.setScope(event.target.value)}><option value="filtered">Hasil pencarian ({state.filtered.length})</option><option value="selected" disabled={!state.selected.length}>Guru terpilih ({state.selected.length})</option><option value="all">Semua guru ({state.teachers.length})</option></select></label>
        <label>Nama berkas<ClearableInput clearLabel="Nama berkas" required maxLength={80} value={exporter.filename} disabled={exporter.busy} onValueChange={value => exporter.setFilename(value)} /></label>
      </div>
      <label className="teacher-export-password"><input type="checkbox" checked={exporter.includePasswords} disabled={exporter.busy} onChange={event => exporter.setIncludePasswords(event.target.checked)} />Sertakan sandi contoh</label>
      <p className="data-note" role="status">{exporter.targets.length} guru akan diekspor ke berkas .xlsx.</p>
      <div className="data-table-scroll"><table className="data-table teacher-preview-table teacher-export-table"><thead><tr><th>Nama</th><th>NIP / NIY</th><th>Username contoh</th></tr></thead><tbody>{exporter.targets.slice(0, 5).map(teacher => <tr key={teacher.id}><td>{teacher.nama}</td><td>{teacher.nip_niy || "—"}</td><td>{teacher.username}</td></tr>)}</tbody></table></div>
      {exporter.targets.length > 5 && <p className="data-note">Pratinjau menampilkan 5 dari {exporter.targets.length} guru.</p>}
      <p className="data-note">File dibuat langsung di browser dari data contoh yang sedang ditampilkan.</p>
    </form>
  </FormDialog>;
}
