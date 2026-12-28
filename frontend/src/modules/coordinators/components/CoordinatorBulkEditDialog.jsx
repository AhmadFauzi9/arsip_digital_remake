import { useId } from "react";
import FormDialog from "@/components/ui/FormDialog";
import Icon from "@/components/ui/Icon";
import InfoHint from "@/components/ui/InfoHint";
import MultiSelectInput from "@/components/ui/MultiSelectInput";
import { teacherAssignmentUnavailableReason } from "@/utils/teacherEmployment";

export default function CoordinatorBulkEditDialog({ state }) {
  const formId = useId();
  return <FormDialog title="Edit Jabatan Terpilih" className="coordinator-bulk-dialog" onClose={state.closeDialog} footer={<>
    <button type="button" onClick={state.closeDialog}>Batal</button>
    <button type="submit" form={formId} className="data-primary"><Icon name="floppy-disk" />Simpan Semua</button>
  </>}>
    <form id={formId} className="data-editor" onSubmit={state.saveBulk}>
      <div className="coordinator-dialog-context"><span>Tahun {state.year} · {state.bulkDrafts.length} jabatan</span><InfoHint label="Informasi edit jabatan terpilih" title="Penugasan beberapa jabatan"><p>Tambahkan satu atau beberapa guru pada setiap jabatan. Guru yang sama boleh mengisi jabatan berbeda. Kosongkan seluruh guru untuk melepas penugasan tahun ini; jabatan tetap tersedia.</p><p>Simpan Semua memeriksa seluruh perubahan sebelum diterapkan. Guru nonaktif tidak dapat ditambahkan, tetapi penugasan lamanya dapat dipertahankan atau dilepas.</p></InfoHint></div>
      <div className="data-table-scroll coordinator-bulk-scroll" role="region" aria-label="Penugasan jabatan terpilih" tabIndex={0}>
        <table className="data-table coordinator-bulk-table">
          <thead><tr><th scope="col">No</th><th scope="col">Jabatan</th><th scope="col">Guru yang Ditugaskan</th></tr></thead>
          <tbody>{state.bulkDrafts.map((draft, index) => {
            const role = state.rows.find(row => row.id === draft.roleId);
            return <tr key={draft.roleId}><td>{index + 1}</td><th scope="row">{role?.jabatan}</th><td>
              <MultiSelectInput label={`Tambah guru untuk ${role?.jabatan}`} placeholder="Tambah guru..." values={draft.teacherIds} options={state.teachers.map(teacher => ({ value: teacher.id, label: teacher.nama + (teacherAssignmentUnavailableReason(teacher) ? " — Tidak tersedia" : ""), disabled: Boolean(teacherAssignmentUnavailableReason(teacher)) }))} onChange={teacherIds => state.changeBulkTeachers(draft.roleId, teacherIds)} removeLabel={name => `Lepas ${name} dari ${role?.jabatan}`} />
            </td></tr>;
          })}</tbody>
        </table>
      </div>
    </form>
  </FormDialog>;
}
