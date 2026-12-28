"use client";
import { useEffect, useRef, useState } from "react";
import FormDialog from "@/components/ui/FormDialog";
import StudentReportPreview from "./StudentReportPreview";
import { useReportSettings } from "@/modules/report-settings/context";
import { reportPrintIssue } from "@/modules/report-settings/models/reportSettings";
import { useFeedback } from "@/components/ui/FeedbackProvider";

// Each entry retains its class context: ranking and class size never use a filtered roster.
export default function ReportPreviewDialog({ entries, single = false, initialStudentId, onClose, onPrint, busy = false }) {
  const source = useRef(null), [index, setIndex] = useState(0);
  const settings = useReportSettings(), notify = useFeedback();
  const [snapshot] = useState(() => entries.map(entry => ({ token: settings.reportToken(entry.context), configuration: settings.configuration(entry.context) })));
  function print() {
    if (entries.some((entry, i) => snapshot[i]?.token !== settings.reportToken(entry.context))) return notify("Pengaturan raport, wali atau periode berubah. Tutup pratinjau dan buka kembali.", "validation");
    const target = single ? [entries[index]] : entries, configurations = single ? [snapshot[index].configuration] : snapshot.map(item => item.configuration);
    const error = reportPrintIssue(target, configurations); if (error) return notify(error, "validation");
    onPrint(source.current, single ? index : null);
  }
  useEffect(() => { setIndex(Math.max(0, entries.findIndex(entry => entry.student.id === initialStudentId))); }, [entries, initialStudentId]);
  const active = entries[index] || entries[0];
  if (!active) return null;
  return <FormDialog title="Pratinjau Raport" subtitle={`${active.context.klass.name} · ${active.context.period.year} · ${active.context.period.semester}`} onClose={onClose} closeDisabled={busy} className="ledger-report-dialog" footer={<>
    <button type="button" onClick={onClose} disabled={busy}>Tutup</button><button type="button" className="data-primary" disabled={busy} onClick={print}>{busy ? "Menyiapkan..." : "Cetak / Simpan PDF"}</button>
  </>}><div className="data-editor">
    <div className="ledger-report-navigation"><button type="button" disabled={busy || index <= 0} onClick={() => setIndex(value => value - 1)}>Siswa sebelumnya</button><span>{index + 1} / {entries.length}</span><button type="button" disabled={busy || index >= entries.length - 1} onClick={() => setIndex(value => value + 1)}>Siswa berikutnya</button></div>
    <p className="data-note">{single ? "Cetak siswa yang sedang ditampilkan." : `${entries.length} siswa sesuai filter akan dicetak.`} Pratinjau frontend; identitas sekolah dan tanda tangan yang belum diatur memakai tempat kosong.</p>
    <div ref={source} className="ledger-report-pages">{entries.map(({ student, context }, i) => <section key={`${context.klass.id}-${student.id}`} className="ledger-report-document" hidden={i !== index}><StudentReportPreview context={context} student={student} configuration={snapshot[i]?.configuration} /></section>)}</div>
  </div></FormDialog>;
}
