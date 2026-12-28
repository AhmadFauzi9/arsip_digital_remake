import FormDialog from "@/components/ui/FormDialog";
import InfoHint from "@/components/ui/InfoHint";
import useCoordinatorWorkbook from "../controllers/useCoordinatorWorkbook";

export default function CoordinatorWorkbookDialog({ state }) {
  const excel = useCoordinatorWorkbook(state), importing = state.dialog.kind === "import";
  return <FormDialog title={importing ? "Impor Jabatan" : "Ekspor Jabatan"} onClose={state.closeDialog} closeDisabled={Boolean(excel.busy)} footer={<>
    <button type="button" disabled={Boolean(excel.busy)} onClick={state.closeDialog}>Batal</button>
    <button type="button" className="data-primary" disabled={Boolean(excel.busy) || (importing ? !excel.plan.length || Boolean(excel.invalid) : !excel.targets.length)} onClick={importing ? excel.apply : () => excel.download(false)}>{excel.busy ? "Memproses…" : importing ? "Konfirmasi Impor" : "Unduh Excel"}</button>
  </>}>
    <div className="coordinator-dialog-context"><span>Tahun {state.year}</span><InfoHint label="Informasi Excel Jabatan" title="Penugasan organisasi"><p>Impor memakai Jabatan, Tahun Ajaran dan Kode Guru dari Daftar Guru. File lama dengan Username tetap diterima. Satu jabatan dapat diisi beberapa guru; gunakan satu baris per guru. Maksimal 100 baris dan 2 MB.</p><p>Impor menambahkan penugasan tanpa melepas guru lama. Pasangan guru dan jabatan tidak boleh ganda. Guru nonaktif tidak menerima penugasan baru.</p></InfoHint></div>
    {importing ? <>
      <div className="teacher-import-tools"><button type="button" className="data-secondary" disabled={Boolean(excel.busy)} onClick={() => excel.download(true)}>Unduh Template Excel</button></div>
      <label className="coordinator-file">Pilih File Excel<input aria-label="Pilih File Excel Jabatan" type="file" accept=".xlsx" disabled={Boolean(excel.busy)} onChange={event => excel.read(event.target.files?.[0])} /></label>
      {excel.filename && <p role="status" className="data-note">{excel.busy === "read" ? "Membaca file…" : `${excel.plan.length} baris · ${excel.plan.length - excel.invalid} valid · ${excel.invalid} bermasalah`}</p>}
      {Boolean(excel.plan.length) && <div className="data-table-scroll"><table className="data-table coordinator-import-preview" aria-label="Pratinjau impor jabatan"><thead><tr><th>Baris</th><th>Guru / Jabatan</th><th>Hasil pemeriksaan</th></tr></thead><tbody>{excel.plan.map(row => <tr key={row.rowNumber}><td>{row.rowNumber}</td><td>{row.teacher?.nama || row.draft.code || row.draft.username}<br />{row.draft.jabatan}</td><td>{row.errors.join(" ") || "Valid"}</td></tr>)}</tbody></table></div>}
    </> : <p className="coordinator-confirm">Unduh <strong>{excel.targets.length} jabatan</strong> {state.selectedRows.length ? "terpilih" : "sesuai filter"} pada tahun {state.year}?</p>}
  </FormDialog>;
}
