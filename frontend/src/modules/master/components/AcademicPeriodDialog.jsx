import FormDialog from "@/components/ui/FormDialog";
import StaticField from "@/components/ui/StaticField";
import { ACADEMIC_SEMESTERS } from "@/utils/academicPeriod";

export default function AcademicPeriodDialog({ state }) {
  const { periodDialog, periodDraft, changePeriodDraft, closePeriodDialog, savePeriod, activeYear, activeSemester, gradeEntryOpen } = state;
  if (!periodDialog) return null;
  const changing = periodDialog.kind === "period";
  return <FormDialog title={changing ? "Ubah Periode Aktif" : `${gradeEntryOpen ? "Tutup" : "Buka"} Pengisian Nilai`} onClose={closePeriodDialog} footer={<>
    <button type="button" onClick={closePeriodDialog}>Batal</button>
    <button type="button" className="data-primary" onClick={savePeriod}>{changing ? "Aktifkan" : "Konfirmasi"}</button>
  </>}>
    {changing ? <div className="data-editor"><div className="data-form-grid">
      <label>Tahun Ajaran<select aria-label="Tahun Ajaran" value={periodDraft.yearId} onChange={event => changePeriodDraft("yearId", event.target.value)}>{state.sortedRows.map(year => <option key={year.id} value={year.id}>{year.name}</option>)}</select></label>
      <label>Semester<select aria-label="Semester" value={periodDraft.semester} onChange={event => changePeriodDraft("semester", event.target.value)}>{ACADEMIC_SEMESTERS.map(semester => <option key={semester}>{semester}</option>)}</select></label>
    </div><p className="data-note">Menjadi pilihan awal modul akademik. Data, kelas, penugasan dan arsip lama tetap pada periode asal. Status pengisian nilai mengikuti periode tujuan.</p></div>
      : <div className="data-editor"><StaticField label="Periode aktif" value={`${activeYear?.name} · ${activeSemester}`} /><p className="data-note">{gradeEntryOpen ? "Pengisian nilai akan ditutup pada periode ini." : "Pengisian nilai akan dibuka pada periode ini."} Status ini mengatur input dan penyimpanan pada Setor Nilai. Upload arsip dan pengelolaan akun tetap tersedia. Leger dan pemeriksaan backend belum tersedia.</p></div>}
  </FormDialog>;
}
