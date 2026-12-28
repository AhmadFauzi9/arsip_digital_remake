import FormDialog from "@/components/ui/FormDialog";
import Icon from "@/components/ui/Icon";
import useTeacherImportController from "../controllers/useTeacherImportController";

export default function TeacherImportDialog({ state }) {
  const importer = useTeacherImportController(state);
  return <FormDialog title="Impor Data Guru" onClose={state.closeDialog} closeDisabled={Boolean(importer.busy)} footer={<>
    <button type="button" disabled={Boolean(importer.busy)} onClick={state.closeDialog}>Batal</button>
    <button type="button" className="data-primary" disabled={!importer.canApply} onClick={() => state.applyImport(importer.records)}><Icon name="upload" />Impor {importer.plan.length || ""} Guru</button>
  </>}>
    <div className="teacher-import-tools"><p>Isi Data Guru; Penugasan Awal boleh dikosongkan.</p><button type="button" className="data-secondary" disabled={Boolean(importer.busy)} onClick={importer.template}><Icon name="download" source="fontawesome" />{importer.busy === "template" ? "Menyiapkan..." : "Unduh Template"}</button></div>
    <label className="teacher-file-picker ui-focus-shell"><Icon name="file-excel" /><strong>Pilih file Excel</strong><span>.xlsx · maksimal 2 MB / 100 guru</span><input type="file" accept=".xlsx" aria-label="Pilih file Excel" disabled={Boolean(importer.busy)} onChange={event => importer.readFile(event.target.files?.[0])} /></label>
    {importer.busy === "read" && <p className="data-note" role="status">Membaca file...</p>}
    {importer.filename && <p className="data-note teacher-filename">{importer.filename}</p>}
    {importer.plan.length > 0 && <>
      <div className="teacher-import-summary" role="status"><strong>{importer.plan.length - importer.invalid} valid</strong><span>{importer.invalid} bermasalah</span></div>
      <div className="data-table-scroll"><table className="data-table teacher-preview-table"><thead><tr><th>Baris</th><th>Kode Guru</th><th>Nama</th><th>Penugasan Awal</th><th>Hasil pemeriksaan</th></tr></thead><tbody>{importer.plan.map(row => <tr key={row.rowNumber}><td>{row.rowNumber}</td><td>{row.draft.kode_guru || "—"}</td><td>{row.draft.nama || "—"}</td><td>{row.initialAssignments?.length || "—"}</td><td className={row.errors.length ? "teacher-import-error" : "teacher-import-valid"}>{row.errors.join(" ") || "Siap diimpor"}</td></tr>)}</tbody></table></div>
    </>}
    {importer.issue && <p className="teacher-import-error">{importer.issue}</p>}
    <p className="data-note">Kode Guru tersimpan pada identitas guru: 1–16 digit unik, bukan username. Kode yang sama dipakai pada Penugasan Awal. Semua data diperiksa sebelum disimpan bersama. Hasil hanya sementara.</p>
  </FormDialog>;
}
