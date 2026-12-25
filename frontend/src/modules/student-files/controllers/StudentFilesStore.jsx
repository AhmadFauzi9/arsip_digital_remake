"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { useStudentRecords } from "@/modules/students/context";
import { createArchiveExamples, createArchiveExampleFiles, createTrashExamples } from "../models/archiveExamples";
import { createUploadLogExamples } from "../models/uploadLogs";
const Context = createContext(null);
export function StudentFilesStoreProvider({ children }) {
  const [logs, setLogs] = useState(createUploadLogExamples);
  const { students } = useStudentRecords();
  const [entries, setEntries] = useState(() => ({ ...Object.fromEntries(students.map(row => [row.id, { state: "active" }])), ...createArchiveExamples(), ...createTrashExamples() }));
  useEffect(() => {
    let cancelled = false;
    createArchiveExampleFiles({ ...createArchiveExamples(), ...createTrashExamples() }).then(files => {
      if (!cancelled) setEntries(old => Object.fromEntries(Object.entries(old).map(([id, entry]) => [id, entry.demo && files[id] ? { ...entry, files: { ...files[id], ...entry.files } } : entry])));
    }).catch(() => {});
    return () => { cancelled = true; };
  }, []);
  return <Context.Provider value={{ entries, setEntries, logs, setLogs }}>{children}</Context.Provider>;
}
export function useStudentFilesStore() {
  const store = useContext(Context);
  if (!store) throw new Error("useStudentFilesStore memerlukan StudentFilesStoreProvider.");
  return store;
}
