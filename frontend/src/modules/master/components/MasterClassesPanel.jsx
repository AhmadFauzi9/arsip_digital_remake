import MasterRowActions from "./MasterRowActions";
import { CLASS_LEVELS, CLASS_SECTIONS } from "../models/master";

export default function MasterClassesPanel({ state }) {
  return <div className="master-settings-panel master-settings-classes">
    <section className="master-kelas-panel" aria-label="Master Kelas">
      <header className="mk-heading"><div><h2>Master Kelas</h2><p>Daftar kelas berlaku untuk semua tahun ajaran.</p></div></header>
      <div className="master-class-controls">
        <form className="master-settings-add-form master-class-add" aria-label="Tambah Kelas" onSubmit={state.add}>
          <label>Tingkat<select aria-label="Tingkat kelas baru" value={state.createDraft.level} onChange={event => state.changeCreate("level", event.target.value)}>{CLASS_LEVELS.map((level, index) => <option key={level} value={level}>{index + 7}</option>)}</select></label>
          <label>Bagian<select aria-label="Bagian kelas baru" value={state.createDraft.section} onChange={event => state.changeCreate("section", event.target.value)}>{CLASS_SECTIONS.map(section => <option key={section}>{section}</option>)}</select></label>
          <div><span>Pratinjau</span><p>{state.createDraft.name}</p></div>
          <button type="submit" className="master-settings-primary">Tambah</button>
        </form>
      </div>
      <p className="mk-context">Identitas kelas tetap sama lintas tahun. Penugasan wali dikelola melalui menu Wali Kelas.</p>
      <div className="master-class-grade-grid">{CLASS_LEVELS.map(level => {
        const rows = state.sortedRows.filter(row => row.level === level), grade = CLASS_LEVELS.indexOf(level) + 7;
        return <div className="master-settings-table-wrap" key={level}>
          <div className="master-settings-table-caption"><h3>Tingkat {grade}</h3><span>{rows.length} Kelas</span></div>
          <div className="master-settings-table-scroll"><table className="master-settings-table" aria-label={`Daftar kelas tingkat ${grade}`}>
            <thead><tr><th scope="col">No</th><th scope="col">Kelas</th><th scope="col">Aksi</th></tr></thead>
            <tbody>{rows.map((row, index) => <tr key={row.id}><td>{index + 1}</td><td><strong>{row.name}</strong></td><td><MasterRowActions state={state} row={row} /></td></tr>)}
              {!rows.length && <tr><td colSpan={3}>Belum ada kelas tingkat {grade}.</td></tr>}
            </tbody>
          </table></div>
        </div>;
      })}</div>
    </section>
  </div>;
}
