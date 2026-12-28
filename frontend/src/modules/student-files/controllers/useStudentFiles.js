"use client";
import { useEffect, useRef, useState } from "react";
import useRowSelection from "@/hooks/useRowSelection";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { useMasterData } from "@/modules/master";
import { useTeachers } from "@/modules/teachers";
import { useStudentRecords } from "@/modules/students/context";
import { usePreviewSession } from "@/modules/auth/context";
import { usePageSearch } from "@/modules/shell";
import { isAdminRole } from "@/utils/previewRoles";
import { downloadBlob } from "@/utils/blobDownload";
import { useStudentFilesStore } from "./StudentFilesStore";
import { buildFileRows, classParts, filterFileRows, planPromotion, uploadFilesForScope, validateFile, validateUpload } from "../models/studentFiles";
import { classZip, safeFileName, studentDownloads, verifyFile } from "../models/fileDownloads";
import { printStudentFiles } from "./printStudentFiles";

export default function useStudentFiles(initialGrade = "", archiveYear = "", archiveMode = false, trashMode = false) {
  const master = useMasterData(), { teachers } = useTeachers(), { students, setStudents } = useStudentRecords();
  const { entries, setEntries, setLogs } = useStudentFilesStore(), { user } = usePreviewSession(), notify = useFeedback();
  const [query, setQuery] = useState(""), [grade, setGrade] = useState(initialGrade), [section, setSection] = useState(""), [year, setYear] = useState(archiveYear), [description, setDescription] = useState("");
  const [sort, setSort] = useState("kelas_asc"), [pageSize, setSize] = useState(10), [page, setPage] = useState(1);
  const [dialog, setDialog] = useState(null), [draft, setDraft] = useState(null), [confirmation, setConfirmation] = useState(null), [tutorial, setTutorial] = useState(null);
  const [busy, setBusy] = useState(false), lock = useRef(false);
  useEffect(() => { setGrade(initialGrade); setSection(""); }, [initialGrade]);
  usePageSearch({ value: query, onChange: setQuery, label: "Cari berkas siswa", placeholder: "Cari nama, NISN, induk, atau kelas...", title: "Cari Berkas Siswa" });
  useEffect(() => setPage(1), [query, grade, section, year, description, sort]);
  const readOnly = trashMode || archiveMode || Boolean(archiveYear);
  const allRows = readOnly ? buildFileRows(students, entries, master, true).filter(row => row.state === (trashMode ? "trash" : "archived") && (!archiveYear || row.year === archiveYear)) : buildFileRows(students, entries, master);
  const selection = useRowSelection(allRows);
  const filtered = filterFileRows(allRows, { query, grade, section, year, description, sort });
  const size = pageSize === "all" ? Math.max(1, filtered.length) : Number(pageSize), pages = Math.max(1, Math.ceil(filtered.length / size)), currentPage = Math.min(page, pages), start = (currentPage - 1) * size, shown = filtered.slice(start, start + size);
  const selectedClass = master.classes.find(row => { const parts = classParts(row.name); return parts.grade === grade && parts.section === section; });
  const contextYears = [...new Set(filtered.map(row => row.year))];
  const effectiveYear = year || (contextYears.length === 1 ? contextYears[0] : "");
  const assignments = selectedClass && effectiveYear ? master.assignments.filter(row => row.className === selectedClass.name && row.year === effectiveYear) : [];
  const teacher = assignments.length === 1 ? teachers.find(row => row.id === assignments[0].teacherId) : null;
  const context = { className: selectedClass?.name || (grade ? `Tingkat ${grade}` : "Semua Kelas"), year: effectiveYear || "—", wali: teacher?.nama || (assignments.length ? "Perlu pemeriksaan" : "—"), nip: teacher?.nip_niy || "—", valid: Boolean(selectedClass && effectiveYear && contextYears.length === 1 && assignments.length <= 1 && (!assignments.length || teacher)) };
  const canManage = isAdminRole(user?.role);
  const creating = dialog?.kind === "create";
  const candidates = creating && draft.year === master.activeYear?.name ? students.filter(row => row.classId === draft.classId) : [];
  const selectedStudent = candidates.find(row => row.id === draft?.studentId);
  const uploadRow = creating ? { id: selectedStudent?.id, nama: selectedStudent?.nama || "", nis: selectedStudent?.nis || "", nisn: selectedStudent?.nisn || "", classId: draft.classId, className: master.classes.find(row => row.id === draft.classId)?.name || "", year: draft.year, files: entries[selectedStudent?.id]?.files || {} } : dialog?.row;
  async function task(operation) {
    if (lock.current) return;
    lock.current = true; setBusy(true);
    try { await operation(); } catch (error) { notify(error.message || "Proses berkas gagal.", "error"); }
    finally { lock.current = false; setBusy(false); }
  }
  function openUpload(row) {
    if (readOnly) return;
    setDraft({ scope: "lengkap", keterangan: row.keterangan, files: {} }); setDialog({ kind: "upload", row });
  }
  function openAdd() {
    if (readOnly) return;
    setDraft({ scope: "lengkap", keterangan: "BELUM LENGKAP", files: {}, studentId: "", classId: selectedClass?.id || "", year: year || master.activeYear?.name || "" });
    setDialog({ kind: "create" });
  }
  function changeIntake(key, value) {
    setDraft(old => ({ ...old, [key]: value, ...(key !== "studentId" ? { studentId: "" } : {}) }));
  }
  function chooseFile(key, file) {
    const issue = validateFile(file);
    if (issue) {
      notify(<>{issue}{file?.size > 1024 * 1024 && <><br /><button type="button" className="data-reset" onClick={() => setTutorial({ kind: /\.pdf$/i.test(file.name) ? "pdf" : "image", index: 0, zoom: false })}>Lihat cara kompres disini</button></>}</>, "validation");
      return;
    }
    setDraft(old => ({ ...old, files: { ...old.files, [key]: file } }));
  }
  function commitUpload(row, files) {
    setLogs(old => [{ id: `preview:${crypto.randomUUID()}`, nama: row.nama, nisn: row.nisn, kelas: row.className, year: row.year, status: "completed", message: "Berkas disimpan pada memori pratinjau; belum dikirim ke server.", action: "?", uploader: user?.nama || "Pengguna", date: new Date().toISOString(), demo: false }, ...old]);
    setEntries(old => ({ ...old, [row.id]: { ...old[row.id], year: row.year, state: "active", keterangan: draft.keterangan, files: { ...row.files, ...files } } }));
    setConfirmation(null); setDialog(null); notify("Data berhasil disimpan pada pratinjau.", "success");
  }
  function saveUpload(event) {
    event?.preventDefault();
    if (readOnly) return;
    if (creating && !selectedStudent) { notify("Pilih siswa dari Master Data Siswa sesuai kelas dan tahun ajaran.", "validation"); return; }
    const row = creating ? uploadRow : allRows.find(item => item.id === dialog.row.id);
    if (!row) { notify("Data siswa aktif tidak ditemukan.", "validation"); return; }
    if (creating && entries[row.id]?.state && entries[row.id].state !== "active") { notify("Record berkas siswa berada di arsip atau sampah. Tambah tidak memulihkan record tersebut.", "validation"); return; }
    if (creating && buildFileRows(students, entries, master, true).some(item => item.id !== row.id && ((row.nis && item.nis === row.nis) || (row.nisn && item.nisn === row.nisn)))) { notify("Induk/NISN sudah dipakai record berkas lain. Periksa data sebelum menambahkan hubungan siswa.", "validation"); return; }
    const issue = validateUpload(row, draft, master);
    if (issue) { notify(issue, "validation"); return; }
    const files = Object.fromEntries(Object.entries(uploadFilesForScope(draft.scope, draft.files)).filter(([, file]) => file));
    task(async () => {
      await Promise.all([...new Set(Object.values(files))].map(verifyFile));
      const replaced = Object.keys(files).filter(key => row.files[key]);
      if (replaced.length) setConfirmation({ kind: "overwrite", row, files, message: "File sudah ada. Timpa file yang dipilih?" });
      else commitUpload(row, files);
    });
  }
  function requireClass() {
    if (!selectedClass) return "Pilih satu tingkat dan bagian kelas terlebih dahulu.";
    return "";
  }
  function requestClassAction(kind) {
    if (readOnly && !["zip", "print"].includes(kind)) return;
    const issue = requireClass();
    if (issue) { notify(issue, "validation"); return; }
    if (["archive", "promote"].includes(kind) && !effectiveYear) { notify("Pilih tahun ajaran terlebih dahulu.", "validation"); return; }
    const targets = allRows.filter(row => row.classId === selectedClass.id && (kind === "delete" || !effectiveYear || row.year === effectiveYear));
    if (!targets.length) { notify("Tidak ada data pada kelas dan tahun yang dipilih.", "validation"); return; }
    if (kind === "zip") { task(async () => { downloadBlob(await classZip(targets), `BERKAS_${safeFileName(selectedClass.name)}_${safeFileName(effectiveYear)}.zip`); notify("ZIP berkas kelas berhasil diunduh.", "success"); }); return; }
    if (kind === "print") {
      if (!context.valid) { notify("Pilih satu kelas/tahun dengan konteks wali yang dapat diverifikasi sebelum mencetak.", "validation"); return; }
      task(() => printStudentFiles(shown, context, start)); return;
    }
    if (!canManage) { notify("Aksi ini khusus Admin/Superuser.", "validation"); return; }
    if (kind === "archive") {
      if (grade !== "9") { notify("Hanya kelas 9 yang dapat diarsipkan.", "validation"); return; }
      const invalid = targets.filter(row => !row.nis || !row.nisn);
      if (invalid.length) { notify(`Lengkapi Induk/NISN: ${invalid.slice(0, 10).map(row => row.nama || "(tanpa nama)").join(", ")}.`, "validation"); return; }
      setConfirmation({ kind, targets, message: `Arsipkan kelas ${selectedClass.name} tahun ${effectiveYear}?` }); return;
    }
    if (kind === "promote") {
      if (!["7", "8"].includes(grade)) return;
      const plan = planPromotion(allRows, grade, effectiveYear, master);
      if (plan.issue) { notify(plan.issue, "validation"); return; }
      setConfirmation({ kind, plan, message: `Naikkan seluruh kelas ${grade} → ${Number(grade) + 1}? Tahun ${effectiveYear} → ${plan.nextYear}.` }); return;
    }
    setConfirmation({ kind: "delete", targets, message: `Pindahkan SEMUA data kelas ${selectedClass.name} ke Sampah?` });
  }
  function confirm() {
    if (trashMode && confirmation?.kind?.startsWith("trash-")) {
      if (!canManage) { notify("Aksi ini khusus Admin/Superuser.", "validation"); return; }
      setEntries(old => { const next = { ...old }; for (const row of confirmation.targets) { if (next[row.id]?.state !== "trash") continue; if (confirmation.kind === "trash-delete") delete next[row.id]; else next[row.id] = { ...next[row.id], state: "active", record: next[row.id].record || next[row.id].snapshot }; } return next; });
      setConfirmation(null); notify("Data sampah berhasil diperbarui pada pratinjau.", "success"); return;
    }
    if (readOnly) return;
    if (confirmation.kind === "overwrite") { commitUpload(confirmation.row, confirmation.files); return; }
    if (!canManage) { notify("Aksi ini khusus Admin/Superuser.", "validation"); return; }
    if (confirmation.kind === "promote") {
      const { moves, nextYear } = confirmation.plan;
      setEntries(old => { const next = { ...old }; for (const move of moves) next[move.id] = { ...old[move.id], ...(old[move.id]?.record ? { record: { ...old[move.id].record, classId: move.classId } } : {}), year: nextYear, state: "active" }; return next; });
      setStudents(old => old.map(row => { const move = moves.find(item => item.id === row.id); return move ? { ...row, classId: move.classId } : row; }));
    } else {
      setEntries(old => { const next = { ...old }; for (const row of confirmation.targets) next[row.id] = { ...old[row.id], year: row.year, classId: row.classId, snapshot: { ...row.student, classId: row.classId }, className: row.className, files: row.files, keterangan: row.keterangan, state: confirmation.kind === "archive" ? "archived" : "trash" }; return next; });
    }
    setConfirmation(null); notify("Data berkas berhasil diperbarui pada pratinjau.", "success");
  }
  function download(row) {
    task(async () => {
      const files = await studentDownloads(row);
      if (!files.length) { notify("Tidak ada file yang tersedia (Ijazah & KK kosong).", "validation"); return; }
      files.forEach(item => downloadBlob(item.blob, item.name));
      notify(`${files.length} file berhasil diunduh.${files.length === 1 ? " Sebagian berkas belum tersedia." : ""}`, "info");
    });
  }
  function view(row, key) {
    const file = row.files[key];
    if (!file) { notify("File belum diunggah.", "validation"); return; }
    const url = URL.createObjectURL(file), tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    else notify("Izinkan pembukaan tab baru untuk melihat berkas.", "info");
    window.setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  function trashAction(kind, row) {
    if (!canManage) { notify("Aksi ini khusus Admin/Superuser.", "validation"); return; }
    const targets = row ? [row] : kind.endsWith("all") ? allRows : allRows.filter(item => selection.selected.includes(item.id));
    if (!targets.length) { notify("Pilih data sampah terlebih dahulu.", "validation"); return; }
    const removing = kind.startsWith("delete");
    setConfirmation({ kind: removing ? "trash-delete" : "trash-restore", targets, message: `${removing ? "Hapus permanen" : "Pulihkan"} ${targets.length} data berkas? ${removing ? "Data berkas tidak dapat dipulihkan setelah dihapus. Biodata dan akun siswa tidak dihapus." : "Data kembali ke daftar Berkas Siswa aktif."}` });
  }
  return { trashMode, trashAction, readOnly, master, allRows, filtered, shown, query, grade, section, year, description, sort, pageSize, pages, currentPage, start, selectedClass, context, canManage, dialog, draft, confirmation, tutorial, busy, creating, candidates, uploadRow, openAdd, changeIntake,
    selected: selection.selected, select: selection.select, selectPage: checked => selection.selectPage(shown, checked),
    setClassFilter: next => { setGrade(next.grade); setSection(next.section); setPage(1); }, setYear, setDescription, setSort, setPage,
    setPageSize: value => { setSize(value); setPage(1); }, openUpload, chooseFile, saveUpload, requestClassAction, confirm, download, view,
    closeDialog: () => { if (!lock.current) setDialog(null); }, closeConfirmation: () => setConfirmation(null),
    changeDraft: (key, value) => setDraft(old => ({ ...old, [key]: value })),
    requestDelete: row => setConfirmation({ kind: "delete", targets: [row], message: `Hapus data dan berkas (Ijazah & KK) ${row.nama || row.nis}? Data dipindahkan ke Sampah.` }),
    closeTutorial: () => setTutorial(null),
    tutorialStep: index => setTutorial(old => ({ ...old, index })), zoomTutorial: zoom => setTutorial(old => ({ ...old, zoom })),
  };
}
