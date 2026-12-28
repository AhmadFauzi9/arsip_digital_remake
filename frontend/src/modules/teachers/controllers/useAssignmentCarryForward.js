"use client";
import { useRef, useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useMasterData } from "@/modules/master";
import { useCoordinators } from "@/modules/coordinators/context";
import { useTeachers } from "./TeachersProvider";
import { createCarryForwardItems, planAssignmentCarryForward } from "../models/assignmentCarryForward";
import { usePreviewSession } from "@/modules/auth/context";
import { isAdminRole } from "@/utils/previewRoles";

export default function useAssignmentCarryForward(onCopied) {
  const master = useMasterData(), coordinators = useCoordinators(), store = useTeachers(), notify = useFeedback();
  const { user } = usePreviewSession();
  const [draft, setDraft] = useState(null), saving = useRef(false);
  const plan = draft ? planAssignmentCarryForward({ ...draft, teachers: store.teachers, master, coordinators }) : null;
  function open(rows) {
    if (!isAdminRole(user?.role)) return notify("Penyalinan khusus Admin/Superuser.", "validation");
    if (!rows.length) return notify("Pilih minimal satu guru pada riwayat penugasan.", "validation");
    const sourceYears = new Set(rows.map(row => row.year));
    if (sourceYears.size !== 1) return notify("Pilih satu tahun sumber melalui filter, lalu centang guru yang ingin disalin.", "validation");
    const sourceYear = rows[0].year, targetYear = master.activeYear?.name;
    const items = createCarryForwardItems(sourceYear, rows.map(row => row.teacher.id), master.assignments, coordinators.assignments);
    if (!items.length) return notify("Tidak ada tugas wali kelas/jabatan yang dapat disalin. Penyalinan tugas mapel belum tersedia.", "validation");
    const initial = { sourceYear, targetYear, items, checkedIds: [] };
    const preview = planAssignmentCarryForward({ ...initial, teachers: store.teachers, master, coordinators });
    if (!targetYear || !master.years.some(year => year.name === sourceYear && year.start < master.activeYear.start)) return notify("Pilih penugasan dari tahun sebelum tahun aktif.", "validation");
    setDraft({ ...initial, checkedIds: preview.entries.filter(row => !row.blocked).map(row => row.id) });
  }
  function save() {
    if (!isAdminRole(user?.role)) return notify("Penyalinan khusus Admin/Superuser.", "validation");
    if (!draft || saving.current) return;
    if (master.activeYear?.name !== draft.targetYear) return notify("Tahun aktif berubah. Tutup dan buka ulang pratinjau.", "validation");
    if (plan.issue) return notify(plan.issue, "validation");
    const coordinatorPlan = coordinators.prepareInitialAssignments(plan.coordinator, []);
    if (coordinatorPlan.issue) return notify(coordinatorPlan.issue, "validation");
    saving.current = true;
    // Seluruh relasi diperiksa sebelum mutasi sinkron lintas provider.
    if (plan.wali.length) {
      const issue = store.changeAssignments(draft.targetYear, plan.wali);
      if (issue) { saving.current = false; return notify(issue, "validation"); }
    }
    if (plan.coordinator.length) coordinators.commitInitialAssignments(coordinatorPlan.next);
    setDraft(null); onCopied(); saving.current = false;
    notify(`${plan.wali.length + plan.coordinator.length} penugasan disalin ke ${draft.targetYear}.`, "success");
  }
  return {
    draft, plan, open, save, close: () => setDraft(null),
    toggle: id => setDraft(old => ({ ...old, checkedIds: old.checkedIds.includes(id) ? old.checkedIds.filter(value => value !== id) : [...old.checkedIds, id] })),
    selectAvailable: () => setDraft(old => ({ ...old, checkedIds: plan.entries.filter(row => !row.blocked).map(row => row.id) })),
    clear: () => setDraft(old => ({ ...old, checkedIds: [] })),
  };
}
