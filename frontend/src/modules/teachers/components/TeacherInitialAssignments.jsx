import MultiSelectInput from "@/components/ui/MultiSelectInput";
import InfoHint from "@/components/ui/InfoHint";

export default function TeacherInitialAssignments({ state }) {
  const { initialDraft: draft } = state;
  return <div className="teacher-initial-assignments"><details className="teacher-initial-disclosure">
    <summary>Penugasan Awal <span>Opsional</span></summary>
    <div className="teacher-initial-body">
      <div className="data-form-grid">
        <label>Tahun Ajaran<select aria-label="Tahun penugasan awal" value={draft.year} onChange={event => state.changeInitial("year", event.target.value)}><option value="">Pilih tahun ajaran</option>{state.intakeYears.map(year => <option key={year.id} value={year.name}>{year.name}</option>)}</select></label>
        <label>Wali Kelas<select aria-label="Kelas penugasan awal" value={draft.className} onChange={event => state.changeInitial("className", event.target.value)}><option value="">Tanpa penugasan wali</option>{state.initialClassOptions.map(row => <option key={row.id} value={row.name} disabled={row.occupied}>{row.name}{row.occupied ? " — Sudah terisi" : ""}</option>)}</select></label>
      </div>
      <div className="teacher-initial-roles"><span className="ui-field-label">Jabatan / Koordinator</span><MultiSelectInput label="Jabatan atau koordinator awal" placeholder="Tambah jabatan / koordinator..." options={state.intakeRoles.map(role => ({ value: role.id, label: role.jabatan }))} values={draft.roleIds} onChange={value => state.changeInitial("roleIds", value)} /></div>
    </div>
  </details><div className="teacher-initial-info"><InfoHint label="Informasi penugasan awal" title="Penugasan saat menambah guru"><p>Boleh dikosongkan. Pilih tahun, satu kelas wali dan beberapa jabatan/koordinator. Pilihan mengikuti master saat ini. Kelas yang sudah terisi tidak ditimpa.</p><p>Setelah tersimpan, perubahan penugasan dilakukan melalui menu Wali Kelas dan Koordinator. Jabatan yang belum tersedia ditambahkan melalui Tambah Koordinator.</p></InfoHint></div></div>;
}
