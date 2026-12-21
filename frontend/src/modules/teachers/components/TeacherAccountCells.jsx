import TeacherPasswordCell from "./TeacherPasswordCell";

export default function TeacherAccountCells({ teacher, visible, onToggle, onReset }) {
  if (!teacher) return <><td>—</td><td>—</td></>;
  return <>
    <td>{teacher.active ? teacher.username : ""}</td>
    <td>{teacher.active && <TeacherPasswordCell teacher={teacher} visible={visible} onToggle={onToggle} onReset={onReset} />}</td>
  </>;
}
