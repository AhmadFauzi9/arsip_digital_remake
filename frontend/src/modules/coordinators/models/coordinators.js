import source from "./organization-source.json";
import { STAFF_ASSIGNMENT_EXAMPLES } from "@/data/assignment-examples";
import { teacherAssignmentUnavailableReason } from "@/utils/teacherEmployment";

export const ORGANIZATION_SOURCE = source;
export const COORDINATOR_PAGE_SIZES = [10, 25, 50, 100];
export const coordinatorKey = value => String(value || "").trim().replace(/\s+/g, " ").toLocaleLowerCase("id-ID");
export const coordinatorRoleKey = value => coordinatorKey(value).replace(/^(?:koordinator\s+|koord(?:\.\s*|\s+))/, "");
export function normalizeCoordinatorRole(name) { return name.trim().replace(/\s+/g, " "); }
export function validateCoordinatorRole(name, roles, excludeId) {
  const normalized = normalizeCoordinatorRole(name);
  if (!normalized || normalized.length > 200) return "Nama jabatan wajib diisi, maksimal 200 karakter.";
  if (roles.some(role => role.id !== excludeId && coordinatorRoleKey(role.jabatan) === coordinatorRoleKey(normalized))) return "Jabatan tersebut sudah tersedia. Gunakan jabatan yang ada untuk mengatur penugasan.";
  return "";
}
export function createCoordinatorRoles() {
  const catalog = new Map();
  for (const row of source.rows) for (const name of row.jabatan.split(/\s*\|\s*/).filter(name => /koord/i.test(name))) {
    const key = coordinatorRoleKey(name);
    if (!catalog.has(key)) catalog.set(key, { id: "coordinator-role-" + (catalog.size + 1), jabatan: name.trim(), sourceRows: [] });
    catalog.get(key).sourceRows.push(row.sourceRow);
  }
  return [...catalog.values()];
}
export function createCoordinatorAssignmentExamples(roles) {
  const roleIds = new Map(roles.map(role => [coordinatorRoleKey(role.jabatan), role.id]));
  return STAFF_ASSIGNMENT_EXAMPLES.flatMap(({ teacherId, year, roleNames }) => roleNames.flatMap(name => {
    const roleId = roleIds.get(coordinatorRoleKey(name));
    return roleId ? [{ teacherId, year, roleId }] : [];
  }));
}
export function buildCoordinatorRows(roles, assignments, teachers, year) {
  const teacherMap = new Map(teachers.map(teacher => [teacher.id, teacher]));
  return roles.map(role => {
    const members = assignments.filter(row => row.year === year && row.roleId === role.id).map(row => teacherMap.get(row.teacherId)).filter(Boolean);
    return { ...role, teachers: members, teacherIds: members.map(teacher => teacher.id), assigned: members.length > 0 };
  });
}
export function planCoordinatorChanges(year, changes, roles, assignments, teachers, years) {
  if (!years.some(item => item.name === year)) return { issue: "Pilih tahun ajaran yang tersedia terlebih dahulu." };
  if (!changes.length) return { issue: "Pilih jabatan yang ingin diatur." };
  const seen = new Set();
  for (const change of changes) {
    if (!roles.some(role => role.id === change.roleId) || seen.has(change.roleId)) return { issue: "Jabatan tidak tersedia atau ditulis lebih dari sekali." };
    seen.add(change.roleId);
    if (!Array.isArray(change.teacherIds) || new Set(change.teacherIds).size !== change.teacherIds.length) return { issue: "Daftar guru tidak valid atau memuat guru ganda." };
    for (const id of change.teacherIds) {
      const teacher = teachers.find(item => item.id === id);
      if (!teacher) return { issue: "Guru tidak lagi tersedia di Data Guru. Buka kembali form penugasan." };
      const existing = assignments.some(row => row.year === year && row.roleId === change.roleId && row.teacherId === id);
      const unavailable = teacherAssignmentUnavailableReason(teacher);
      if (unavailable && !existing) return { issue: `${teacher.nama}: ${unavailable}` };
    }
  }
  const touched = new Set(changes.map(change => change.roleId));
  const nextRoles = roles.map(role => {
    const change = changes.find(row => row.roleId === role.id);
    return change?.jabatan !== undefined ? { ...role, jabatan: normalizeCoordinatorRole(change.jabatan) } : role;
  });
  for (const change of changes) {
    if (change.jabatan === undefined) continue;
    const issue = validateCoordinatorRole(change.jabatan, nextRoles, change.roleId);
    if (issue) return { issue };
  }
  return { issue: "", roles: nextRoles, next: [...assignments.filter(row => row.year !== year || !touched.has(row.roleId)),
    ...changes.flatMap(change => change.teacherIds.map(teacherId => ({ year, roleId: change.roleId, teacherId })))] };
}
export function filterCoordinators(rows, { query, status, sort }) {
  const needle = coordinatorKey(query);
  const result = rows.filter(row => (!status || (status === "assigned" ? row.assigned : !row.assigned)) &&
    coordinatorKey(row.jabatan + " " + row.teachers.map(teacher => [teacher.nama, teacher.nip_niy, teacher.username, teacher.no_hp].join(" ")).join(" ")).includes(needle));
  if (sort) result.sort((a, b) => (sort === "teacher" ? a.teachers[0]?.nama || "" : a.jabatan).localeCompare(sort === "teacher" ? b.teachers[0]?.nama || "" : b.jabatan, "id-ID", { numeric: true }));
  return result;
}
