import { attendanceDisplay } from "../models/studentAttendance";
import AccountPasswordCell from "@/components/ui/AccountPasswordCell";
import RowActionMenu from "@/components/ui/RowActionMenu";
import { studentDisplayName } from "../models/studentAccounts";

export default function StudentTable({ state }) {
  const checked = state.shown.length > 0 && state.shown.every(row => state.selected.includes(row.id));
  return <div className="data-table-scroll" role="region" aria-label="Tabel Data Siswa" tabIndex={0}>
    <table className="data-table student-table"><caption className="sr-only">Biodata dan akun siswa contoh</caption>
      <thead><tr><th scope="col"><input type="checkbox" aria-label="Pilih semua siswa di halaman ini" checked={checked} ref={node => { if (node) node.indeterminate = !checked && state.shown.some(row => state.selected.includes(row.id)); }} onChange={event => state.selectPage(event.target.checked)} /></th>
        {["No", "No. Absen", "Nama", "NIS", "NISN", "L/P", "Kelas", "Tahun Masuk", "Status Siswa", "Username", "Password", "Status Akun", "Aksi"].map(label => <th scope="col" key={label}>{label}</th>)}
      </tr></thead>
      <tbody>{state.shown.map((row, index) => <tr key={row.id} className={state.selected.includes(row.id) ? "is-selected" : ""}>
        <td><input type="checkbox" aria-label={`Pilih siswa ${studentDisplayName(row)}`} checked={state.selected.includes(row.id)} onChange={event => state.select(row.id, event.target.checked)} /></td>
        <td>{state.start + index + 1}</td><td className="student-attendance">{attendanceDisplay(row)}</td><td><button type="button" className="teacher-name" onClick={() => state.open("detail", row)}>{studentDisplayName(row)}</button></td>
        <td>{row.nis || "—"}</td><td>{row.nisn || "—"}</td><td>{row.jenis_kelamin ? row.jenis_kelamin === "Laki-laki" ? "L" : "P" : "—"}</td>
        <td>{state.master.classes.find(item => item.id === row.classId)?.name || "—"}</td><td>{row.tahun_masuk}</td><td>{row.graduation ? <span className="teacher-status is-active">Alumni</span> : row.status}</td>
        <td>{row.active ? row.username : ""}</td><td>{row.active && <AccountPasswordCell name={studentDisplayName(row)} password={row.passwordPreview} visible={state.isPasswordVisible(row.id)} onToggle={() => state.togglePassword(row.id)} onReset={() => state.open("password", row)} />}</td>
        <td><span className={`teacher-status${row.active ? " is-active" : ""}`}>{row.active ? "Aktif" : "Nonaktif"}</span></td>
        <td><RowActionMenu label={`Aksi siswa ${studentDisplayName(row)}`} items={[
          { label: "Detail", icon: "eye", onSelect: () => state.open("detail", row) },
          { label: "Edit", icon: "pen-to-square", onSelect: () => state.open("edit", row) },
          { label: row.active ? "Nonaktifkan" : "Aktifkan", icon: "user", onSelect: () => state.open("status", row) },
          { label: "Hapus", icon: "trash-can", danger: true, onSelect: () => state.open("delete", row) },
        ]} /></td>
      </tr>)}{!state.shown.length && <tr><td colSpan={14}>Tidak ada siswa yang sesuai. Ubah filter atau tambahkan siswa.</td></tr>}</tbody>
    </table>
  </div>;
}
