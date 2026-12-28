import Icon from "@/components/ui/Icon";
import RowActionMenu from "@/components/ui/RowActionMenu";
import TeacherAccountCells from "./TeacherAccountCells";
import TeacherEmploymentBadge from "./TeacherEmploymentBadge";

export default function TeacherTable({ state }) {
  return <div className="data-table-scroll" role="region" aria-label="Tabel Data Guru" tabIndex={0}>
    <table className="data-table teacher-table">
      <caption className="sr-only">Daftar biodata guru dan akun contoh</caption>
      <thead><tr>
        <th scope="col"><input type="checkbox" aria-label="Pilih semua guru di halaman ini" checked={state.checkedPage} ref={node => { if (node) node.indeterminate = !state.checkedPage && state.shown.some(row => state.selected.includes(row.id)); }} onChange={event => state.selectPage(event.target.checked)} /></th>
        {["No", "Kode Guru", "Nama", "NIP/NIY", "No HP", "Username", "Password", "Status Akun", "Kepegawaian", "Aksi"].map(label => <th scope="col" key={label}>{label}</th>)}
      </tr></thead>
      <tbody>{state.shown.map((teacher, index) => <tr key={teacher.id} className={state.selected.includes(teacher.id) ? "is-selected" : ""}>
        <td><input type="checkbox" aria-label={`Pilih guru ${teacher.nama}`} checked={state.selected.includes(teacher.id)} onChange={event => state.select(teacher.id, event.target.checked)} /></td>
        <td>{state.start + index + 1}</td>
        <td className="teacher-nowrap">{teacher.kode_guru || "—"}</td>
        <td><button type="button" className="teacher-name" onClick={() => state.openDialog("view", teacher)}>{teacher.nama}</button></td>
        <td className="teacher-nowrap">{teacher.nip_niy || "—"}</td>
        <td className="teacher-nowrap">{teacher.no_hp || "—"}</td>
        <TeacherAccountCells teacher={teacher} visible={state.isPasswordVisible(teacher.id)} onToggle={() => state.togglePassword(teacher.id)} onReset={() => state.openDialog("password", teacher)} onDeactivate={() => state.openDialog("status", teacher)} />
        <td><button type="button" className={`teacher-status${teacher.active ? " is-active" : ""}`} aria-label={`${teacher.active ? "Nonaktifkan" : "Aktifkan"} akun ${teacher.nama}`} onClick={() => state.openDialog("status", teacher)}><span aria-hidden="true" />{teacher.active ? "Aktif" : "Nonaktif"}</button></td>
        <td><TeacherEmploymentBadge teacher={teacher} /></td>
        <td><RowActionMenu label={`Aksi guru ${teacher.nama}`} items={[
          { label: "Detail", icon: "eye", onSelect: () => state.openDialog("view", teacher) },
          { label: "Edit", icon: "pen-to-square", onSelect: () => state.openForm(teacher) },
          { label: "Kepegawaian", icon: "address-card", onSelect: () => state.openDialog("employment", teacher) },
          { label: teacher.active ? "Nonaktifkan" : "Aktifkan", icon: "user", onSelect: () => state.openDialog("status", teacher) },
          { label: "Hapus", icon: "trash-can", danger: true, onSelect: () => state.openDialog("delete", teacher) },
        ]} /></td>
      </tr>)}</tbody>
    </table>
    {!state.shown.length && <div className="data-empty"><Icon name="user" /><p>{state.teachers.length ? "Tidak ada guru yang sesuai pencarian." : "Belum ada data guru."}</p>{state.query && <button type="button" onClick={state.resetFilters}>Hapus pencarian</button>}</div>}
  </div>;
}
