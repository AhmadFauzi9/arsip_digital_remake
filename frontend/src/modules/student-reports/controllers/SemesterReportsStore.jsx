"use client";
import { createContext, useContext, useState } from "react";
const Context = createContext(null);
export function SemesterReportsStoreProvider({ children }) {
  const [records, setRecords] = useState({});
  return <Context.Provider value={{ records, setRecords }}>{children}</Context.Provider>;
}
export function useSemesterReportsStore() { const value = useContext(Context); if (!value) throw new Error("SemesterReportsStoreProvider diperlukan."); return value; }
