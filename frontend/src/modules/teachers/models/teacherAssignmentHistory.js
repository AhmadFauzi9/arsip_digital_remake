import { teacherAssignmentsForYear } from "./teacherIntake";

export function buildTeacherAssignmentHistory(teachers, wali, coordinator, roles) {
  const teacherMap = new Map(teachers.map(teacher => [teacher.id, teacher]));
  const roleIds = new Set(roles.map(role => role.id)), pairs = new Map();
  for (const assignment of [...wali, ...coordinator.filter(row => roleIds.has(row.roleId))]) {
    if (teacherMap.has(assignment.teacherId)) pairs.set(`${assignment.teacherId}|${assignment.year}`, assignment);
  }
  return [...pairs].map(([id, assignment]) => ({ id, year: assignment.year, teacher: teacherMap.get(assignment.teacherId),
    ...teacherAssignmentsForYear(assignment.teacherId, assignment.year, wali, coordinator, roles),
  })).sort((a, b) => b.year.localeCompare(a.year, "id", { numeric: true }) || a.teacher.nama.localeCompare(b.teacher.nama, "id"));
}

export function filterTeacherAssignmentHistory(rows, year, query) {
  const needle = query.trim().toLocaleLowerCase("id-ID");
  return rows.filter(row => (!year || row.year === year) &&
    [row.teacher.nama, row.teacher.nip_niy, row.teacher.username, row.year, ...row.wali, ...row.roles].join(" ").toLocaleLowerCase("id-ID").includes(needle));
}
