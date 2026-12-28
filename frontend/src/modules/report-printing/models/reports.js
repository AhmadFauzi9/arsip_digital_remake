export function reportEntries(contexts, query = "") {
  const needle = query.trim().toLocaleLowerCase("id-ID");
  return contexts.filter(context => context.allowed && !context.issue).flatMap(context => context.rows
    .filter(student => `${student.nama} ${student.nis} ${context.klass.name}`.toLocaleLowerCase("id-ID").includes(needle))
    .map(student => ({ student, context })));
}

export function reportSnapshotIssue(entries, contextFor) {
  if (!entries.length) return "Tidak ada siswa sesuai filter.";
  const checked = new Map();
  for (const { student, context } of entries) {
    const id = context.klass.id;
    if (!checked.has(id)) checked.set(id, contextFor(context.period));
    const current = checked.get(id);
    if (!current.allowed || current.issue) return current.issue || "Anda tidak memiliki akses kelas ini.";
    if (JSON.stringify(current.token) !== JSON.stringify(context.token) || !current.rows.some(row => row.id === student.id)) return "Nilai, siswa atau periode berubah. Tutup pratinjau dan buka kembali.";
  }
  return "";
}
