import { useId } from "react";
import ClearableInput from "@/components/ui/ClearableInput";
import FormDialog from "@/components/ui/FormDialog";
import InfoHint from "@/components/ui/InfoHint";
import StaticField from "@/components/ui/StaticField";
import CoordinatorWorkbookDialog from "./CoordinatorWorkbookDialog";
import CoordinatorTeacher from "./CoordinatorTeacher";
import CoordinatorBulkEditDialog from "./CoordinatorBulkEditDialog";

export default function CoordinatorDialog({ state }) {
  const formId = useId();
  const { dialog, draft } = state;
  if (!dialog) return null;
  if (dialog.kind === "bulk-edit") return <CoordinatorBulkEditDialog state={state} />;
  if (["import", "export"].includes(dialog.kind)) return <CoordinatorWorkbookDialog state={state} />;
  if (dialog.kind === "create-role") return <FormDialog title="Tambah Koordinator" onClose={state.closeDialog} footer={<>
    <button type="button" onClick={state.closeDialog}>Batal</button>
    <button type="submit" form={formId} className="data-primary">Simpan</button>
  </>}>
    <form id={formId} className="data-editor" onSubmit={state.addRole}>
      <label>Nama Koordinator<ClearableInput aria-label="Nama koordinator" clearLabel="Nama koordinator" required maxLength={200} placeholder="Contoh: Koordinator BP/BK 2" value={state.roleName} onValueChange={state.setRoleName} /></label>
    </form>
  </FormDialog>;
  if (dialog.kind === "members") {
    const role = state.rows.find(row => row.id === dialog.roleId);
    if (!role) return null;
    return <FormDialog title="Guru yang Ditugaskan" onClose={state.closeDialog} footer={<>
      <button type="button" onClick={state.closeDialog}>Tutup</button>
      <button type="button" className="data-primary" onClick={() => state.openForm(role)}>Atur Penugasan</button>
    </>}>
      <div className="coordinator-detail-heading"><strong>{role.jabatan}</strong><span>Tahun {state.year} · {role.teachers.length} guru</span></div>
      <div className="coordinator-members-list" role="list" aria-label="Daftar guru yang ditugaskan">{role.teachers.map(teacher => <div role="listitem" key={teacher.id}><CoordinatorTeacher teacher={teacher} /></div>)}</div>
    </FormDialog>;
  }
  const removing = dialog.kind === "remove";
  return <FormDialog title={removing ? "Hapus Penugasan Koordinator" : "Penugasan Koordinator"} onClose={state.closeDialog} footer={<>
    <button type="button" onClick={state.closeDialog}>Batal</button>
    {removing ? <button type="button" className="data-danger" onClick={state.remove}>Hapus Penugasan</button> : <button type="submit" form={formId} className="data-primary">Simpan Penugasan</button>}
  </>}>
    {removing ? <><p className="coordinator-confirm">Lepas seluruh guru dari jabatan berikut pada tahun {state.year}? Jabatan dan penugasan tahun lain tetap tersedia.</p><ul className="coordinator-targets">{dialog.targets.map(row => <li key={row.id}><strong>{row.jabatan}</strong><span>{row.teachers.map(teacher => teacher.nama).join(", ")}</span></li>)}</ul></>
      : <form id={formId} className="data-editor" onSubmit={state.save}>
        <div className="data-form-grid">
          <label className="data-field-full">Nama Koordinator<ClearableInput aria-label="Nama koordinator" clearLabel="Nama koordinator" required maxLength={200} value={draft.jabatan || ""} onValueChange={state.changeRoleName} /></label>
          <StaticField className="data-field-full" label="Tahun Ajaran" value={state.year} />
        </div>
        <fieldset className="coordinator-teacher-picker"><legend>Guru yang Ditugaskan <InfoHint label="Informasi penugasan guru" title="Penugasan per tahun"><p>Perubahan Nama Koordinator berlaku lintas tahun. Penugasan guru hanya berubah pada tahun yang dipilih.</p><p>Satu jabatan dapat diisi beberapa guru, dan satu guru dapat memegang beberapa jabatan. Centang guru dari Data Guru. Identitasnya mengikuti perubahan di Data Guru.</p><p>Guru nonaktif tidak dapat menerima penugasan baru. Menghapus centang melepas guru dari jabatan pada tahun ini.</p></InfoHint></legend>
          <ClearableInput aria-label="Cari guru penugasan" type="search" placeholder="Cari nama, NIP atau username..." value={state.teacherQuery} onValueChange={state.setTeacherQuery} />
          <div className="coordinator-picker-summary">{draft.teacherIds.length} guru dipilih</div>
          <div className="coordinator-picker-options" role="group" aria-label="Pilih guru koordinator">{state.teacherOptions.map(teacher => <label className={"coordinator-teacher-option" + (teacher.disabled ? " is-disabled" : "")} key={teacher.id}>
            <input type="checkbox" aria-label={"Pilih guru " + teacher.nama} checked={draft.teacherIds.includes(teacher.id)} disabled={teacher.disabled} onChange={() => state.toggleTeacher(teacher.id)} /><span><strong>{teacher.nama}</strong><small>{teacher.nip_niy || teacher.username}{!teacher.active ? " · Akun nonaktif" : ""}</small></span>
          </label>)}{!state.teacherOptions.length && <p className="coordinator-unassigned">Tidak ada guru sesuai pencarian.</p>}</div>
        </fieldset>
      </form>}
  </FormDialog>;
}
