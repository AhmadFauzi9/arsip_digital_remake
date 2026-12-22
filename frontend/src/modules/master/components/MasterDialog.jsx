import { useId } from "react";
import FormDialog from "@/components/ui/FormDialog";
import ClearableInput from "@/components/ui/ClearableInput";
import Icon from "@/components/ui/Icon";
import StaticField from "@/components/ui/StaticField";
import { CLASS_LEVELS, CLASS_SECTIONS } from "../models/master";

export default function MasterDialog({ state }) {
  const formId = useId();
  const { dialog, config, draft, change, closeDialog, save, confirm } = state;
  if (!dialog) return null;
  const editing = dialog.kind === "edit";
  const creating = dialog.kind === "create";
  const title = `${creating ? "Tambah" : editing ? "Edit" : dialog.kind === "activate" ? "Aktifkan" : "Hapus"} ${config.singular}`;
  return <FormDialog title={title} onClose={closeDialog} footer={<>
    <button type="button" onClick={closeDialog}>Batal</button>
    {editing || creating ? <button type="submit" form={formId} className="data-primary"><Icon name="floppy-disk" />Simpan</button>
      : <button type="button" className={dialog.kind === "delete" ? "data-danger" : "data-primary"} onClick={confirm}>{dialog.kind === "delete" ? "Hapus" : "Aktifkan"}</button>}
  </>}>
    {creating ? <form id={formId} className="data-editor" onSubmit={state.add}>
      <div className="data-form-grid master-create-fields">
        {state.kind === "kelas" ? <>
          <label>Tingkat<select aria-label="Tingkat kelas baru" value={state.createDraft.level} onChange={event => state.changeCreate("level", event.target.value)}>{CLASS_LEVELS.map((level, index) => <option key={level} value={level}>{index + 7}</option>)}</select></label>
          <label>Bagian<select aria-label="Bagian kelas baru" value={state.createDraft.section} onChange={event => state.changeCreate("section", event.target.value)}>{CLASS_SECTIONS.map(section => <option key={section}>{section}</option>)}</select></label>
          <StaticField className="data-field-full" label="Pratinjau kelas" value={state.createDraft.name} />
        </> : <>
          <label>Tahun Mulai<ClearableInput aria-label="Tahun mulai" inputMode="numeric" pattern="[0-9]{4}" maxLength={4} required value={state.createDraft.start} onValueChange={value => state.changeCreate("start", value)} placeholder="Contoh: 2028" /></label>
          <StaticField label="Format Tahun Ajaran" value={/^\d{4}$/.test(state.createDraft.start) ? `${Number(state.createDraft.start)}/${Number(state.createDraft.start) + 1}` : "YYYY/YYYY"} />
        </>}
      </div>
    </form> : editing ? <form id={formId} className="data-editor" onSubmit={save}>
      <div className="data-form-grid">
        <label>Nama Kelas<ClearableInput clearLabel="Nama Kelas" required maxLength={40} placeholder="Contoh: VII C" value={draft.name} onValueChange={value => change("name", value)} /></label>
        <label>Tingkat<select aria-label="Tingkat" value={draft.level} onChange={event => change("level", event.target.value)}>{CLASS_LEVELS.map(level => <option key={level}>{level}</option>)}</select></label>
      </div>
      <p className="data-note">Kelas tersedia pada pilihan penugasan wali kelas.</p>
    </form> : <div className="master-confirm"><p>{dialog.kind === "activate" ? <>Aktifkan tahun ajaran <strong>{dialog.row.name}</strong>?</> : <>Hapus {config.singular.toLocaleLowerCase("id-ID")} <strong>{dialog.row.name}</strong>?</>}</p>
      <p className="data-note">{dialog.kind === "activate" ? "Tahun aktif sebelumnya menjadi nonaktif. Data dan penugasan tahun lain tetap tersimpan." : "Data yang dipakai penugasan tidak dapat dihapus. Tahun ajaran aktif juga dilindungi."}</p>
    </div>}
  </FormDialog>;
}
