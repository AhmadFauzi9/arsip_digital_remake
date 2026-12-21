import RowActionMenu from "@/components/ui/RowActionMenu";
import CoordinatorTeacher from "./CoordinatorTeacher";

export default function CoordinatorTable({ state }) {
  return <div className="data-table-scroll" role="region" aria-label="Tabel koordinator" tabIndex={0}>
    <table className="data-table coordinator-table" aria-label="Daftar koordinator">
      <thead><tr><th scope="col"><input type="checkbox" aria-label="Pilih semua jabatan di halaman ini" checked={state.checkedPage} disabled={!state.shown.length} ref={node => { if (node) node.indeterminate = !state.checkedPage && state.shown.some(row => state.selected.includes(row.id)); }} onChange={state.togglePage} /></th>
        {["No", "Jabatan Koordinator", "Guru yang Ditugaskan", "Aksi"].map(label => <th key={label} scope="col">{label}</th>)}
      </tr></thead>
      <tbody>{state.shown.map((row, index) => <tr key={row.id} className={state.selected.includes(row.id) ? "is-selected" : ""}>
        <td><input type="checkbox" aria-label={"Pilih jabatan " + row.jabatan} checked={state.selected.includes(row.id)} onChange={() => state.toggle(row.id)} /></td>
        <td>{state.start + index + 1}</td><td className="coordinator-role">{row.jabatan}</td>
        <td className="coordinator-member-cell">{row.assigned ? <div className="coordinator-members-summary">
          <CoordinatorTeacher teacher={row.teachers[0]} compact />
          {row.teachers.length > 1 && <button type="button" className="coordinator-more" aria-label={"Lihat semua " + row.teachers.length + " guru untuk " + row.jabatan} data-ui-tooltip="Lihat semua guru" onClick={() => state.openMembers(row)}>+{row.teachers.length - 1} guru</button>}
        </div> : <span className="coordinator-unassigned">Belum ditugaskan</span>}</td>
        <td><RowActionMenu label={"Aksi koordinator " + row.jabatan} items={[
          { label: "Edit", icon: "pen-to-square", onSelect: () => state.openForm(row) },
          { label: "Hapus", icon: "trash-can", danger: true, onSelect: () => state.openRemove([row]) },
        ]} /></td>
      </tr>)}{!state.shown.length && <tr><td colSpan={5} className="coordinator-empty">Tidak ada jabatan sesuai filter.</td></tr>}</tbody>
    </table>
  </div>;
}
