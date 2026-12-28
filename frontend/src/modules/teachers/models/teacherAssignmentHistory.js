export function buildTeacherAssignmentHistory(teachers, waliHistory, coordinatorHistory, subjectHistory = []) {
  const teacherMap = new Map(teachers.map(teacher => [teacher.id, teacher]));
  const pairs = new Map();
  for (const record of [...waliHistory, ...coordinatorHistory, ...subjectHistory]) {
    const id = `${record.teacherId}|${record.year}`;
    if (!pairs.has(id)) pairs.set(id, { id, year: record.year,
      teacher: teacherMap.get(record.teacherId) || { id: record.teacherId, nama: `Guru #${record.teacherId}`, nip_niy: "", username: "", active: false }, records: [] });
    pairs.get(id).records.push(record);
  }
  return [...pairs.values()].map(row => ({ ...row,
    wali: [...new Set(row.records.filter(record => record.kind === "wali").map(record => record.label))],
    roles: [...new Set(row.records.filter(record => record.kind === "coordinator").map(record => record.label))],
    subjects: [...new Set(row.records.filter(record => record.kind === "mapel").map(record => record.label))],
    status: row.records.every(record => record.endedAt) ? "ended" : row.records.some(record => record.endedAt) ? "mixed" : "recorded",
  })).sort((a, b) => b.year.localeCompare(a.year, "id", { numeric: true }) || a.teacher.nama.localeCompare(b.teacher.nama, "id"));
}

export const ASSIGNMENT_HISTORY_STATUSES = { recorded: "Aktif", mixed: "Sebagian Berakhir", ended: "Berakhir" };
export function assignmentKindLabel(kind) {
  return { wali: "Wali Kelas", coordinator: "Jabatan", mapel: "Guru Mapel" }[kind] || kind;
}
export function assignmentPeriodStatus(record) {
  return ASSIGNMENT_HISTORY_STATUSES[record.endedAt ? "ended" : "recorded"];
}
export function assignmentHistoryDate(value) {
  return value ? new Date(value).toLocaleString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—";
}
export function filterTeacherAssignmentHistory(rows, year, query, status = "") {
  const needle = query.trim().toLocaleLowerCase("id-ID");
  return rows.filter(row => (!year || row.year === year) && (!status || row.status === status) &&
    [row.teacher.kode_guru, row.teacher.nama, row.teacher.nip_niy, row.teacher.username, row.year, ...row.wali, ...row.roles, ...(row.subjects || []), ...row.records.map(record => record.endReason)].join(" ").toLocaleLowerCase("id-ID").includes(needle));
}
