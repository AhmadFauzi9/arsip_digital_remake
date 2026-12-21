import Icon from "@/components/ui/Icon";

export default function TeacherPasswordCell({ teacher, visible, onToggle, onReset }) {
  return <div className="teacher-password"><span>{visible ? teacher.passwordPreview : "••••••••"}</span>
    <button type="button" aria-label={`${visible ? "Sembunyikan" : "Lihat"} sandi contoh ${teacher.nama}`} onClick={onToggle}><Icon name={visible ? "eye-slash" : "eye"} /></button>
    <button type="button" data-ui-tooltip="Reset sandi (simulasi)" aria-label={`Reset sandi contoh ${teacher.nama}`} onClick={onReset}><Icon name="arrows-rotate" source="fontawesome" /></button>
  </div>;
}
