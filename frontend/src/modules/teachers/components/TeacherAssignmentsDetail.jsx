import InfoHint from "@/components/ui/InfoHint";

export default function TeacherAssignmentsDetail({ state, teacherId }) {
  const current = state.getTeacherAssignments(teacherId, state.activeIntakeYear);
  return <section className="teacher-assignment-detail" aria-label="Penugasan guru">
    <div className="teacher-assignment-heading"><h3>Penugasan Tahun Aktif</h3><span className="teacher-assignment-year">{state.activeIntakeYear || "—"}</span><InfoHint label="Informasi pengaturan penugasan" title="Pengaturan penugasan"><p>Ubah penugasan wali kelas melalui menu Wali Kelas. Pengaturan jabatan dan koordinator dilakukan melalui menu Master Jabatan. Penugasan mengajar diatur melalui menu Guru Mapel; semester ditampilkan pada setiap tugas. Informasi yang ditampilkan mengikuti tahun ajaran aktif.</p></InfoHint></div>
    <dl className="data-detail-grid"><div><dt>Wali Kelas</dt><dd>{current.wali.join(", ") || "Belum ditugaskan"}</dd></div><div><dt>Jabatan</dt><dd>{current.roles.length ? <ul>{current.roles.map(name => <li key={name}>{name}</li>)}</ul> : "Belum ditugaskan"}</dd></div><div><dt>Guru Mapel</dt><dd>{current.subjects.length ? <ul>{current.subjects.map(name => <li key={name}>{name}</li>)}</ul> : "Belum ditugaskan"}</dd></div></dl>
    </section>;
}

