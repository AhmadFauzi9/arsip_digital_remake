export function buildWaliRows(classes, teachers, assignments, year) {
  const teacherMap = new Map(teachers.map(teacher => [teacher.id, teacher]));
  const byClass = new Map(assignments.filter(row => row.year === year).map(row => [row.className, row]));
  return classes.map(item => {
    // Belum ada sumber Data Siswa per kelas/tahun; null berbeda dari nol siswa.
    const assignment = byClass.get(item.name) || null;
    return { id: item.id, className: item.name, level: item.level, studentCount: null, section: item.name.replace(/^(VIII|VII|IX)[\s-]*/i, ""), assignment, teacher: assignment ? teacherMap.get(assignment.teacherId) || null : null };
  });
}

export const WALI_LEVELS = [{ value: "VII", label: "7" }, { value: "VIII", label: "8" }, { value: "IX", label: "9" }];
export const WALI_PAGE_SIZES = [10, 25, 50, 100];

export function filterWaliRows(rows, { query, level, section, sort }) {
  const text = query.trim().toLocaleLowerCase("id-ID");
  const filtered = rows.filter(row => (!level || row.level === level) && (!section || row.section === section) &&
    `${row.className} ${row.teacher?.nama || ""} ${row.teacher?.username || ""} ${row.teacher?.nip_niy || ""} ${row.teacher?.no_hp || ""}`.toLocaleLowerCase("id-ID").includes(text));
  if (sort) filtered.sort((a, b) => (sort === "teacher" ? a.teacher?.nama || "" : a.className).localeCompare(sort === "teacher" ? b.teacher?.nama || "" : b.className, "id-ID", { numeric: true }));
  return filtered;
}
