"use client";

import { useEffect, useState } from "react";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { getJakartaDate } from "@/utils/identity";
import { useTeachers } from "./TeachersProvider";
import { emptyTeacher, filterTeachers, validateTeacher } from "../models/teachers";
import useTeacherIntake from "./useTeacherIntake";
import { initialAssignmentsFromForm } from "../models/teacherIntake";
import useTeacherAccountActions from "./useTeacherAccountActions";
import useTeacherEmployment from "./useTeacherEmployment";

export default function useTeachersController() {
  const { teachers, assignments, saveTeacher, editTeachers, deleteTeacher, saveAssignment } = useTeachers();
  const intake = useTeacherIntake();
  const accountActions = useTeacherAccountActions();
  const notify = useFeedback();
  const [query, setQuery] = useState(""), [sort, setSort] = useState(""), [employmentFilter, setEmploymentFilter] = useState("");
  const [page, setPage] = useState(1), [pageSize, setPageSize] = useState(10);
  const [selected, setSelected] = useState([]);
  const employment = useTeacherEmployment(() => setSelected([]));
  const [dialog, setDialog] = useState(null), [singleDraft, setDraft] = useState(emptyTeacher);
  const [bulkDrafts, setBulkDrafts] = useState([]), [bulkInvalidId, setBulkInvalidId] = useState(null);
  const [initialDraft, setInitialDraft] = useState({ year: "", className: "", roleIds: [] });
  const isBulkEdit = dialog?.kind === "bulk-edit";
  const draft = singleDraft;
  const filtered = filterTeachers(teachers, query, sort, employmentFilter);
  const perPage = pageSize === "all" ? Math.max(filtered.length, 1) : pageSize;
  const pages = Math.max(1, Math.ceil(filtered.length / perPage)), currentPage = Math.min(page, pages);
  const start = (currentPage - 1) * perPage, shown = filtered.slice(start, start + perPage);
  const checkedPage = shown.length > 0 && shown.every(row => selected.includes(row.id));
  const initialClassOptions = intake.intakeClasses.map(row => ({ ...row, occupied: intake.intakeWali.some(item => item.year === initialDraft.year && item.className === row.name) }));

  useEffect(() => { notify("Mode pratinjau: perubahan guru hanya sementara.", "info", "teachers-preview"); }, [notify]);

  function updateFilter(setter, value) { setter(value); setSelected([]); setPage(1); }
  function openForm(teacher) {
    setDraft(teacher ? { ...teacher, jabatans: [...teacher.jabatans] } : emptyTeacher());
    setDialog({ kind: teacher ? "edit" : "create", teacher });
    setInitialDraft({ year: intake.activeIntakeYear, className: "", roleIds: [] });
  }
  function save(event) {
    event.preventDefault();
    if (isBulkEdit) {
      const result = editTeachers(bulkDrafts);
      if (result.issue) {
        setBulkInvalidId(result.invalidId || null);
        notify(result.issue, "validation"); return;
      }
      setDialog(null); setSelected([]);
      notify(`${bulkDrafts.length} guru berhasil diperbarui sementara.`, "success"); return;
    }
    const issue = validateTeacher(draft, teachers, dialog?.teacher?.id);
    if (issue) { notify(issue, "validation"); return; }
    if (dialog.kind === "create") {
      const issue = intake.createWithAssignments([{ draft, issues: [], initialAssignments: initialAssignmentsFromForm(initialDraft) }]);
      if (issue) { notify(issue, "validation"); return; }
    } else { const issue = saveTeacher(draft, dialog?.teacher?.id); if (issue) { notify(issue, "validation"); return; } }
    notify(dialog.kind === "create" ? "Guru contoh berhasil ditambahkan." : "Perubahan guru diterapkan sementara.", "success");
    setDialog(null); setSelected([]);
    if (dialog.kind === "create") { setQuery(""); setSort(""); setEmploymentFilter(""); setPageSize(10); setPage(Math.ceil((teachers.length + 1) / 10)); }
  }
  function selectedAction(kind) {
    const targets = teachers.filter(row => selected.includes(row.id));
    if (kind === "edit") {
      if (!targets.length) { notify("Pilih minimal satu guru yang ingin diedit.", "validation"); return; }
      if (targets.length === 1) { openForm(targets[0]); return; }
      setBulkDrafts(targets.map(row => ({ ...row, jabatans: [...row.jabatans] })));
      setBulkInvalidId(null); setDialog({ kind: "bulk-edit" }); return;
    }
    if (targets.length !== 1) { notify("Pilih tepat satu guru untuk tindakan ini.", "validation"); return; }
    setDialog({ kind, teacher: targets[0] });
  }
  function confirm(accountDraft) {
    const { kind, teacher } = dialog;
    if (kind === "delete") { const issue = deleteTeacher(teacher.id); if (issue) { notify(issue, "validation"); return; } setSelected(old => old.filter(id => id !== teacher.id)); accountActions.forgetPassword(teacher.id); notify("Guru dihapus dari data contoh.", "success"); }
    if ((kind === "status" || kind === "password") && !accountActions.confirmAccountAction(kind, teacher, accountDraft)) return;
    setDialog(null);
  }
  function applyImport(records) {
    const issue = intake.createWithAssignments(records);
    if (issue) { notify(issue, "validation"); return false; }
    setQuery(""); setSort(""); setEmploymentFilter(""); setSelected([]); setPageSize(10); setPage(Math.ceil((teachers.length + records.length) / 10)); setDialog(null);
    notify(`${records.length} guru dan penugasan awal diimpor sementara.`, "success");
    return true;
  }
  function applyAssignment(draft) {
    const issue = saveAssignment(draft);
    if (issue) { notify(issue, "validation"); return; }
    setDialog(null); notify("Penugasan wali kelas diterapkan sementara.", "success");
  }
  return {
    ...intake, initialDraft, initialClassOptions, employment, employmentFilter,
    changeInitial: (key, value) => setInitialDraft(old => ({ ...old, [key]: value, ...(key === "year" ? { className: "" } : {}) })),
    teachers, assignments, applyImport, applyAssignment, query, sort, pageSize, selected, filtered, shown, start, pages, currentPage, checkedPage, dialog, draft, save, confirm, openForm, selectedAction, today: getJakartaDate(),
    setQuery: value => updateFilter(setQuery, value), setSort: value => updateFilter(setSort, value), setPageSize: value => updateFilter(setPageSize, value === "all" ? "all" : Number(value)),
    setEmploymentFilter: value => updateFilter(setEmploymentFilter, value),
    resetFilters: () => { setQuery(""); setSort(""); setEmploymentFilter(""); setSelected([]); setPage(1); },
    setPage, closeDialog: () => setDialog(null), openDialog: (kind, teacher) => { if (kind === "employment") employment.open(teacher); else setDialog({ kind, teacher }); },
    change: (key, value) => setDraft(old => ({ ...old, [key]: value })),
    bulkDrafts, bulkInvalidId,
    changeBulkTeacher: (id, key, value) => { setBulkDrafts(rows => rows.map(row => row.id === id ? { ...row, [key]: value } : row)); setBulkInvalidId(null); },
    select: (id, checked) => setSelected(old => checked ? [...new Set([...old, id])] : old.filter(value => value !== id)),
    selectPage: checked => setSelected(old => checked ? [...new Set([...old, ...shown.map(row => row.id)])] : old.filter(id => !shown.some(row => row.id === id))),
    ...accountActions,
    openAssignment: teacher => setDialog({ kind: "assignment", teacher: teacher || (selected.length === 1 ? teachers.find(row => row.id === selected[0]) : null) }),
  };
}
