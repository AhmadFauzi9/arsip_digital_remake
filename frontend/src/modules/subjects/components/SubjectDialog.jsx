import { useId } from "react";
import FormDialog from "@/components/ui/FormDialog";
import ClearableInput from "@/components/ui/ClearableInput";
export default function SubjectDialog({ state }) {
  const formId = useId(), { dialog, draft } = state; if (!dialog) return null;
  const adding = dialog.kind === "add", deleting = dialog.kind === "delete";
  return <FormDialog title={deleting ? "Hapus " + dialog.row.name + "?" : (adding ? "Tambah" : "Edit") + " Mata Pelajaran"} onClose={state.close} footer={<><button type="button" onClick={state.close}>Batal</button>{deleting ? <button type="button" className="data-danger" onClick={state.save}>Hapus</button> : <button type="submit" form={formId} className="data-primary">Simpan</button>}</>}>
    {deleting ? <div className="data-confirm"><p>Hapus mata pelajaran dari daftar? Identitas untuk penugasan dan riwayat lama tetap disimpan.</p>{state.hasChildren && <p>Mapel di bawah induk ini akan menjadi mapel tanpa induk.</p>}</div> : <form id={formId} className="data-editor subjects-editor" noValidate onSubmit={state.save}>
      <div className="data-form-grid"><label>Kode<ClearableInput aria-label="Kode mapel" aria-required="true" maxLength={32} value={draft.code} onValueChange={value => state.change("code", value)} /></label>
      <label>Induk Mapel<select aria-label="Induk mapel" disabled={state.hasChildren} value={draft.parentId} onChange={event => state.change("parentId", event.target.value)}><option value="">Tanpa induk</option>{state.parentOptions.map(row => <option key={row.id} value={row.id}>{row.code} · {row.name}</option>)}</select></label></div>
      <label>Mata Pelajaran<ClearableInput aria-label="Nama mata pelajaran" aria-required="true" maxLength={160} value={draft.name} onValueChange={value => state.change("name", value)} /></label>
      {adding && <><label className="subjects-active-check"><input type="checkbox" aria-label="Aktifkan di Leger" checked={draft.active} onChange={event => state.change("active", event.target.checked)} /><span>Aktifkan di Leger</span></label>{draft.parentId && draft.active && <p className="data-note">Mengaktifkan submapel akan menonaktifkan induknya.</p>}</>}
    </form>}
  </FormDialog>;
}
