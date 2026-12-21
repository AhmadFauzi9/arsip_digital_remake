import Icon from "@/components/ui/Icon";
import ClearableInput from "@/components/ui/ClearableInput";
import MasterRowActions from "./MasterRowActions";

export default function MasterYearsPanel({ state }) {
  return <section className="master-year-panel master-year-layout" aria-label="Master Tahun Ajaran">
    <aside className="master-year-current-card" aria-label="Tahun pelajaran aktif">
      <div className="master-year-current-cover" aria-hidden="true" />
      <div className="master-year-current-body">
        <span className="master-year-current-icon" aria-hidden="true"><Icon src="/icons/event-date-&-time.svg" style={{ width:32, height:32 }} /></span>
        <h2>Tahun Pelajaran Aktif</h2>
        <p className="master-year-current-code" aria-live="polite">{state.activeYear?.name || "Belum dipilih"}</p>
        <dl className="master-year-current-status"><div><dt>Status</dt><dd>{state.activeYear ? "Aktif" : "Belum ditetapkan"}</dd></div></dl>
      </div>
    </aside>
    <div className="master-year-main">
      <header className="master-settings-section-heading"><div><h2>Master Tahun Ajaran</h2><p>Daftar tahun ajaran berlaku untuk semua modul.</p></div></header>
      <form className="master-settings-add-form master-year-add" aria-label="Tambah Tahun Ajaran" onSubmit={state.add}>
        <label>Tahun Mulai<ClearableInput aria-label="Tahun mulai" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} required value={state.createDraft.start} onValueChange={value => state.changeCreate("start", value)} placeholder="Contoh: 2026" /></label>
        <div><span>Format Tahun Ajaran</span><p aria-live="polite">{/^\d{4}$/.test(state.createDraft.start) ? `${Number(state.createDraft.start)}/${Number(state.createDraft.start) + 1}` : "YYYY-YYYY"}</p></div>
        <button type="submit" className="master-settings-primary">Tambah</button>
      </form>
      <p className="master-settings-help">Tahun baru tidak otomatis aktif. Aktivasi tidak memindahkan siswa atau mengubah histori.</p>
      <div className="master-settings-table-wrap">
        <div className="master-settings-table-caption"><h3>Daftar Tahun Ajaran</h3><span>{state.sortedRows.length} Data</span></div>
        <div className="master-settings-table-scroll"><table className="master-settings-table" aria-label="Daftar Tahun Ajaran">
          <thead><tr><th scope="col">No</th><th scope="col">Tahun Ajaran</th><th scope="col">Status</th><th scope="col">Aksi</th></tr></thead>
          <tbody>{state.sortedRows.map((row, index) => <tr key={row.id}>
            <td>{index + 1}</td>
            <td>{state.editingId === row.id ? <form id={`edit-${row.id}`} onSubmit={state.save}>
              <ClearableInput aria-label={`Tahun mulai ${row.name}`} inputMode="numeric" pattern="[0-9]{4}" maxLength={4} required value={state.draft.start} onValueChange={value => state.change("start", value)} />
            </form> : <strong>{row.name}</strong>}</td>
            <td><span className={`master-settings-badge${row.id === state.activeYearId ? " active" : ""}`}>{row.id === state.activeYearId ? "Aktif" : "Tidak aktif"}</span></td>
            <td>{state.editingId === row.id ? <div className="master-settings-row-actions"><button type="submit" form={`edit-${row.id}`} className="master-settings-primary">Simpan</button><button type="button" className="master-settings-control" onClick={state.cancelEdit}>Batal</button></div> : <MasterRowActions state={state} row={row} />}</td>
          </tr>)}</tbody>
        </table></div>
      </div>
    </div>
  </section>;
}
