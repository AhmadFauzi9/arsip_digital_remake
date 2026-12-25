import { useId } from "react";
import FormDialog from "@/components/ui/FormDialog";
import StaticField from "@/components/ui/StaticField";
import { FILE_DESCRIPTIONS, UPLOAD_SCOPES } from "../models/studentFiles";

export default function FileUploadDialog({ state }) {
  const id = useId(), row = state.uploadRow, draft = state.draft;
  const input = (key, label, exists) => <label className="student-file-input ui-inset">{label}{exists && <small>✓ Sudah Ada</small>}<input type="file" accept=".pdf,.jpg,.jpeg,.png" aria-label={label} disabled={state.busy} onChange={event => { state.chooseFile(key, event.target.files?.[0] || null); event.target.value = ""; }} />{draft.files[key] && <span className="student-file-selected">{draft.files[key].name}</span>}</label>;
  return <FormDialog title={state.creating ? "Tambah Siswa Baru" : "Edit & Upload Berkas"} onClose={state.closeDialog} closeDisabled={state.busy} className="student-file-upload-dialog" footer={<>{draft.scope === "lengkap" && Boolean(draft.files.depan) !== Boolean(draft.files.belakang) && !state.busy && <p className="student-file-incomplete">Harap isi <b>kedua file</b> (Depan &amp; Belakang).</p>}<button type="button" onClick={state.closeDialog} disabled={state.busy}>Batal</button><button type="submit" form={id} className="data-primary" disabled={state.busy}>{state.busy ? "Mengirim..." : state.creating ? "Tambah" : "Simpan"}</button></>}>
    <form id={id} className="data-editor" noValidate onSubmit={state.saveUpload}>
      <div className="data-detail-grid"><StaticField label="NISN" value={row.nisn} /><StaticField label="Induk" value={row.nis} />
        {state.creating ? <>
          <label className="student-file-full">Nama Siswa<select aria-label="Nama Siswa" value={draft.studentId} disabled={state.busy || !state.candidates.length} onChange={event => state.changeIntake("studentId", event.target.value)}><option value="">{!draft.classId || !draft.year ? "Pilih kelas dan tahun ajaran dahulu" : !state.candidates.length ? "Belum ada siswa pada kelas/tahun ini" : "Pilih siswa"}</option>{state.candidates.map(student => <option key={student.id} value={student.id}>{student.nama} · {student.nis}</option>)}</select></label>
          <label>Kelas<select aria-label="Kelas siswa" value={draft.classId} disabled={state.busy} onChange={event => state.changeIntake("classId", state.master.classes.find(item => String(item.id) === event.target.value)?.id || "")}><option value="">Pilih kelas</option>{state.master.classes.map(klass => <option key={klass.id} value={klass.id}>{klass.name}</option>)}</select></label>
          <label>Tahun Ajaran<select aria-label="Tahun ajaran siswa" value={draft.year} disabled={state.busy} onChange={event => state.changeIntake("year", event.target.value)}><option value="">Pilih tahun ajaran</option>{state.master.years.map(year => <option key={year.id} value={year.name}>{year.name}</option>)}</select></label>
        </> : <><StaticField label="Nama Siswa" value={row.nama} className="student-file-full" /><StaticField label="Kelas" value={row.className} /><StaticField label="Tahun Ajaran" value={row.year} /></>}
      </div>
      <label className="student-file-keterangan">Keterangan<select aria-label="Keterangan" disabled={state.busy} value={draft.keterangan} onChange={event => state.changeDraft("keterangan", event.target.value)}>{FILE_DESCRIPTIONS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <fieldset className="student-file-modes ui-inset"><legend>Upload Ijazah</legend><div>{UPLOAD_SCOPES.map(scope => <label key={scope.value}><input type="radio" name="scopeIjazah" value={scope.value} checked={draft.scope === scope.value} disabled={state.busy} onChange={() => state.changeDraft("scope", scope.value)} />{scope.label}</label>)}</div>
        {draft.scope === "lengkap_gabung" && input("gabung", "File Ijazah Utuh", row.files.depan && row.files.belakang)}
        {["lengkap", "depan"].includes(draft.scope) && input("depan", "File Ijazah Depan", row.files.depan)}
        {["lengkap", "belakang"].includes(draft.scope) && input("belakang", "File Ijazah Belakang", row.files.belakang)}
      </fieldset>
      <fieldset className="student-file-modes ui-inset"><legend>Upload KK</legend>{input("kk", "File KK", row.files.kk)}</fieldset>
    </form>
  </FormDialog>;
}
