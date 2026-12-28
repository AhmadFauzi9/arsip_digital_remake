import AccountPasswordCell from "@/components/ui/AccountPasswordCell";

export default function TeacherPasswordCell({ teacher, visible, onToggle, onReset, children }) {
  return <AccountPasswordCell name={teacher.nama} password={teacher.passwordPreview} visible={visible} onToggle={onToggle} onReset={onReset}>{children}</AccountPasswordCell>;
}
