import FormDialog from "@/components/ui/FormDialog";
import InfoHint from "@/components/ui/InfoHint";
import useWaliWorkbookController from "../controllers/useWaliWorkbookController";

export default function WaliWorkbookDialog({ state }) {
  const excel = useWaliWorkbookController(state), importing = state.dialog.kind === "import";
  const count = state.selectedRows.length || state.filtered.length;
  return <FormDialog title={importing ? "Impor Penugasan Wali Kelas" : "Ekspor Penugasan Wali Kelas"} onClose={state.closeDialog} closeDisabled={Boolean(excel.busy)} footer={<>
    <button type="button" disabled={Boolean(excel.busy)} onClick={state.closeDialog}>Batal</button>
    <button type="button" className="data-primary" disabled={Boolean(excel.busy) || (importing ? !excel.plan.length || Boolean(excel.invalid) : !count)} onClick={importing ? excel.apply : () => excel.download(false)}>{excel.busy ? "Memproses…" : importing ? "Konfirmasi Impor" : "Unduh Excel"}</button>
  </>}>
    <div className="wali-dialog-context"><span>Tahun {state.year}</span><InfoHint label="Informasi Excel wali kelas" title={importing ? "Impor penugasan" : "Ekspor penugasan"}><p>{importing ? "Isi Kelas, Tahun Ajaran dan Kode Guru dari Daftar Guru (file lama dengan Username tetap diterima). Maksimal 100 baris, file .xlsx 2 MB. Wali berbeda tidak ditimpa; gunakan Edit. Seluruh baris harus valid." : "Kolom ekspor mengikuti SI-MATSAMA: Kelas, Tahun Ajaran, Kode Guru, Nama Wali Kelas, No. Telepon, Username dan Password. Sandi hanya data contoh dari frontend."}</p><p>Perubahan sementara di memori; belum tersimpan di server.</p></InfoHint></div>
    {importing ? <>
      <div className="teacher-import-tools"><button type="button" className="data-secondary" disabled={Boolean(excel.busy)} onClick={() => excel.download(true)}>Unduh Template Excel</button></div>
      <label className="wali-file-label">Pilih File Excel<input type="file" accept=".xlsx" aria-label="Pilih File Excel Wali Kelas" disabled={Boolean(excel.busy)} onChange={event => excel.readFile(event.target.files?.[0])} /></label>
      {excel.filename && <p className="data-note" role="status">{excel.busy === "read" ? "Membaca file…" : `${excel.plan.length} baris · ${excel.plan.length - excel.invalid} valid · ${excel.invalid} bermasalah`}</p>}
      {Boolean(excel.plan.length) && <div className="data-table-scroll"><table className="data-table wali-import-preview" aria-label="Pratinjau impor wali"><thead><tr><th>Baris</th><th>Kelas / Guru</th><th>Hasil pemeriksaan</th></tr></thead><tbody>{excel.plan.map(row => <tr key={row.rowNumber}><td>{row.rowNumber}</td><td>{row.className}<br />{row.teacher?.nama || row.code || row.username}</td><td>{row.errors.join(" ") || "Valid"}</td></tr>)}</tbody></table></div>}
    </> : <div className="wali-remove"><p>Unduh <strong>{count} kelas</strong> {state.selectedRows.length ? "terpilih" : "sesuai filter"} beserta username dan sandi contoh?</p></div>}
  </FormDialog>;
}
