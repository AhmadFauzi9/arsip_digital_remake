// Katalog bawaan RADISTER, dengan ID lama remake dipertahankan untuk relasi.
const INITIAL_SUBJECTS = [
  {
    "id": "subject-pai",
    "code": "PAI",
    "name": "Pendidikan Agama Islam",
    "parentId": "",
    "active": false,
    "removed": false
  },
  {
    "id": "subject-2",
    "code": "AA",
    "name": "Akidah Akhlak",
    "parentId": "subject-pai",
    "active": true,
    "removed": false
  },
  {
    "id": "subject-1",
    "code": "QH",
    "name": "Al Qur`an Hadis",
    "parentId": "subject-pai",
    "active": true,
    "removed": false
  },
  {
    "id": "subject-3",
    "code": "FIK",
    "name": "Fikih",
    "parentId": "subject-pai",
    "active": true,
    "removed": false
  },
  {
    "id": "subject-4",
    "code": "SKI",
    "name": "Sejarah Kebudayaan Islam",
    "parentId": "subject-pai",
    "active": true,
    "removed": false
  },
  {
    "id": "subject-5",
    "code": "BAR",
    "name": "Bahasa Arab",
    "parentId": "",
    "active": true,
    "removed": false
  },
  {
    "id": "subject-6",
    "code": "PP",
    "name": "Pendidikan Pancasila",
    "parentId": "",
    "active": true,
    "removed": false
  },
  {
    "id": "subject-7",
    "code": "BINDO",
    "name": "Bahasa Indonesia",
    "parentId": "",
    "active": true,
    "removed": false
  },
  {
    "id": "subject-8",
    "code": "MTK",
    "name": "Matematika",
    "parentId": "",
    "active": true,
    "removed": false
  },
  {
    "id": "subject-9",
    "code": "IPA",
    "name": "Ilmu Pengetahuan Alam",
    "parentId": "",
    "active": true,
    "removed": false
  },
  {
    "id": "subject-10",
    "code": "IPS",
    "name": "Ilmu Pengetahuan Sosial",
    "parentId": "",
    "active": true,
    "removed": false
  },
  {
    "id": "subject-11",
    "code": "BING",
    "name": "Bahasa Inggris",
    "parentId": "",
    "active": true,
    "removed": false
  },
  {
    "id": "subject-12",
    "code": "PJOK",
    "name": "Pendidikan Jasmani, Olahraga dan Kesehatan",
    "parentId": "",
    "active": true,
    "removed": false
  },
  {
    "id": "subject-14",
    "code": "INFO",
    "name": "Informatika",
    "parentId": "",
    "active": true,
    "removed": false
  },
  {
    "id": "subject-13",
    "code": "SBK",
    "name": "Seni Budaya Keterampilan",
    "parentId": "",
    "active": true,
    "removed": false
  },
  {
    "id": "subject-mulok",
    "code": "MULOK",
    "name": "Muatan Lokal",
    "parentId": "",
    "active": false,
    "removed": false
  },
  {
    "id": "subject-bdaerah",
    "code": "BD",
    "name": "Bahasa Daerah",
    "parentId": "subject-mulok",
    "active": false,
    "removed": false
  },
  {
    "id": "subject-albalaghy",
    "code": "AB",
    "name": "Al Balaghy",
    "parentId": "subject-mulok",
    "active": true,
    "removed": false
  },
  {
    "id": "subject-kenuan",
    "code": "NU",
    "name": "Ke-NU-An",
    "parentId": "subject-mulok",
    "active": true,
    "removed": false
  }
];
export const createSubjectExamples = () => INITIAL_SUBJECTS.map(row => ({ ...row }));
export const visibleSubjects = subjects => subjects.filter(row => !row.removed);
export const emptySubject = () => ({ code: "", name: "", parentId: "", active: true });
export const normalizeSubject = draft => ({ code: String(draft.code || "").trim().toUpperCase(),
  name: String(draft.name || "").trim(), parentId: draft.parentId || "", active: draft.active });
export function validateSubject(draft, subjects, id) {
  const row = normalizeSubject(draft), rows = visibleSubjects(subjects), previous = rows.find(item => item.id === id);
  if (!row.code || row.code.length > 32) return "Kode mata pelajaran wajib diisi, maksimal 32 karakter.";
  if (!row.name || row.name.length > 160) return "Nama mata pelajaran wajib diisi, maksimal 160 karakter.";
  if (typeof row.active !== "boolean") return "Pilih status mata pelajaran yang tersedia.";
  if (subjects.some(item => item.id !== id && item.code.toUpperCase() === row.code)) return "Kode mata pelajaran sudah digunakan.";
  if (row.parentId) {
    const parent = rows.find(item => item.id === row.parentId);
    if (!parent || parent.id === id || parent.parentId) return "Pilih induk mapel tanpa induk lain.";
    if (rows.some(item => item.parentId === id)) return "Mapel yang masih memiliki submapel tidak dapat dipindahkan ke induk lain.";
  }
  if (previous && rows.some(item => item.parentId === id) && row.parentId !== previous.parentId) return "Mapel yang masih memiliki submapel tidak dapat dipindahkan ke induk lain.";
  return "";
}
export function setSubjectActive(subjects, id, active) {
  const target = subjects.find(row => row.id === id && !row.removed);
  if (!target) return subjects;
  return subjects.map(row => row.id === id ? { ...row, active }
    : active && !row.removed && (row.id === target.parentId || row.parentId === id) ? { ...row, active: false } : row);
}
export function reorderSubjects(subjects, id, direction) {
  const rows = visibleSubjects(subjects), index = rows.findIndex(row => row.id === id), target = index + direction;
  if (![-1, 1].includes(direction) || index < 0 || target < 0 || target >= rows.length) return subjects;
  const other = rows[target].id, first = subjects.findIndex(row => row.id === id), second = subjects.findIndex(row => row.id === other), next = [...subjects];
  [next[first], next[second]] = [next[second], next[first]];
  return next;
}
export function removeSubject(subjects, id) {
  return subjects.map(row => row.id === id ? { ...row, removed: true, active: false }
    : row.parentId === id ? { ...row, parentId: "" } : row);
}
