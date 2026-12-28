import { useId } from "react";
import FormDialog from "@/components/ui/FormDialog";
import { STUDENT_SECTIONS } from "../models/students";
import StudentFields from "./StudentFields";
import StudentAccountDialog from "./StudentAccountDialog";

export default function StudentDialogs({ state }) {
  const formId = useId(), dialog = state.dialog;
  if (!dialog) return null;
  if (["password", "status"].includes(dialog.kind)) return <StudentAccountDialog state={state} />;
  const editing = dialog.kind === "edit", viewing = dialog.kind === "detail", workbook = dialog.kind === "import";
  const title = editing ? dialog.adding ? "Tambah Siswa" : "Edit Siswa" : viewing ? "Detail Siswa" : workbook ? "Impor Excel" : dialog.kind === "export" ? "Ekspor Excel" : "Hapus Siswa";
  const row = editing ? state.draft : dialog.row;
  return <FormDialog key={dialog.kind} title={title} subtitle={editing || viewing ? row.nama || "Biodata untuk Buku Induk Siswa" : undefined} className={editing || viewing ? "student-dialog" : ""} onClose={state.close} closeDisabled={state.busy} footer={<>
    <button type="button" onClick={state.close} disabled={state.busy}>{viewing ? "Tutup" : "Batal"}</button>
    {editing ? <button type="submit" form={formId} className="data-primary">Simpan</button>
      : viewing ? !state.readOnly && <button type="button" className="data-primary" onClick={() => state.openForm([row])}>Edit Siswa</button>
      : <button type="button" disabled={state.busy} className={dialog.kind === "delete" ? "data-danger" : "data-primary"} onClick={workbook ? state.commitImport : dialog.kind === "export" ? () => state.exportExcel() : state.remove}>{state.busy ? "Memproses..." : workbook ? "Impor" : dialog.kind === "export" ? "Unduh Excel" : "Hapus"}</button>}
  </>}>
    {editing || viewing ? <>
      {row.graduation && <div className="student-graduation-banner ui-inset"><span className="teacher-status is-active">Alumni {row.graduation.year}</span><span>Kelas terakhir {row.graduation.className}</span></div>}
      <nav className="student-sections" aria-label="Bagian biodata siswa">{STUDENT_SECTIONS.map(item => <button type="button" key={item.id} aria-pressed={state.section === item.id} onClick={() => state.setSection(item.id)}>{item.label}</button>)}</nav>
      {editing ? <form id={formId} className="data-editor" noValidate onSubmit={state.save}><StudentFields row={row} section={state.section} master={state.master} fieldRules={state.fieldRules} onChange={state.change} /></form> : <StudentFields row={row} section={state.section} master={state.master} fieldRules={state.fieldRules} readOnly />}
      {editing && <p className="data-note">* Wajib diisi. Bagian lain dapat dilengkapi bertahap. Gunakan identitas/foto contoh.</p>}
    </> : workbook ? <div className="student-import"><p className="data-note">Tambahkan siswa baru dari template. Seluruh data diperiksa sebelum disimpan; impor tidak menimpa siswa lama.</p><button type="button" className="data-secondary" disabled={state.busy} onClick={() => state.exportExcel(true)}>Unduh Template</button><label>File Excel<input type="file" accept=".xlsx" aria-label="File Excel siswa" disabled={state.busy} onChange={event => { state.readExcel(event.target.files?.[0]); event.target.value = ""; }} /></label>{state.fileName && <p>{state.fileName} · {state.importRows.length} siswa siap diperiksa saat Impor.</p>}</div>
      : dialog.kind === "export" ? <p className="data-note">Ekspor {state.exportRows.length} siswa {state.selected.length ? "terpilih yang sesuai filter" : "sesuai filter"} dengan seluruh kolom biodata. Foto tidak disertakan.</p>
      : <p className="data-note">Hapus {dialog.ids.length} siswa dari pratinjau? Biodata dan foto contoh ikut dihapus. Tindakan ini tidak dapat dibatalkan.</p>}
  </FormDialog>;
}
