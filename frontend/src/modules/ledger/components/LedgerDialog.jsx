import { useMemo } from "react";
import FormDialog from "@/components/ui/FormDialog";
import StaticField from "@/components/ui/StaticField";
import ReportPreviewDialog from "./ReportPreviewDialog";

export default function LedgerDialog({ state }) {
  const { dialog } = state;
  const entries = useMemo(() => dialog?.reportRows?.map(student => ({ student, context: dialog.context })) || [], [dialog]);
  if (!dialog) return null;
  const { kind, row, context } = dialog, report = ["report", "reports"].includes(kind), importing = kind === "import";
  if (report) return <ReportPreviewDialog entries={entries} initialStudentId={row?.id} single={Boolean(row)} onClose={state.close} onPrint={(source, index) => state.output("report", source, index)} busy={state.busy} />;
  const title = importing ? "Impor DKN Excel" : kind === "lock" ? "Kunci Leger" : "Buka Kunci Leger";
  return <FormDialog title={title} subtitle={`${context.klass.name} · ${context.period.year} · ${context.period.semester}`} onClose={state.close} closeDisabled={state.busy} className={report ? "ledger-report-dialog" : ""} footer={<>
    <button type="button" onClick={state.close} disabled={state.busy}>Batal</button><button type="button" className="data-primary" onClick={state.confirm}>{importing ? "Terapkan" : kind === "lock" ? "Kunci" : "Buka Kunci"}</button>
  </>}>
    <div className="data-editor">{importing ? <><StaticField label="Kelas" value={context.klass.name} /><label>Mata Pelajaran<select aria-label="Mapel impor DKN" disabled={state.busy} value={state.importSubject} onChange={event => state.setImportSubject(event.target.value)}><option value="">Pilih mata pelajaran</option>{context.subjects.map(subject => <option key={subject.id} value={subject.id}>{subject.name}</option>)}</select></label><button type="button" className="data-secondary" onClick={state.template}>Unduh Template DKN</button><label>Excel DKN<input type="file" accept=".xlsx" aria-label="Excel DKN leger" disabled={state.busy || !state.importSubject} onChange={event => { state.read(event.target.files[0]); event.target.value = ""; }} /></label><p className="data-note">{state.busy ? "Memeriksa Excel..." : state.imported ? `${state.imported.count} siswa valid. Nilai akhir dihitung dari UH/STS. Klik Terapkan.` : "Pilih mapel, unduh template kelas ini dan isi nilai. NIS, nama serta periode diperiksa sebelum seluruh batch diterapkan."}</p></>
      : <p className="data-note">{kind === "lock" ? `Kunci seluruh leger kelas ini? Semua ${context.rows.length} siswa harus memiliki nilai lengkap untuk ${context.subjects.length} mata pelajaran aktif. Perubahan dan pengiriman Setor Nilai kelas ini juga diblokir sampai kunci dibuka.` : "Buka kunci untuk memperbaiki nilai atau menerima setoran ulang? Periksa kembali seluruh nilai sebelum mengunci ulang. Tindakan ini belum menerbitkan atau memperbarui PDF raport."}</p>}</div>
  </FormDialog>;
}
