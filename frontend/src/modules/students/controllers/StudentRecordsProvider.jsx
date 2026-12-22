"use client";
import { createContext, useContext, useRef, useState } from "react";
import { createStudentExamples, createStudentFieldRules } from "../models/students";
import { createStudentAccount } from "../models/studentAccounts";

const Context = createContext(null);
export function StudentRecordsProvider({ children }) {
  const [students, setStudents] = useState(() => createStudentExamples().map((row, index) => ({ ...row, ...createStudentAccount(row), ...(index === 0 ? { username: "siswa" } : {}) })));
  const sequence = useRef(0);
  const [fieldRules, setFieldRules] = useState(createStudentFieldRules);
  return <Context.Provider value={{ students, setStudents, fieldRules, setFieldRules, nextStudentId: () => `student-new-${++sequence.current}` }}>{children}</Context.Provider>;
}
export function useStudentRecords() {
  const value = useContext(Context);
  if (!value) throw new Error("useStudentRecords memerlukan StudentRecordsProvider.");
  return value;
}
