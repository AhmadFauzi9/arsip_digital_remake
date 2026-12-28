"use client";
import { createContext, useContext, useRef, useState } from "react";
import { useMasterData, useYearReferences } from "@/modules/master";
import { useTeachers } from "@/modules/teachers/context";
import { usePreviewSession } from "@/modules/auth/context";
import { isAdminRole } from "@/utils/previewRoles";
import { teacherAssignmentUnavailableReason } from "@/utils/teacherEmployment";
import { academicPeriodIssue } from "@/utils/academicPeriod";
import { initialReportSettings, reportSettingsClasses, reportWali, reportPeriodKey, reportForm, schoolSettingsIssue, waliSettingsIssue, applySchoolSettings, applyWaliSettings, reportConfiguration, reportSubmissionIssue } from "../models/reportSettings";

const Context = createContext(null);
export function ReportSettingsProvider({ children }) {
  const master = useMasterData(), { teachers } = useTeachers(), { user } = usePreviewSession();
  const [state, setState] = useState(initialReportSettings), current = useRef(state); current.current = state;
  const period = { year: master.activeYear?.name || "", semester: master.activeSemester };
  const selection = { yearId: master.activeYearId, semester: master.activeSemester };
  const admin = isAdminRole(user?.role), classes = reportSettingsClasses(user, master.classes, period.year, master.assignments);
  const teacher = teachers.find(row => row.id === user?.teacherId);
  const issue = admin ? "" : !classes.length ? "Belum ada penugasan Wali Kelas pada tahun aktif." : teacherAssignmentUnavailableReason(teacher);
  useYearReferences("report-settings", Object.keys(state.periods).map(key => JSON.parse(key)[0]));
  function token() { return JSON.stringify([user?.id, current.current.version, period.year, period.semester, master.academicPeriod.revision]); }
  function check(expected, school) {
    if (!user || school && !admin || !school && (admin || issue)) return school ? "Pengaturan lembaga hanya dapat diubah Admin/Superuser." : issue || "Pengaturan tanda tangan ini hanya untuk Wali Kelas pemiliknya.";
    if (expected !== token()) return "Pengaturan, akun atau periode berubah. Muat ulang isian sebelum menyimpan.";
    return "";
  }
  function update(next) { current.current = next; setState(next); }
  function selectedPeriod(selected) { return { year: master.years.find(year => year.id === selected.yearId)?.name || "", semester: selected.semester }; }
  function saveSchool(expected, form, selected = selection) {
    const error = check(expected, true) || schoolSettingsIssue(form) || academicPeriodIssue(master.academicPeriod, master.years, selected, master.academicPeriod.revision);
    if (error) return error;
    // Prepare and validate everything before either provider is changed.
    const next = applySchoolSettings(current.current, selectedPeriod(selected), form);
    if (selected.yearId !== selection.yearId || selected.semester !== selection.semester) {
      const periodError = master.saveAcademicPeriod(selected, master.academicPeriod.revision);
      if (periodError) return periodError;
    }
    update(next); return "";
  }
  function saveWali(expected, form) {
    const error = check(expected, false) || waliSettingsIssue(form); if (error) return error;
    update(applyWaliSettings(current.current, user.teacherId, form)); return "";
  }
  function owner(context) { return reportWali(context.klass, context.period.year, master.assignments, teachers); }
  function configuration(context) { return reportConfiguration(current.current, context, owner(context)); }
  function reportToken(context) { const teacher = owner(context); return JSON.stringify([token(), context.period.year, context.period.semester, context.klass?.id, teacher?.id, teacher?.nama, teacher?.nip_niy]); }
  return <Context.Provider value={{ admin, period, selection, years: master.years, classes, issue, state, token, reportToken, configuration, saveSchool, saveWali,
    scope: `${user?.id}:${reportPeriodKey(period)}`, form: reportForm(state, period),
    readForm: (selected = selection) => reportForm(current.current, selectedPeriod(selected)),
    readWaliForm: () => ({ nipy: teacher?.nip_niy || "", signature: "", ...current.current.wali[user?.teacherId] }),
    waliForm: { nipy: teacher?.nip_niy || "", signature: "", ...state.wali[user?.teacherId] },
    submissionIssue: (assignment, now) => assignment ? reportSubmissionIssue(current.current, assignment, now) : "" }}>{children}</Context.Provider>;
}
export function useReportSettings() {
  const value = useContext(Context);
  if (!value) throw Error("useReportSettings harus berada di dalam ReportSettingsProvider.");
  return value;
}
