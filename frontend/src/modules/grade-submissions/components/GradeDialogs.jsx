import FormDialog from "@/components/ui/FormDialog";
import StaticField from "@/components/ui/StaticField";
import ClearableInput from "@/components/ui/ClearableInput";
import GradeTable from "./GradeTable";
import { GRADE_COLUMNS } from "../models/grades";

export default function GradeDialogs({ state }) {
  const { dialog } = state; if (!dialog) return null;
  const { row, kind } = dialog, detail = kind === "detail";
  const title = { quick: "Isi Nilai Cepat", import: "Impor DKN", send: "Kirim Nilai", detail: "Detail Setoran" }[kind];
  return <FormDialog title={title} className={detail ? "grade-detail-dialog" : ""} onClose={state.close} closeDisabled={state.busy} footer={<>
    <button type="button" onClick={state.close} disabled={state.busy}>{detail ? "Tutup" : "Batal"}</button>
    {!detail && <button type="button" className="data-primary" disabled={state.busy} onClick={state.confirm}>{kind === "send" ? "Kirim" : "Terapkan"}</button>}
  </>}>
    <div className="data-editor">
      {detail && row.assignments ? <>
        <div className="data-form-grid"><StaticField label="Kode Guru" value={row.teacherCode || "—"} /><StaticField label="Nama Guru" value={row.teacherName} /></div>
        <div className="data-table-scroll" role="region" aria-label="Daftar penugasan guru" tabIndex={0}><table className="data-table grade-monitor-table"><thead><tr><th scope="col">No</th><th scope="col">Kelas</th><th scope="col">Mata Pelajaran</th><th scope="col">Status</th></tr></thead><tbody>{row.assignments.map((item, i) => <tr key={item.key}><td>{i + 1}</td><td>{item.className}</td><td>{item.subjectName}</td><td><span className={`grade-status ${item.status === "Sudah mengirim" ? "is-sent" : ""}`}>{item.status}</span></td></tr>)}</tbody></table></div>
      </> : <><div className="data-form-grid"><StaticField label="Kelas / Mata Pelajaran" value={`${row.className} · ${row.subjectName}`} /><StaticField label="Periode" value={`${row.year} · ${row.semester}`} /></div>
      {detail ? <><StaticField label="Kode Guru" value={row.teacherCode || "—"} /><StaticField label="Guru" value={row.teacherName} /><GradeTable students={row.context.roster} values={row.context.entry.values} /></>
        : kind === "quick" ? <div className="data-form-grid">
          <label>Kolom Nilai<select aria-label="Kolom nilai cepat" value={state.quickColumn} onChange={event => state.setQuickColumn(event.target.value)}>{GRADE_COLUMNS.map(column => <option key={column.key} value={column.key}>{column.label}</option>)}</select></label>
          <label>Nilai<ClearableInput aria-label="Isi nilai cepat" inputMode="decimal" maxLength={6} value={state.quickValue} onValueChange={state.setQuickValue} /></label>
          <p className="data-note">Diterapkan ke seluruh {row.context.roster.length} siswa pada kelas ini, termasuk halaman lain. Nilai lama pada kolom tujuan akan diganti.</p>
        </div> : kind === "import" ? <><label>Excel DKN<input type="file" accept=".xlsx" disabled={state.busy} aria-label="Excel DKN" onChange={event => { state.read(event.target.files[0]); event.target.value = ""; }} /></label>
          <p className="data-note">Gunakan Template DKN dari toolbar. Tahun, semester, penugasan, NIS dan nama diperiksa sebelum nilai diterapkan. {state.busy ? "Membaca Excel…" : state.imported ? `${Object.keys(state.imported).length} siswa valid. Klik Terapkan, lalu Simpan Draft atau Kirim Nilai.` : "Belum ada Excel yang diperiksa."}</p>
        </> : <p className="data-note">Kirim nilai seluruh {row.context.roster.length} siswa? STS wajib diisi; UH boleh kosong. Rata-rata dibulatkan dari STS dan UH yang terisi. Setoran diteruskan ke Leger Nilai dalam sesi pratinjau yang sama; belum dikirim ke server.</p>}
      </>}
    </div>
  </FormDialog>;
}
