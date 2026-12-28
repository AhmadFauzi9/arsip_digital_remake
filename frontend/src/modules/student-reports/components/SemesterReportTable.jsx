import RowActionMenu from "@/components/ui/RowActionMenu";
export default function SemesterReportTable({ state }) {
  const checked = state.shown.length > 0 && state.shown.every(row => state.selected.includes(row.id));
  return <div className="data-table-scroll" role="region" aria-label={`Tabel ${state.reportTitle}`} tabIndex={0}>
    <table className="data-table semester-report-table">
      <caption className="sr-only">Status arsip {state.reportTitle} siswa</caption>
      <thead><tr><th><input type="checkbox" aria-label="Pilih semua raport pada halaman ini" checked={checked} ref={node => { if (node) node.indeterminate = !checked && state.shown.some(row => state.selected.includes(row.id)); }} onChange={event => state.selectPage(event.target.checked)} /></th>{["No", "Nama Siswa", "NIS", "NISN", "Kelas", "Tahun Ajaran", "Ganjil", "Genap", "Aksi"].map(label => <th scope="col" key={label}>{label}</th>)}</tr></thead>
      <tbody>{state.shown.map((row, index) => <tr key={row.id} className={state.selected.includes(row.id) ? "is-selected" : ""}><td><input type="checkbox" aria-label={`Pilih raport ${row.student.nama}`} checked={state.selected.includes(row.id)} onChange={event => state.select(row.id, event.target.checked)} /></td>
        <td>{state.start + index + 1}</td><td className="semester-report-name">{row.student.nama || "—"}</td><td>{row.student.nis || "—"}</td><td>{row.student.nisn || "—"}</td>
        <td>{state.master.classes.find(item => String(item.id) === String(row.student.classId))?.name || "—"}</td><td>{row.period || "—"}</td>
        {state.terms.map(term => <td key={term}><span className="semester-report-status" data-state="empty">Belum diunggah</span></td>)}
        <td><RowActionMenu label={`Aksi raport ${row.student.nama}`} items={[{ label: "Upload Raport", icon: "upload", onSelect: () => state.action("upload", row) }, { label: "Lihat", icon: "eye", onSelect: () => state.action("view", row) }, { label: "Edit", icon: "pen-to-square", onSelect: () => state.action("edit", row) }, { label: "Download", icon: "download", onSelect: () => state.action("download", row) }, { label: "Info", icon: "circle-info", onSelect: () => state.action("info", row) }, { label: "Hapus", icon: "trash-can", danger: true, onSelect: () => state.action("delete", row) }]} /></td>
      </tr>)}{!state.shown.length && <tr><td colSpan={10}>Tidak ada siswa sesuai filter.</td></tr>}</tbody>
    </table>
  </div>;
}
