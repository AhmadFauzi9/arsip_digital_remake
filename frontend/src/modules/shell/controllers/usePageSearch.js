"use client";
import { useEffect } from "react";
import { useShell } from "./ShellProvider";
export default function usePageSearch({ value, onChange, label, placeholder, title }) {
  const { setPageSearch } = useShell();
  useEffect(() => {
    setPageSearch({ value, onChange, label, placeholder, title });
    return () => setPageSearch(null);
  }, [value, onChange, label, placeholder, title, setPageSearch]);
}
