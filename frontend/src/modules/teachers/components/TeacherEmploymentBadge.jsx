import { teacherEmploymentStatus } from "@/utils/teacherEmployment";

export default function TeacherEmploymentBadge({ teacher }) {
  const status = teacherEmploymentStatus(teacher);
  return <span className="teacher-status teacher-employment-badge" data-employment={status}>{status}</span>;
}
