import { useId } from "react";
import FormDialog from "@/components/ui/FormDialog";
import Icon from "@/components/ui/Icon";
import { TEACHER_EDIT_FIELDS, teacherDetailRows } from "../models/teachers";
import TeacherFieldInput from "./TeacherFieldInput";
import TeacherBulkEditDialog from "./TeacherBulkEditDialog";
import TeacherImportDialog from "./TeacherImportDialog";
import TeacherExportDialog from "./TeacherExportDialog";
import TeacherAssignmentDialog from "./TeacherAssignmentDialog";
import TeacherAccountDialog from "./TeacherAccountDialog";
import TeacherInitialAssignments from "./TeacherInitialAssignments";
import TeacherAssignmentsDetail from "./TeacherAssignmentsDetail";

export default function TeacherDialogs({ state }) {
  const formId = useId();
  const { dialog, draft, today, change, closeDialog } = state;
  if (!dialog) return null;
  const { kind } = dialog;
  const teacher = dialog.teacher;
  if (kind === "bulk-edit") return <TeacherBulkEditDialog state={state} />;
  if (kind === "import") return <TeacherImportDialog state={state} />;
  if (kind === "export") return <TeacherExportDialog state={state} />;
  if (kind === "assignment") return <TeacherAssignmentDialog state={state} teacher={teacher} />;
  if (kind === "password" || kind === "status") return <TeacherAccountDialog kind={kind} teacher={teacher} onClose={closeDialog} onConfirm={state.confirm} />;
  if (["create", "edit"].includes(kind)) return <FormDialog key={kind} title={kind === "create" ? "Tambah Guru" : "Edit Guru"} onClose={closeDialog} footer={<>
    <button type="button" onClick={closeDialog}>Batal</button><button type="submit" form={formId} className="data-primary"><Icon name="floppy-disk" />Simpan</button>
  </>}>
    <form id={formId} className="data-editor" onSubmit={state.save}>
      <div className="data-form-grid">
        {TEACHER_EDIT_FIELDS.map(field => <label key={field.key}>{field.label}
          <TeacherFieldInput field={field.key === "kode_guru" ? { ...field, required: kind === "create" } : field} value={draft[field.key]} today={today} onChange={value => change(field.key, value)} />
        </label>)}
      </div>
      {kind === "create" && <TeacherInitialAssignments state={state} />}
      <p className="data-note">{kind === "create" ? "Username dan sandi contoh dibuat otomatis setelah simpan." : `Username contoh: ${teacher.username}. Pengaturan akun terpisah dari biodata.`} Perubahan hanya sementara.</p>
    </form>
  </FormDialog>;

  if (kind === "view") return <FormDialog key={kind} title="Detail Guru" onClose={closeDialog} footer={<>
    <button type="button" onClick={closeDialog}>Tutup</button><button type="button" className="data-primary" onClick={() => state.openForm(teacher)}><Icon name="pen-to-square" />Edit Guru</button>
  </>}>
    <dl className="data-detail-grid">{teacherDetailRows(teacher).map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.value || "Belum diisi"}</dd></div>)}</dl>
    <TeacherAssignmentsDetail state={state} teacherId={teacher.id} />
  </FormDialog>;

  const content = { title: "Hapus Guru", text: "Hapus guru ini dari daftar contoh? Biodata dan akun contohnya akan dihapus sementara.", button: "Hapus Guru" };
  return <FormDialog key={kind} title={content.title} onClose={closeDialog} footer={<>
    <button type="button" onClick={closeDialog}>Batal</button><button type="button" className={kind === "delete" ? "data-danger" : "data-primary"} onClick={state.confirm}>{content.button}</button>
  </>}>
    <div className="data-confirm"><strong>{teacher.nama}</strong><p>{content.text}</p></div>
  </FormDialog>;
}
