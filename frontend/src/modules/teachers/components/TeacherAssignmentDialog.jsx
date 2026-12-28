import { useId } from "react";
import FormDialog from "@/components/ui/FormDialog";
import { teacherAssignmentUnavailableReason } from "@/utils/teacherEmployment";
import Icon from "@/components/ui/Icon";
import useTeacherAssignmentController from "../controllers/useTeacherAssignmentController";

export default function TeacherAssignmentDialog({ state, teacher }) {
  const formId = useId();
  const assignment = useTeacherAssignmentController(state, teacher);
  const { draft } = assignment;
  return <FormDialog title="Penugasan Wali Kelas" onClose={state.closeDialog} footer={<>
    <button type="button" onClick={state.closeDialog}>Batal</button><button type="submit" form={formId} className="data-primary" disabled={!draft.teacherId || !draft.className}><Icon name="floppy-disk" />Simpan Penugasan</button>
  </>}>
    <form id={formId} className="data-editor" onSubmit={assignment.save}>
      <div className="data-form-grid">
        <label className="data-field-full">Guru<select aria-label="Guru" required value={draft.teacherId} onChange={event => assignment.changeTeacher(event.target.value)}><option value="">Pilih guru</option>{state.teachers.map(item => <option key={item.id} value={item.id} disabled={Boolean(teacherAssignmentUnavailableReason(item) && !state.assignments.some(row => row.teacherId === item.id && row.year === draft.year && row.className === draft.className))}>{item.nama}{teacherAssignmentUnavailableReason(item) ? " (Tidak tersedia)" : ""}</option>)}</select></label>
        <label>Tahun Ajaran<select aria-label="Tahun Ajaran" required value={draft.year} onChange={event => assignment.changeYear(event.target.value)}>{assignment.yearOptions.map(year => <option key={year}>{year}</option>)}</select></label>
        <label>Kelas<select aria-label="Kelas" required value={draft.className} onChange={event => assignment.changeClass(event.target.value)}><option value="">Pilih kelas</option>{assignment.classOptions.map(className => {
          const occupied = assignment.currentAssignments.find(row => row.className === className && row.teacherId !== Number(draft.teacherId));
          return <option key={className} value={className} disabled={Boolean(occupied)}>{className}{occupied ? ` — ${occupied.nama}` : ""}</option>;
        })}</select></label>
      </div>
      {assignment.currentAssignments.length > 0 && <div className="teacher-assignment-list"><h3>Penugasan {draft.year}</h3><dl>{assignment.currentAssignments.map(row => <div key={row.className}><dt>{row.className}</dt><dd>{row.nama}</dd></div>)}</dl></div>}
      <p className="data-note">Daftar kelas dan tahun mengikuti Pengaturan Master. Satu guru memegang satu kelas per tahun ajaran. Perubahan hanya sementara.</p>
    </form>
  </FormDialog>;
}
