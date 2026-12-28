"use client";
import { useMasterData } from "@/modules/master";
import { useCoordinators } from "@/modules/coordinators/context";
import { useTeachers } from "./TeachersProvider";
import { planTeacherImport } from "../models/teacherWorkbook";
import { planInitialTeacherAssignments, teacherAssignmentsForYear } from "../models/teacherIntake";
import { useSubjectTeachers, subjectAssignmentLabel } from "@/modules/subject-teachers";

export default function useTeacherIntake() {
  const master = useMasterData(), teachers = useTeachers(), coordinators = useCoordinators();
  const subjectStore = useSubjectTeachers();
  function preview(records) {
    const rows = planTeacherImport(records, teachers.teachers);
    if (!rows.length || rows.some(row => row.errors.length)) return { rows };
    const prepared = teachers.prepareCreation(rows.map(row => row.draft));
    if (prepared.issue) return { rows, issue: prepared.issue };
    const assignments = planInitialTeacherAssignments(rows, prepared.created, teachers.teachers, master, coordinators.roles);
    if (assignments.rows.some(row => row.errors.length)) return assignments;
    const coordinator = coordinators.prepareInitialAssignments(assignments.coordinator, prepared.created);
    return { ...assignments, created: prepared.created, coordinatorNext: coordinator.next, issue: coordinator.issue };
  }
  function create(records) {
    const plan = preview(records);
    const invalid = plan.rows.find(row => row.errors.length);
    const issue = plan.issue || (invalid ? `${invalid.draft.nama || "Guru"}: ${invalid.errors.join(" ")}` : !plan.rows.length ? "Belum ada guru yang akan ditambahkan." : "");
    if (issue) return issue;
    // Semua rencana valid sebelum mutasi sinkron lintas provider (React batching).
    teachers.commitCreation(plan.created, plan.wali);
    coordinators.commitInitialAssignments(plan.coordinatorNext);
    return "";
  }
  return {
    previewIntake: preview, createWithAssignments: create,
    intakeYears: [...master.years].sort((a, b) => b.start - a.start), intakeClasses: master.classes,
    activeIntakeYear: master.activeYear?.name || "", intakeRoles: coordinators.roles,
    intakeWali: master.assignments,
    getTeacherAssignments: (id, year) => ({ ...teacherAssignmentsForYear(id, year, master.assignments, coordinators.assignments, coordinators.roles),
      subjects: subjectStore.assignments.filter(row => row.teacherId === id && row.year === year).map(row => subjectAssignmentLabel(row, master.classes, subjectStore.subjects)) }),
  };
}
