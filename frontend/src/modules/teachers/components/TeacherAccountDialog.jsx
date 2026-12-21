import FormDialog from "@/components/ui/FormDialog";
import { TEACHER_RESET_PASSWORD } from "../models/teachers";

export default function TeacherAccountDialog({ kind, teacher, onClose, onConfirm }) {
  const password = kind === "password";
  const title = password ? "Simulasi Reset Sandi" : teacher.active ? "Nonaktifkan Akun" : "Aktifkan Akun";
  return <FormDialog title={title} onClose={onClose} footer={<>
    <button type="button" onClick={onClose}>Batal</button><button type="button" className="data-primary" onClick={onConfirm}>{password ? "Reset Sandi Contoh" : teacher.active ? "Nonaktifkan" : "Aktifkan"}</button>
  </>}>
    <div className="data-confirm"><strong>{teacher.nama}</strong><p>{password ? `Ganti sandi contoh menjadi ${TEACHER_RESET_PASSWORD}? Ini hanya simulasi; password akun nyata tidak berubah.` : "Ubah status akun contoh guru ini? Akses login nyata belum dihubungkan."}</p></div>
  </FormDialog>;
}
