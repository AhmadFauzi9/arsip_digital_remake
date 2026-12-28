import InfoHint from "@/components/ui/InfoHint";
import Avatar from "@/components/ui/Avatar";
import RowActionMenu from "@/components/ui/RowActionMenu";
import TeacherAccountCells from "./TeacherAccountCells";

export default function WaliKelasTable({ state }) {
  return <div className="data-table-scroll" tabIndex={0} role="region" aria-label="Tabel penugasan wali kelas"><table className="data-table wali-table" aria-label="Daftar wali kelas">
    <thead><tr><th scope="col"><input type="checkbox" aria-label="Pilih semua wali di halaman ini" checked={state.allSelected} ref={node => { if (node) node.indeterminate = state.partlySelected; }} disabled={!state.shown.length || !state.year} onChange={state.togglePage} /></th><th scope="col">No</th><th scope="col">Kelas</th><th scope="col" className="wali-student-count"><span className="wali-student-heading">Jumlah Siswa<InfoHint label="Informasi jumlah siswa" title="Jumlah siswa per kelas"><p>Jumlah siswa belum tersedia karena Data Siswa belum terhubung. Tanda — berarti hitungan belum tersedia, bukan nol siswa.</p></InfoHint></span></th><th scope="col">Kode Guru</th><th scope="col">Wali Kelas</th><th scope="col">NIP / NIY</th><th scope="col">Nomor HP</th><th scope="col">Username</th><th scope="col">Password</th><th scope="col">Aksi</th></tr></thead>
    <tbody>{state.shown.map((row, index) => <tr key={row.id} className={state.isSelected(row.id) ? "is-selected" : ""}>
      <td><input type="checkbox" aria-label={`Pilih kelas ${row.className}`} checked={state.isSelected(row.id)} disabled={!state.year} onChange={() => state.toggleRow(row.id)} /></td>
      <td>{state.start + index + 1}</td><td><span className="wali-class">{row.className}</span></td>
      <td className="wali-student-count">{row.studentCount ?? "—"}</td>
      <td className="teacher-nowrap">{row.teacher?.kode_guru || "—"}</td>
      <td>{row.teacher ? <div className="wali-teacher"><Avatar name={row.teacher.nama} size={30} className="wali-avatar" /><span><strong>{row.teacher.nama}</strong>{!row.teacher.active && <small className="wali-inactive">Akun nonaktif</small>}</span></div> : <span className="wali-muted">{row.assignment ? "Guru tidak tersedia" : "Belum ditugaskan"}</span>}</td>
      <td>{row.teacher?.nip_niy || "—"}</td><td>{row.teacher?.no_hp || "—"}</td>
      <TeacherAccountCells teacher={row.teacher} visible={row.teacher ? state.isPasswordVisible(row.teacher.id) : false} onToggle={() => state.togglePassword(row.teacher.id)} onReset={() => state.openAccountDialog("password", row)} onDeactivate={() => state.openAccountDialog("status", row)} />
      <td><RowActionMenu label={`Aksi wali kelas ${row.className}`} items={[
        { label: "Edit", icon: "pen-to-square", onSelect: () => state.openRowAction("edit", row) },
        { label: "Akhiri", icon: "trash-can", danger: true, onSelect: () => state.openRowAction("remove", row) },
      ]} /></td>
    </tr>)}{!state.shown.length && <tr><td colSpan={11} className="wali-empty">{state.rows.length ? "Tidak ada kelas yang sesuai pencarian." : "Belum ada kelas. Tambahkan melalui Master Kelas."}</td></tr>}</tbody>
  </table></div>;
}
