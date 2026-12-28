"use client";
import { createContext, useContext, useState } from "react";
import { useYearReferences } from "@/modules/master";
const Context = createContext(null);
export function SemesterReportsStoreProvider({ children }) {
  const [records, setRecords] = useState({});
  useYearReferences("student-reports", Object.values(records).map(row => row.period));
  return <Context.Provider value={{ records, setRecords }}>{children}</Context.Provider>;
}
export function useSemesterReportsStore() { const value = useContext(Context); if (!value) throw new Error("SemesterReportsStoreProvider diperlukan."); return value; }
