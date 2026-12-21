import { useEffect, useId, useRef } from "react";
import FormDialog from "@/components/ui/FormDialog";
import Icon from "@/components/ui/Icon";
import { TEACHER_EDIT_FIELDS } from "../models/teachers";
import TeacherFieldInput from "./TeacherFieldInput";

export default function TeacherBulkEditDialog({ state }) {
  const formId = useId(), tableRef = useRef(null);
  useEffect(() => {
    if (state.bulkInvalidId) tableRef.current?.querySelector(`[data-teacher-id="${state.bulkInvalidId}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [state.bulkInvalidId]);
  return <FormDialog title="Edit Guru Terpilih" className="teacher-bulk-dialog" onClose={state.closeDialog} footer={<>
    <button type="button" onClick={state.closeDialog}>Batal</button>
    <button type="submit" form={formId} className="data-primary"><Icon name="floppy-disk" />Simpan Semua</button>
  </>}>
    <form id={formId} className="data-editor" onSubmit={state.save} noValidate>
      <p className="teacher-bulk-count">{state.bulkDrafts.length} guru dipilih</p>
      <div className="data-table-scroll teacher-bulk-scroll" role="region" aria-label="Biodata guru terpilih" tabIndex={0}>
        <table className="data-table teacher-bulk-table" ref={tableRef}>
          <caption className="sr-only">Edit biodata semua guru terpilih, satu guru per baris</caption>
          <thead><tr><th scope="col">No</th>{TEACHER_EDIT_FIELDS.map(field => <th scope="col" key={field.key}>{field.label}</th>)}</tr></thead>
          <tbody>{state.bulkDrafts.map((row, index) => <tr key={row.id} data-teacher-id={row.id} className={state.bulkInvalidId === row.id ? "has-error" : undefined}>
            <td>{index + 1}</td>{TEACHER_EDIT_FIELDS.map(field => <td key={field.key}><TeacherFieldInput field={field} label={`${field.label} guru ${index + 1}`} value={row[field.key]} today={state.today} onChange={value => state.changeBulkTeacher(row.id, field.key, value)} /></td>)}
          </tr>)}</tbody>
        </table>
      </div>
    </form>
  </FormDialog>;
}
