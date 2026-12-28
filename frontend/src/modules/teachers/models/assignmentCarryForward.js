import { validateAssignment } from "./teacherAssignment";
import { teacherAssignmentUnavailableReason } from "@/utils/teacherEmployment";

export function createCarryForwardItems(sourceYear, teacherIds, wali, coordinator) {
  const ids = new Set(teacherIds);
  return [
    ...wali.filter(row => row.year === sourceYear && ids.has(row.teacherId)).map(row => ({ kind: "wali", teacherId: row.teacherId, className: row.className })),
    ...coordinator.filter(row => row.year === sourceYear && ids.has(row.teacherId)).map(row => ({ kind: "coordinator", teacherId: row.teacherId, roleId: row.roleId })),
  ].map(row => ({ ...row, id: JSON.stringify([row.kind, row.teacherId, row.className || row.roleId]) }));
}

export function planAssignmentCarryForward({ items, checkedIds, sourceYear, targetYear, teachers, master, coordinators }) {
  const source = master.years.find(row => row.name === sourceYear), target = master.years.find(row => row.name === targetYear);
  const issue = !target ? "Tahun ajaran aktif belum tersedia." : !source || source.start >= target.start ? "Pilih penugasan dari satu tahun sebelum tahun aktif." : "";
  const checked = new Set(checkedIds), wali = [], coordinator = [];
  const entries = items.map(item => {
    const teacher = teachers.find(row => row.id === item.teacherId);
    const role = coordinators.roles.find(row => row.id === item.roleId);
    const label = item.kind === "wali" ? item.className : role?.jabatan || "Jabatan tidak tersedia";
    const sourceExists = item.kind === "wali"
      ? master.assignments.some(row => row.year === sourceYear && row.teacherId === item.teacherId && row.className === item.className)
      : coordinators.assignments.some(row => row.year === sourceYear && row.teacherId === item.teacherId && row.roleId === item.roleId);
    let reason = issue || (!teacher ? "Guru tidak tersedia." : teacherAssignmentUnavailableReason(teacher) || (!sourceExists ? "Penugasan sumber sudah berubah. Buka ulang pratinjau." : ""));
    const draft = { teacherId: item.teacherId, year: targetYear, ...(item.kind === "wali" ? { className: item.className } : { roleId: item.roleId }) };
    if (!reason && item.kind === "wali") {
      const duplicate = master.assignments.some(row => row.year === targetYear && row.teacherId === item.teacherId && row.className === item.className);
      reason = duplicate ? "Sudah ada pada tahun aktif." : validateAssignment(draft, teachers, master.assignments, master, { allowMove: false });
    } else if (!reason) {
      reason = !role ? "Jabatan tidak tersedia." : coordinators.assignments.some(row => row.year === targetYear && row.teacherId === item.teacherId && row.roleId === item.roleId) ? "Sudah ada pada tahun aktif." : "";
    }
    const blocked = Boolean(reason);
    if (checked.has(item.id) && !reason) {
      if (item.kind === "wali") {
        reason = validateAssignment(draft, teachers, [...master.assignments, ...wali], master, { allowMove: false });
        if (!reason) wali.push(draft);
      } else coordinator.push(draft);
    }
    return { ...item, teacherName: teacher?.nama || "Guru tidak tersedia", label, reason, blocked, checked: checked.has(item.id) };
  });
  const selected = entries.filter(row => row.checked);
  return { entries, wali, coordinator, issue: issue || selected.find(row => row.reason)?.reason || (!selected.length ? "Pilih minimal satu penugasan yang akan disalin." : "") };
}
