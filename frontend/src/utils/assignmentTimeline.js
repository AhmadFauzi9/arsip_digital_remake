// Rekonsiliasi murni untuk pemilik relasi wali kelas maupun jabatan.
// Daftar operasional tetap terpisah dari periode tugas yang sudah berakhir.
export function assignmentTimelineKey(kind, row) {
  return JSON.stringify([kind, row.teacherId, row.year, kind === "wali" ? row.className : row.roleId]);
}

export function transitionAssignmentTimeline(current, nextAssignments, kind, labels = {}, event = {}) {
  const next = new Map(nextAssignments.map(row => {
    const key = assignmentTimelineKey(kind, row);
    return [key, { key, kind, teacherId: row.teacherId, year: row.year,
      targetId: kind === "wali" ? row.className : row.roleId,
      ...(row.classId ? { classId: row.classId, subjectId: row.subjectId, semester: row.semester } : {}),
      label: kind === "wali" ? row.className : labels[row.roleId] || "Jabatan tidak tersedia" }];
  }));
  const history = current.map(record => {
    if (record.endedAt) return record;
    const target = next.get(record.key);
    return target?.label === record.label ? record : { ...record, endedAt: event.at,
      endedBy: event.by || "", endReason: event.reason || "Penugasan diakhiri atau diganti" };
  });
  const retained = new Set(history.filter(row => !row.endedAt).map(row => row.key));
  for (const record of next.values()) {
    if (!retained.has(record.key)) history.push({ ...record, id: `${record.key}:${history.length + 1}`,
      startedAt: event.initial ? null : event.at, startedBy: event.initial ? "" : event.by || "",
      endedAt: null, endedBy: "", endReason: "" });
  }
  return { assignments: nextAssignments, history };
}
