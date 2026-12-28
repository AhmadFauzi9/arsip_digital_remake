"use client";
import { matchesClassId } from "@/utils/classFilters";
import { useRef, useState } from "react";
import { useMasterData } from "@/modules/master";
import { useTeachers } from "@/modules/teachers/context";
import { usePreviewSession } from "@/modules/auth/context";
import { isAdminRole } from "@/utils/previewRoles";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { downloadWorkbook } from "@/utils/download";
import useTeacherAccountActions from "@/modules/teachers/controllers/useTeacherAccountActions";
import { useSubjectTeachers as useStore } from "./SubjectTeachersProvider";
import { buildSubjectTeacherRows, planSubjectAssignments, subjectAssignmentKey } from "../models/subjectTeachers";
import { readSubjectWorkbook, writeSubjectWorkbook } from "../models/subjectWorkbook";

export default function useSubjectTeachers() {
  const master = useMasterData(), { teachers } = useTeachers(), store = useStore(), { user } = usePreviewSession(), notify = useFeedback(), account = useTeacherAccountActions();
  const allowed = isAdminRole(user?.role);
  const [filters, setFilters] = useState({ year: master.activeYear?.name || "", semester: master.activeSemester, query: "", grade: "", section: "", subjectId: "", status: "" });
  const [page, setPage] = useState(1), [pageSize, setPageSize] = useState(10), [selected, setSelected] = useState([]), [dialog, setDialog] = useState(null);
  const [drafts, setDrafts] = useState([]), [addingTeacherId, setAddingTeacherId] = useState(""), [imported, setImported] = useState([]), [busy, setBusy] = useState(false), lock = useRef(false);
  const rows = buildSubjectTeacherRows(teachers, store.assignments, filters, master.classes, store.subjects), size = pageSize === "all" ? Math.max(rows.length, 1) : Number(pageSize), pages = Math.max(1, Math.ceil(rows.length / size)), currentPage = Math.min(page, pages), start = (currentPage - 1) * size, shown = rows.slice(start, start + size);
  const period = { year: filters.year, semester: filters.semester };
  const periodItems = id => store.assignments.filter(row => row.teacherId === id && row.year === filters.year && row.semester === filters.semester);
  function open(kind, teacher) {
    if (!allowed) { notify("Guru Mapel khusus Admin/Superuser.", "validation"); return; }
    const ids = ["add", "import"].includes(kind) ? [] : teacher ? [teacher.id] : selected;
    if (["edit", "end"].includes(kind) && !ids.length) { notify("Pilih minimal satu guru.", "validation"); return; }
    if (kind === "end" && !ids.some(id => periodItems(id).length)) { notify("Guru terpilih belum memiliki penugasan pada periode ini.", "validation"); return; }
    setDrafts(ids.map(teacherId => ({ teacherId, items: periodItems(teacherId).map(row => ({ ...row })) })));
    setImported([]); setAddingTeacherId("");
    setDialog({ kind, ids, teacherId: teacher?.id, period, expected: JSON.stringify(store.assignments) });
  }
  function commit(changes) {
    if (lock.current || !dialog) return false;
    const issue = store.save(changes, dialog.period, dialog.expected);
    if (issue) { notify(issue, "validation"); return false; }
    setDialog(null); setSelected([]); notify("Penugasan mapel diperbarui. Tugas lama yang dilepas tetap di riwayat.", "success"); return true;
  }
  function save(event) {
    event?.preventDefault();
    const changes = dialog.kind === "add" ? [{ teacherId: Number(addingTeacherId), items: [...periodItems(Number(addingTeacherId)), ...(drafts[0]?.items || [])] }] : dialog.kind === "end" ? dialog.ids.map(teacherId => ({ teacherId, items: [] })) : drafts;
    if (dialog.kind === "add" && (!addingTeacherId || !drafts[0]?.items.length)) { notify("Pilih guru dan minimal satu pasangan kelas–mapel.", "validation"); return; }
    commit(changes);
  }
  async function task(work) {
    if (lock.current) return; lock.current = true; setBusy(true);
    try { await work(); } catch (error) { notify(error.message || "Proses Excel gagal.", "error"); } finally { lock.current = false; setBusy(false); }
  }
  function excel(template = false) {
    if (!allowed) { notify("Ekspor khusus Admin/Superuser.", "validation"); return; }
    const targets = (selected.length ? rows.filter(row => selected.includes(row.id)) : rows).map(row => ({ ...row,
      items: row.items.filter(item => matchesClassId(item.classId, master.classes, filters) && (!filters.subjectId || item.subjectId === filters.subjectId)) }));
    if (!template && !targets.some(row => row.items.length)) { notify("Tidak ada penugasan sesuai pilihan/filter untuk diekspor.", "validation"); return; }
    task(async () => downloadWorkbook(await writeSubjectWorkbook(template ? teachers : targets, master.classes, { template, subjects: store.subjects }), template ? "TEMPLATE_PENUGASAN_MAPEL" : "PENUGASAN_GURU_MAPEL"));
  }
  function read(file) {
    setImported([]);
    if (file) task(async () => {
      const records = await readSubjectWorkbook(file, teachers, master.classes, dialog.period, store.assignments, store.subjects);
      const changes = [...new Set(records.map(row => row.teacherId))].map(teacherId => ({ teacherId, items: [...periodItems(teacherId), ...records.filter(row => row.teacherId === teacherId)] }));
      const plan = planSubjectAssignments(store.assignments, changes, dialog.period, teachers, master.classes, master.years, store.subjects);
      if (plan.issue) throw Error(plan.issue);
      setImported(records);
    });
  }
  const detailTeacher = teachers.find(row => row.id === dialog?.teacherId), detailItems = detailTeacher ? periodItems(detailTeacher.id) : [];
  return { master, subjects: store.subjects, teachers, allowed, account, filters, rows, shown, start, pages, currentPage, pageSize, selected, dialog, drafts, addingTeacherId, imported, busy, detailTeacher, detailItems, open, save, excel, read,
    close: () => { if (!lock.current) setDialog(null); }, setPage,
    setClassFilter: next => { if (lock.current) return; setFilters(old => ({ ...old, ...next })); setSelected([]); setPage(1); setDialog(null); },
    changeFilter: (key, value) => { if (lock.current) return; setFilters(old => ({ ...old, [key]: value })); setSelected([]); setPage(1); setDialog(null); },
    setPageSize: value => { setPageSize(value); setPage(1); setSelected([]); },
    select: (id, checked) => setSelected(old => checked ? [...new Set([...old, id])] : old.filter(value => value !== id)),
    selectPage: checked => setSelected(old => checked ? [...new Set([...old, ...shown.map(row => row.id)])] : old.filter(id => !shown.some(row => row.id === id))),
    chooseTeacher: value => { setAddingTeacherId(value); setDrafts([{ teacherId: Number(value), items: [{ classId: "", subjectId: "" }] }]); },
    addItem: index => setDrafts(old => old.map((row, i) => i === index ? { ...row, items: [...row.items, { classId: "", subjectId: "" }] } : row)),
    changeItem: (index, itemIndex, key, value) => setDrafts(old => old.map((row, i) => i === index ? { ...row, items: row.items.map((item, j) => j === itemIndex ? { ...item, [key]: value } : item) } : row)),
    removeItem: (index, itemIndex) => setDrafts(old => old.map((row, i) => i === index ? { ...row, items: row.items.filter((_, j) => j !== itemIndex) } : row)),
    endDetail: keys => { if (!keys.length) return notify("Pilih tugas yang akan diakhiri.", "validation"); setDrafts([{ teacherId: detailTeacher.id, items: detailItems.filter(row => !keys.includes(subjectAssignmentKey(row))) }]); setDialog(old => ({ ...old, kind: "end-detail", keys })); },
    commitImport: () => { if (!imported.length) return notify("Pilih file penugasan yang valid.", "validation"); commit([...new Set(imported.map(row => row.teacherId))].map(teacherId => ({ teacherId, items: [...periodItems(teacherId), ...imported.filter(row => row.teacherId === teacherId)] }))); },
    confirmAccount: draft => { if (account.confirmAccountAction(dialog.kind, dialog.teacher, draft)) setDialog(null); },
    openAccount: (kind, teacher) => setDialog({ kind, teacher }),
  };
}
