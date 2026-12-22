import FormDialog from "@/components/ui/FormDialog";
import { STUDENT_RESET_PASSWORD, studentDisplayName } from "../models/studentAccounts";

export default function StudentAccountDialog({ state }) {
  const { row, kind } = state.dialog, reset = kind === "password";
  return <FormDialog title={reset ? "Reset Sandi Siswa" : `${row.active ? "Nonaktifkan" : "Aktifkan"} Akun Siswa`} onClose={state.close} footer={<><button type="button" onClick={state.close}>Batal</button><button type="button" className="data-primary" onClick={state.confirmAccount}>Konfirmasi</button></>}>
    <p>{reset ? "Reset sandi" : row.active ? "Nonaktifkan akun" : "Aktifkan akun"} <strong>{studentDisplayName(row)}</strong> (@{row.username})?</p>
    <p className="data-note">{reset ? `Sandi dummy menjadi ${STUDENT_RESET_PASSWORD}. Username tetap sama.` : "Status akun hanya mengatur login; status pendidikan siswa tidak berubah."}</p>
  </FormDialog>;
}
