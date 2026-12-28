import { teacherChoiceLabel } from "@/utils/teacherCode";
import { useId } from "react";
import FormDialog from "@/components/ui/FormDialog";
import StaticField from "@/components/ui/StaticField";
import Icon from "@/components/ui/Icon";
import Avatar from "@/components/ui/Avatar";
import WaliBulkDialog from "./WaliBulkDialog";
import WaliWorkbookDialog from "./WaliWorkbookDialog";
import TeacherAccountDialog from "./TeacherAccountDialog";

export default function WaliKelasDialog({ state }) {
  const formId = useId();
  const { dialog, draft, draftTeacher } = state;
  if (!dialog) return null;
  if (dialog.kind.startsWith("bulk-")) return <WaliBulkDialog state={state} />;
  if (["import", "export"].includes(dialog.kind)) return <WaliWorkbookDialog state={state} />;
  if (dialog.kind === "password" || dialog.kind === "status") return <TeacherAccountDialog kind={dialog.kind} teacher={dialog.teacher} onClose={state.closeDialog} onConfirm={state.confirmAccount} />;
  const form = dialog.kind === "edit", row = dialog.row;
  const title = dialog.kind === "detail" ? "Detail Wali Kelas" : dialog.kind === "remove" ? "Akhiri Penugasan Wali Kelas" : "Edit Wali Kelas";
  return <FormDialog title={title} subtitle={form ? `Kelas ${draft.className} · Tahun Ajaran ${state.year}` : undefined} className={form ? "wali-edit-dialog" : ""} onClose={state.closeDialog} footer={<>
    <button type="button" onClick={state.closeDialog}>{dialog.kind === "detail" ? "Tutup" : "Batal"}</button>
    {form ? <button type="submit" form={formId} className="data-primary"><Icon name="floppy-disk" />Simpan</button>
      : dialog.kind === "remove" ? <button type="button" className="data-danger" onClick={state.remove}>Akhiri Penugasan</button>
        : <button type="button" className="data-primary" onClick={() => state.openForm(row)}>Edit Penugasan</button>}
  </>}>
    {form ? <form id={formId} className="data-editor wali-assignment-form" onSubmit={state.save}>
      <label>Pilih Wali Kelas<select aria-label="Wali Kelas" required value={draft.teacherId} onChange={event => state.change("teacherId", event.target.value)}><option value="">Pilih guru</option>{state.teacherOptions.map(teacher => <option key={teacher.id} value={teacher.id} disabled={teacher.disabled}>{teacherChoiceLabel(teacher)}{teacher.occupied ? ` — Wali ${teacher.occupied}` : teacher.unavailable ? " — Tidak tersedia" : ""}</option>)}</select></label>
      {draftTeacher && <section className="wali-edit-teacher-card" aria-label="Guru terpilih">
        <div className="wali-edit-profile"><Avatar name={draftTeacher.nama} size={44} className="wali-avatar" /><div><strong>{draftTeacher.nama}</strong><span>Guru terpilih</span></div></div>
        <div className="wali-edit-identity">
        <StaticField label="NIP / NIY" value={draftTeacher?.nip_niy} />
        <StaticField label="Nomor HP" value={draftTeacher?.no_hp} />
        </div>
      </section>}
    </form> : dialog.kind === "remove" ? <div className="wali-remove"><p>Akhiri penugasan <strong>{row.teacher?.nama || "guru ini"}</strong> sebagai wali <strong>{row.className}</strong> pada tahun <strong>{state.year}</strong>?</p><p>Catatan tugas ini tetap tersedia di Riwayat Penugasan. Penugasan tahun lain tidak berubah.</p></div>
      : <dl className="data-detail-grid">{[
        ["Kelas", row.className], ["Tahun Ajaran", state.year], ["Nama", row.teacher?.nama], ["NIP / NIY", row.teacher?.nip_niy], ["Nomor HP", row.teacher?.no_hp], ["Username", row.teacher?.username], ["Status Akun", row.teacher?.active ? "Aktif" : "Nonaktif"],
      ].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value || "—"}</dd></div>)}</dl>}
  </FormDialog>;
}
