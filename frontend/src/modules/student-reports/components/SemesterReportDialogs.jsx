import { useId } from "react";
import FormDialog from "@/components/ui/FormDialog";
import { MAX_REPORT_PDF_BYTES, MAX_REPORT_BATCH_FILES } from "../models/semesterReports";

export default function SemesterReportDialogs({ state }) {
  const formId = useId();
  if (!state.dialog) return null;
  if (state.dialog === "edit") return <FormDialog title={`Edit ${state.reportTitle} Terpilih`} className="teacher-bulk-dialog" onClose={state.closeBatch} footer={<><button type="button" onClick={state.closeBatch}>Batal</button><button type="submit" form={formId} className="data-primary">Simpan</button></>}>
    <form id={formId} className="data-editor" noValidate onSubmit={state.saveSelected}>
      <div className="semester-edit-heading"><p className="teacher-bulk-count">{state.editRows.length} siswa terpilih</p><div className="semester-edit-tabs" role="tablist" aria-label="Semester raport">{state.terms.map((term, index) => <button key={term} id={`${formId}-tab-${index}`} type="button" role="tab" aria-selected={state.editTerm === term} aria-controls={`${formId}-panel`} tabIndex={state.editTerm === term ? 0 : -1} onClick={() => state.setEditTerm(term)} onKeyDown={event => { if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) { event.preventDefault(); const next = event.key === "Home" ? 0 : event.key === "End" ? state.terms.length - 1 : (index + 1) % state.terms.length; state.setEditTerm(state.terms[next]); document.getElementById(`${formId}-tab-${next}`)?.focus(); } }}>{term}</button>)}</div></div>
      <div id={`${formId}-panel`} role="tabpanel" aria-labelledby={`${formId}-tab-${state.terms.indexOf(state.editTerm)}`} className="data-table-scroll teacher-bulk-scroll"><table className="data-table semester-report-edit-table"><colgroup>{[40,190,100,75,110,90].map((width, index) => <col key={index} style={{width}} />)}<col /></colgroup><thead><tr>{["No", "Nama Siswa", "NIS", "Kelas", "Tahun Ajaran", "Semester", "File PDF"].map(label => <th key={label} scope="col">{label}</th>)}</tr></thead><tbody>{state.editRows.map((row, index) => { const file = state.editFiles[`${row.id}:${state.editTerm}`]; return <tr key={row.id}><td>{index + 1}</td><td>{row.student.nama}</td><td>{row.student.nis || "—"}</td><td>{state.master.classes.find(item => item.id === row.student.classId)?.name || "—"}</td><td>{row.period}</td><td><span className="semester-edit-term">{state.editTerm}</span></td><td><div className="semester-edit-file ui-focus-shell"><label className="semester-edit-picker"><span>Pilih PDF</span><input type="file" accept="application/pdf,.pdf" aria-label={`PDF ${state.editTerm} ${row.student.nama}`} onChange={event => { state.chooseEdit(row.id, event.target.files?.[0] || null); event.target.value = ""; }} /></label><span className="semester-edit-filename" title={file?.name}>{file?.name || "Belum dipilih"}</span>{file && <button type="button" aria-label={`Hapus PDF ${state.editTerm} ${row.student.nama}`} onClick={() => state.chooseEdit(row.id, null)}>×</button>}</div></td></tr>; })}</tbody></table></div>
      <p className="data-note">PDF opsional per siswa. File yang dipilih masuk antrean OCR; identitas siswa pilihan masih harus diverifikasi sebelum arsip diganti.</p>
    </form>
  </FormDialog>;
  return <FormDialog title={`Upload PDF ${state.reportTitle} Batch`} subtitle="Pilih semester dan beberapa PDF untuk antrean pemeriksaan." onClose={state.closeBatch} className="semester-report-upload" footer={<><button type="button" onClick={state.closeBatch}>Batal</button><button type="submit" form={formId} className="data-primary">Masukkan Antrean</button></>}>
    <form id={formId} className="data-editor" onSubmit={event => { event.preventDefault(); state.addBatch(); }}>
      <div className="data-detail-grid">
        <label>Tahun Ajaran<select aria-label="Tahun ajaran batch" value={state.period} onChange={event => state.setPeriod(event.target.value)}><option value="">Pilih tahun ajaran</option>{state.periods.map(year => <option key={year} value={year}>{year}</option>)}</select></label>
        <label>Semester<select aria-label="Semester batch" value={state.term} onChange={event => state.setTerm(event.target.value)}><option value="">Pilih semester</option>{state.terms.map(term => <option key={term} value={term}>{term}</option>)}</select></label>
        <label className="semester-report-file-field">File PDF (bisa pilih beberapa)<input type="file" accept="application/pdf,.pdf" multiple onChange={event => { state.choose([...event.target.files]); event.target.value = ""; }} /></label>
      </div>
      <p className="data-note">Maksimal {MAX_REPORT_BATCH_FILES} file per batch, {MAX_REPORT_PDF_BYTES / 1024 / 1024} MB per PDF. Identitas belum diverifikasi. Pencocokan siswa melalui OCR belum tersedia sebelum backend dibuat.</p>
      {state.files.length > 0 && <ul className="semester-report-file-list" aria-label="File yang dipilih">{state.files.map((file, index) => <li key={`${file.name}-${index}`}><span>{file.name}</span><small>{Math.max(1, Math.ceil(file.size / 1024))} KB</small></li>)}</ul>}
    </form>
  </FormDialog>;
}
