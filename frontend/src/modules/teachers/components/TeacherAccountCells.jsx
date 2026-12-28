import TeacherPasswordCell from "./TeacherPasswordCell";
import Icon from "@/components/ui/Icon";

export default function TeacherAccountCells({ teacher, visible, onToggle, onReset, onDeactivate }) {
  if (!teacher) return <><td>—</td><td>—</td></>;
  if (!teacher.active) return <td colSpan={2} className="teacher-account-inactive"><span className="teacher-status" aria-label="Status akun: Nonaktif">Akun Nonaktif</span></td>;
  return <>
    <td>{teacher.username}</td>
    <td><TeacherPasswordCell teacher={teacher} visible={visible} onToggle={onToggle} onReset={onReset}>{onDeactivate && <button type="button" data-ui-tooltip="Nonaktifkan akun" aria-label={`Nonaktifkan akun ${teacher.nama}`} onClick={onDeactivate}><Icon name="lock" /></button>}</TeacherPasswordCell></td>
  </>;
}
