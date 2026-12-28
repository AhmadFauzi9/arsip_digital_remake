import FormDialog from "@/components/ui/FormDialog";
import { TEACHER_RESET_PASSWORD } from "../models/teachers";
import ClearableInput from "@/components/ui/ClearableInput";
import useTeacherStatusDraft from "../controllers/useTeacherStatusDraft";

export default function TeacherAccountDialog({ kind, teacher, onClose, onConfirm }) {
  const state = useTeacherStatusDraft();
  const password = kind === "password";
  const title = password ? "Simulasi Reset Sandi" : teacher.active ? "Nonaktifkan Akun" : "Aktifkan Akun";
  return <FormDialog title={title} onClose={onClose} footer={<>
    <button type="button" onClick={onClose}>Batal</button><button type="button" className="data-primary" onClick={() => onConfirm(state.draft)}>{password ? "Reset Sandi Contoh" : teacher.active ? "Nonaktifkan" : "Aktifkan"}</button>
  </>}>
    <div className="data-confirm"><strong>{teacher.nama}</strong><p>{password ? `Ganti sandi contoh menjadi ${TEACHER_RESET_PASSWORD}? Ini hanya simulasi; password akun nyata tidak berubah.` : teacher.active ? "Nonaktifkan akses akun contoh. Biodata dan penugasan tetap tersimpan; tindakan ini tidak mengakhiri penugasan." : "Aktifkan akun dengan identitas dan username yang sama. Sandi contoh direset; tidak menambah atau menyalin penugasan."}</p></div>
    {!password && teacher.active && <div className="data-editor data-form-grid"><label>Tanggal Nonaktif<ClearableInput type="date" aria-label="Tanggal nonaktif" aria-required="true" max={state.today} value={state.draft.date} onValueChange={value => state.change("date", value)} /></label><label className="teacher-inactive-full">Alasan<ClearableInput as="textarea" aria-label="Alasan penonaktifan" aria-required="true" maxLength={1000} value={state.draft.reason} onValueChange={value => state.change("reason", value)} /></label></div>}
  </FormDialog>;
}
