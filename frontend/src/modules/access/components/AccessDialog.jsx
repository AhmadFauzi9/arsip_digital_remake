import FormDialog from "@/components/ui/FormDialog";
import { permissionLabel } from "../models/permissions";

export default function AccessDialog({ state }) {
  if (!state.dialog) return null;
  const switching = state.dialog.kind === "switch";
  return <FormDialog title={switching ? "Perubahan Belum Disimpan" : "Simpan Hak Akses"} onClose={state.closeDialog} footer={<>
    <button type="button" onClick={state.closeDialog}>{switching ? "Kembali" : "Batal"}</button>
    <button type="button" className={switching ? "data-danger" : "data-primary"} onClick={state.confirm}>{switching ? "Buang Perubahan" : "Simpan"}</button>
  </>}>
    <div className="access-confirm">{switching ? <p>Buang perubahan untuk <strong>{state.selected?.name}</strong> dan beralih pengguna?</p> : <>
      <p>Perbarui hak akses <strong>{state.selected?.name}</strong>?</p>
      {[{ label: "Ditambahkan", values: state.changes.added }, { label: "Dicabut", values: state.changes.removed }].filter(group => group.values.length).map(group => <section key={group.label}><h3>{group.label} ({group.values.length})</h3><ul>{group.values.map(code => <li key={code}>{permissionLabel(code)}</li>)}</ul></section>)}
    </>}</div>
  </FormDialog>;
}
