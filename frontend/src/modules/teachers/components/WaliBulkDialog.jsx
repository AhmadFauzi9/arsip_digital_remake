import { teacherChoiceLabel } from "@/utils/teacherCode";
import { useId } from "react";
import FormDialog from "@/components/ui/FormDialog";
import InfoHint from "@/components/ui/InfoHint";
import { teacherAssignmentUnavailableReason } from "@/utils/teacherEmployment";

export default function WaliBulkDialog({ state }) {
  const formId = useId(), removing = state.dialog.kind === "bulk-remove";
  const targets = new Set(state.bulkDraft.map(row => row.className));
  return <FormDialog title={removing ? "Akhiri Penugasan Terpilih" : "Edit Penugasan Terpilih"} className={removing ? "" : "wali-bulk-dialog"} onClose={state.closeDialog} footer={<>
    <button type="button" onClick={state.closeDialog}>Batal</button>
    <button type="submit" form={formId} className={removing ? "data-danger" : "data-primary"}>{removing ? "Akhiri Penugasan" : "Simpan"}</button>
  </>}>
    <form id={formId} className="data-editor" onSubmit={state.saveBulk}>
      <div className={`wali-dialog-context${!removing ? " wali-bulk-context" : ""}`}><span className={!removing ? "wali-bulk-year" : ""}>{state.year}</span>{!removing && <span className="wali-bulk-count">{state.bulkDraft.length} kelas</span>}<InfoHint label="Informasi aksi massal" title="Penugasan terpilih"><p>Perubahan berlaku pada kelas terpilih dan tahun ini. Mengosongkan wali melepas penugasannya. Akun guru dan penugasan tahun lain tetap tersimpan.</p><p>Setiap guru hanya dapat memegang satu kelas pada tahun yang sama. Seluruh perubahan diperiksa sebelum diterapkan.</p></InfoHint></div>
      {removing ? <><p className="wali-remove">Akhiri penugasan untuk {state.bulkDraft.length} kelas berikut?</p><ul className="wali-target-list">{state.dialog.targets.map(row => <li key={row.id}><strong>{row.className}</strong><span>{row.teacher?.nama || "Guru tidak tersedia"}</span></li>)}</ul></>
        : <div className="wali-bulk-editor"><div className="wali-bulk-columns" aria-hidden="true"><span>Kelas</span><span>Wali Kelas</span></div>{state.bulkDraft.map(row => {
          const current = state.assignments.find(item => item.year === state.year && item.className === row.className);
          return <div key={row.className} className="wali-bulk-row"><strong>{row.className}</strong><label><span className="sr-only">Wali {row.className}</span><select aria-label={`Wali ${row.className}`} value={row.teacherId} onChange={event => state.changeBulk(row.className, event.target.value)}><option value="">Tanpa wali</option>{state.teachers.map(item => {
            const elsewhere = state.assignments.find(assignment => assignment.year === state.year && assignment.teacherId === item.id && !targets.has(assignment.className));
            return <option key={item.id} value={item.id} disabled={Boolean(elsewhere || (teacherAssignmentUnavailableReason(item) && current?.teacherId !== item.id))}>{teacherChoiceLabel(item)}{elsewhere ? ` — Wali ${elsewhere.className}` : teacherAssignmentUnavailableReason(item) ? " — Tidak tersedia" : ""}</option>;
          })}</select></label></div>;
        })}</div>}
    </form>
  </FormDialog>;
}
