import { useId } from "react";
import FormDialog from "@/components/ui/FormDialog";
import ClearableInput from "@/components/ui/ClearableInput";
import StaticField from "@/components/ui/StaticField";
import InfoHint from "@/components/ui/InfoHint";
import { TEACHER_EMPLOYMENT_STATUSES } from "@/utils/teacherEmployment";

export default function TeacherEmploymentDialog({ state }) {
  const formId = useId();
  if (!state.draft || !state.teacher) return null;
  const { draft, teacher } = state;
  if (state.reviewing) return <FormDialog key="review" title="Konfirmasi Kepegawaian" subtitle={teacher.nama} onClose={state.back} footer={<><button type="button" onClick={state.back}>Batal</button><button type="button" className="data-primary" onClick={state.save}>Simpan Status</button></>}>
    <p className="data-note">Ubah kepegawaian dari <strong>{draft.expectedStatus}</strong> menjadi <strong>{draft.status}</strong> per <strong>{draft.date}</strong>?</p>
    <div className="data-detail-grid"><StaticField label="Status Akun Tetap" value={teacher.active ? "Aktif" : "Nonaktif"} /><StaticField label="Penugasan Tetap Tercatat" value={`${state.assignments.length} hubungan lintas tahun`} /></div>
    <p className="data-note">Perubahan ini hanya mencatat kepegawaian. Nonaktifkan akun melalui ikon gembok, dan akhiri tugas melalui Wali Kelas/Master Jabatan/Guru Mapel bila diperlukan. Riwayat tetap tersimpan.</p>
  </FormDialog>;
  return <FormDialog key="edit" title="Status Kepegawaian" subtitle={teacher.nama} onClose={state.close} footer={<><button type="button" onClick={state.close}>Batal</button><button type="submit" form={formId} className="data-primary">Lanjutkan</button></>}>
    <form id={formId} className="data-editor" noValidate onSubmit={state.review}><div className="data-form-grid">
      <label>Status Kepegawaian<select data-dialog-initial-focus aria-label="Status kepegawaian guru" value={draft.status} onChange={event => state.change("status", event.target.value)}>{TEACHER_EMPLOYMENT_STATUSES.map(status => <option key={status} value={status}>{status}</option>)}</select></label>
      <label>Tanggal Perubahan<ClearableInput type="date" aria-label="Tanggal perubahan kepegawaian" aria-required="true" value={draft.date} max={state.today} onValueChange={value => state.change("date", value)} /></label>
      <label className="teacher-inactive-full">Catatan<ClearableInput as="textarea" aria-label="Catatan kepegawaian" aria-required="true" maxLength={1000} value={draft.reason} onValueChange={value => state.change("reason", value)} /></label>
    </div></form>
    <div className="teacher-employment-context"><span>Akun: <strong>{teacher.active ? "Aktif" : "Nonaktif"}</strong></span><InfoHint label="Informasi status kepegawaian" title="Kepegawaian, akun dan tugas"><p>Status kepegawaian berdiri sendiri. Berhenti/Pensiun tidak otomatis memblokir akun atau mengakhiri tugas lama. Guru Berhenti/Pensiun tidak dapat menerima tugas baru.</p><p>Penugasan lama tetap dapat dipertahankan atau diakhiri. Aktifkan akun tidak mengubah kepegawaian. Data masih pratinjau frontend.</p></InfoHint></div>
    {teacher.employmentStatusHistory?.length > 0 && <details className="teacher-employment-history"><summary>Riwayat kepegawaian</summary><div className="data-table-scroll"><table className="data-table"><thead><tr><th>Tanggal</th><th>Perubahan</th><th>Catatan</th><th>Oleh</th></tr></thead><tbody>{teacher.employmentStatusHistory.map((event, index) => <tr key={index}><td>{event.date}</td><td>{event.from} → {event.to}</td><td>{event.reason}</td><td>{event.by}</td></tr>)}</tbody></table></div></details>}
  </FormDialog>;
}
