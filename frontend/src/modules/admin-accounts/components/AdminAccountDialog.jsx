import { useId } from "react";
import FormDialog from "@/components/ui/FormDialog";
import ClearableInput from "@/components/ui/ClearableInput";

export default function AdminAccountDialog({ state }) {
  const id=useId(), {dialog,draft}=state, editing=dialog.kind==="edit", form=editing||dialog.kind==="add", removing=dialog.kind==="delete";
  return <FormDialog title={form ? `${editing?"Edit":"Tambah"} Akun Admin` : removing ? "Hapus Akun Admin" : "Ubah Status Akun Admin"} onClose={state.close} footer={<>
    <button type="button" onClick={state.close}>Batal</button>
    {form ? <button type="submit" form={id} className="data-primary">Simpan</button> : <button type="button" className={removing?"data-danger":"data-primary"} onClick={state.confirm}>{removing?"Hapus":"Konfirmasi"}</button>}
  </>}>
    {form ? <form id={id} className="data-editor" onSubmit={state.save}><div className="data-form-grid">
      <label>Nama Lengkap<ClearableInput aria-label="Nama admin" required maxLength={150} value={draft.nama} onValueChange={value=>state.change("nama",value)} /></label>
      <label>Username<ClearableInput aria-label="Username admin" required maxLength={40} value={draft.username} onValueChange={value=>state.change("username",value)} /></label>
      <label className="data-field-full">{editing?"Sandi Dummy Baru (opsional)":"Sandi Dummy"}<ClearableInput type="password" aria-label="Sandi dummy admin" required={!editing} minLength={8} maxLength={72} value={draft.password} onValueChange={value=>state.change("password",value)} /></label>
    </div><label className="admin-active-field"><input type="checkbox" checked={draft.active} onChange={event=>state.change("active",event.target.checked)} />Akun aktif</label><p className="data-note">Gunakan sandi contoh. Akun ini hanya berlaku pada pratinjau frontend.</p></form>
      : <p className="data-note">{removing?"Hapus":"Ubah status"} akun <strong>{dialog.row.nama}</strong> (@{dialog.row.username})? {removing?"Akun tidak dapat dipakai untuk login dummy setelah dihapus.":dialog.row.active?"Akun akan dinonaktifkan.":"Akun akan diaktifkan kembali."}</p>}
  </FormDialog>;
}
