import FormDialog from "@/components/ui/FormDialog";
import InfoHint from "@/components/ui/InfoHint";
import StaticField from "@/components/ui/StaticField";
import { studentDisplayName } from "../models/studentAccounts";

export default function StudentGraduationDialog({ state }) {
  if (!state.draft) return null;
  const { draft } = state, klass = state.classes.find(row => row.id === draft.classId);
  if (state.confirming) return <FormDialog title="Konfirmasi Kelulusan" onClose={state.back} footer={<><button type="button" onClick={state.back}>Batal</button><button type="button" className="data-primary" onClick={state.save}>Tetapkan Alumni</button></>}>
    <p className="data-note">Tetapkan <strong>{draft.ids.length} siswa</strong> kelas <strong>{klass?.name}</strong> sebagai <strong>Alumni {draft.year}</strong>?</p>
    <p className="data-note">Biodata dan hubungan arsip tetap memakai siswa yang sama. Siswa yang tidak dicentang tetap aktif; tahun ajaran aktif tidak berubah.</p>
  </FormDialog>;
  const checked = state.ready.length > 0 && state.ready.every(row => draft.ids.includes(row.id));
  return <FormDialog title="Tetapkan Alumni" className="student-graduation-dialog" onClose={state.close} footer={<><span className="student-graduation-count">{draft.ids.length} siswa dipilih</span><button type="button" onClick={state.close}>Batal</button><button type="button" className="data-primary" onClick={state.review}>Lanjutkan</button></>}>
    <div className="data-form-grid data-editor"><label>Kelas Asal<select aria-label="Kelas asal kelulusan" value={draft.classId} onChange={event => state.chooseClass(event.target.value)}><option value="">Pilih kelas 9</option>{state.classes.map(row => <option key={row.id} value={row.id}>{row.name}</option>)}</select></label>
      <div className="student-graduation-year"><StaticField label="Tahun Kelulusan" value={draft.year} /><InfoHint label="Informasi kelulusan" title="Penetapan alumni"><p>Siswa aktif dicentang otomatis. Hapus centang pada siswa yang belum lulus. Penetapan mengikuti tahun aktif dan hanya berlaku untuk kelas 9.</p><p>Biodata dan arsip tetap tersimpan. Ini pratinjau frontend, belum transaksi atau idempotensi backend.</p></InfoHint></div>
    </div>
    <div className="data-table-scroll student-graduation-list" role="region" aria-label="Siswa calon alumni" tabIndex={0}><table className="data-table"><thead><tr><th scope="col"><input type="checkbox" aria-label="Pilih semua calon alumni" checked={checked} ref={node => { if (node) node.indeterminate = !checked && draft.ids.length > 0; }} onChange={event => state.selectAll(event.target.checked)} /></th><th scope="col">NIS</th><th scope="col">Nama Siswa</th><th scope="col">Status</th></tr></thead>
      <tbody>{state.candidates.map(row => { const done = Boolean(row.graduation) || row.status === "Lulus"; return <tr key={row.id} className={draft.ids.includes(row.id) ? "is-selected" : ""}><td><input type="checkbox" aria-label={`Tetapkan alumni ${studentDisplayName(row)}`} disabled={done} checked={draft.ids.includes(row.id)} onChange={event => state.select(row.id, event.target.checked)} /></td><td>{row.nis || "—"}</td><td>{studentDisplayName(row)}</td><td>{done ? "Alumni" : "Belum diproses"}</td></tr>; })}{!state.candidates.length && <tr><td colSpan={4}>{draft.classId ? "Tidak ada siswa aktif pada kelas ini." : "Pilih kelas asal terlebih dahulu."}</td></tr>}</tbody></table></div>
  </FormDialog>;
}
