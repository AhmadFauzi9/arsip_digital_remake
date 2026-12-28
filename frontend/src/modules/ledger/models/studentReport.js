import { DEFAULT_REPORT_SCHOOL, DEFAULT_REPORT_PERIOD } from "../../report-settings/models/reportSettings";

export function radisterReportProps(context, student, configuration) {
  const support = student.support || {}, grades = Object.fromEntries(context.subjects.map(subject => [subject.id, student.cells[subject.id].value ?? ""]));
  return {
    student: { ...student, grades, kelas: context.klass?.name || "—", ranking: student.ranking,
      pengembanganDiri: { jenis: support.activity || "", nilai: support.predicate || "" },
      akhlak: Object.fromEntries(["kelakuan", "kerajinan", "kerapian"].map(key => [key, { ket: support[key] || "" }])),
      absensi: { sakit: support.sakit ?? "–", izin: support.izin ?? "–", alpa: support.alpa ?? "–" }, catatanWali: support.note || "" },
    schoolSettings: { ...DEFAULT_REPORT_SCHOOL, ...DEFAULT_REPORT_PERIOD, ...configuration?.schoolSettings, tahunAjaran: context.period.year, semester: context.period.semester },
    waliReportSettings: configuration?.waliReportSettings || {},
    subjects: context.subjects.map(subject => ({ ...subject, key: subject.id, group: subject.parentId === "subject-mulok" ? "Mulok" : subject.group || "Umum" })),
    classInfo: { id: context.klass?.id, nama: context.klass?.name, wali: context.waliName === "Belum ada wali kelas" ? "" : context.waliName },
    parentName: student.ayah_nama || student.ibu_nama || "", totalStudents: context.rows.length,
  };
}

