import { validateAssignment } from "./teacherAssignment";
import { assignmentClassKey as classKey } from "@/utils/assignments";
import { coordinatorRoleKey as roleKey } from "@/modules/coordinators/contracts";

export const INITIAL_ASSIGNMENT_HEADERS = ["Kode Guru", "Tahun Ajaran", "Jenis Penugasan", "Tujuan"];
const key = value => String(value || "").trim().toLocaleLowerCase("id-ID").replace(/\s+/g, " ");

export function planInitialTeacherAssignments(records, created, teachers, master, roles) {
  const wali = [], coordinator = [], seen = new Set();
  const rows = records.map((record, index) => {
    const errors = [...record.errors], teacher = created[index];
    for (const item of record.initialAssignments || []) {
      const prefix = item.rowNumber ? `Penugasan Awal baris ${item.rowNumber}: ` : "";
      const reject = message => errors.push(prefix + message);
      const year = master.years.find(row => row.name.replaceAll("/", "-") === String(item.year).trim().replaceAll("/", "-"))?.name;
      if (!year) { reject("Tahun ajaran belum tersedia."); continue; }
      const kind = key(item.kind);
      if (kind === "wali kelas") {
        const matches = master.classes.filter(row => classKey(row.name) === classKey(item.target));
        if (matches.length !== 1) { reject("Kelas tidak tersedia atau ambigu."); continue; }
        const draft = { year, className: matches[0].name, teacherId: teacher.id };
        const duplicate = `${teacher.id}|${year}|wali`;
        if (seen.has(duplicate)) { reject("Satu guru hanya boleh satu penugasan wali kelas per tahun."); continue; }
        const issue = validateAssignment(draft, [...teachers, ...created], [...master.assignments, ...wali], master, { allowMove: false });
        if (issue) { reject(issue); continue; }
        seen.add(duplicate); wali.push(draft);
      } else if (["koordinator", "jabatan", "jabatan / koordinator"].includes(kind)) {
        const matches = roles.filter(row => row.id === item.target || roleKey(row.jabatan) === roleKey(item.target));
        if (matches.length !== 1) { reject("Jabatan/koordinator belum tersedia atau ambigu. Tambahkan melalui menu Koordinator."); continue; }
        const roleId = matches[0].id, duplicate = `${teacher.id}|${year}|${roleId}`;
        if (seen.has(duplicate)) { reject("Penugasan jabatan/koordinator berulang."); continue; }
        seen.add(duplicate); coordinator.push({ year, roleId, teacherId: teacher.id });
      } else reject("Jenis Penugasan harus Wali Kelas atau Koordinator.");
    }
    return { ...record, errors };
  });
  return { rows, wali, coordinator };
}

export function initialAssignmentsFromForm(draft) {
  return [
    ...(draft.className ? [{ kind: "Wali Kelas", year: draft.year, target: draft.className }] : []),
    ...draft.roleIds.map(target => ({ kind: "Koordinator", year: draft.year, target })),
  ];
}

export function teacherAssignmentsForYear(teacherId, year, wali, coordinator, roles) {
  const roleNames = new Map(roles.map(role => [role.id, role.jabatan]));
  return {
    wali: wali.filter(row => row.teacherId === teacherId && row.year === year).map(row => row.className),
    roles: coordinator.filter(row => row.teacherId === teacherId && row.year === year).map(row => roleNames.get(row.roleId)).filter(Boolean),
  };
}
