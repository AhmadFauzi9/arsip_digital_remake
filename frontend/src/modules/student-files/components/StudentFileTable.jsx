import Icon from "@/components/ui/Icon";
import RowActionMenu from "@/components/ui/RowActionMenu";
import { FILE_TYPES, describeStatus, fileIsBlurred } from "../models/studentFiles";

export default function StudentFileTable({ state }) {
  const checked = state.shown.length > 0 && state.shown.every(row => state.selected.includes(row.id));
  return <div className="data-table-scroll" role="region" aria-label="Tabel Berkas Siswa" tabIndex={0}><table className="data-table student-file-table"><caption className="sr-only">Berkas Siswa: Ijazah Depan, Transkip dan KK</caption>
    <thead><tr><th scope="col" rowSpan={2}><input type="checkbox" aria-label="Pilih semua berkas di halaman ini" checked={checked} ref={node => { if (node) node.indeterminate = !checked && state.shown.some(row => state.selected.includes(row.id)); }} onChange={event => state.selectPage(event.target.checked)} /></th>{["No", "Induk", "NISN", "Nama", "Kelas", "Tahun Ajaran"].map(label => <th key={label} scope="col" rowSpan={2}>{label}</th>)}<th colSpan={2} scope="colgroup" className="student-file-center">Ijazah</th><th rowSpan={2} scope="col" className="student-file-center">KK</th><th rowSpan={2} scope="col">Keterangan</th><th rowSpan={2} scope="col">Aksi</th></tr><tr><th scope="col" className="student-file-center">Depan</th><th scope="col" className="student-file-center">Transkip</th></tr></thead>
    <tbody>{state.shown.map((row, index) => <tr key={row.id} className={state.selected.includes(row.id) ? "is-selected" : ""}><td><input type="checkbox" aria-label={`Pilih berkas ${row.nama || row.nis || row.id}`} checked={state.selected.includes(row.id)} onChange={event => state.select(row.id, event.target.checked)} /></td><td>{state.start + index + 1}</td><td>{row.nis || "—"}</td><td>{row.nisn || "—"}</td><td className="student-file-name">{row.nama || "—"}</td><td>{row.className || "—"}</td><td>{row.year || "—"}</td>
      {FILE_TYPES.map(type => <td key={type.key} className="student-file-center">{row.files[type.key] ? <span data-ui-tooltip={fileIsBlurred(row.keterangan, type.key) ? "Blur" : "Ada"} className={fileIsBlurred(row.keterangan, type.key) ? "file-blurred" : "file-present"}><Icon name="check" source="fontawesome" aria-label={`${type.label}: ${fileIsBlurred(row.keterangan, type.key) ? "Blur" : "Ada"}`} /></span> : "—"}</td>)}
      <td><span className="student-file-description" data-tone={describeStatus(row.keterangan)}>{row.keterangan || "—"}</span></td><td><RowActionMenu label={`Aksi berkas ${row.nama || row.nis || row.id}`} menuWidth={state.trashMode ? 152 : 196} items={state.trashMode ? [{ label: "Pulihkan", icon: "rotate-left", onSelect: () => state.trashAction("restore", row) }, { label: "Hapus Permanen", icon: "trash-can", danger: true, onSelect: () => state.trashAction("delete", row) }] : [
        { label: "Lihat Ijazah Depan", icon: "eye", disabled: !row.files.depan, onSelect: () => state.view(row, "depan") },
        { label: "Lihat Transkrip", icon: "eye", disabled: !row.files.belakang, onSelect: () => state.view(row, "belakang") },
        { label: "Lihat KK", icon: "eye", disabled: !row.files.kk, onSelect: () => state.view(row, "kk") },
        ...(!state.readOnly ? [{ label: "Edit & Upload", icon: "pen-to-square", onSelect: () => state.openUpload(row) }] : []),
        { label: "Download", icon: "download", onSelect: () => state.download(row) },
        ...(!state.readOnly && state.canManage ? [{ label: "Hapus", icon: "trash-can", danger: true, onSelect: () => state.requestDelete(row) }] : []),
      ]} /></td></tr>)}{!state.shown.length && <tr><td colSpan={12}>{state.query ? `Tidak ada hasil pencarian "${state.query}".` : "Tidak ada data berkas siswa sesuai filter."}</td></tr>}</tbody>
  </table></div>;
}
