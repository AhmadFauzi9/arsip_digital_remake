"use client";
import { useYearReferences } from "@/modules/master";
import { useStudentFilesStore } from "./StudentFilesStore";

// Root file state survives logout; register its references inside the dashboard master scope.
export default function StudentFilesMasterReferences() {
  const { entries } = useStudentFilesStore();
  useYearReferences("student-files", Object.values(entries).map(row => row.year));
  return null;
}
