import AccountPasswordCell from "@/components/ui/AccountPasswordCell";

export default function TeacherPasswordCell({ teacher, visible, onToggle, onReset }) {
  return <AccountPasswordCell name={teacher.nama} password={teacher.passwordPreview} visible={visible} onToggle={onToggle} onReset={onReset} />;
}
