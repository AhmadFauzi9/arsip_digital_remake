"use client";
import { useEffect, useState } from "react";

export default function useRowSelection(rows) {
  const [selected, setSelected] = useState([]);
  useEffect(() => {
    const available = new Set(rows.map(row => row.id));
    setSelected(old => old.some(id => !available.has(id)) ? old.filter(id => available.has(id)) : old);
  }, [rows]);
  const select = (id, checked) => setSelected(old => checked ? [...new Set([...old, id])] : old.filter(value => value !== id));
  const selectPage = (shown, checked) => setSelected(old => checked ? [...new Set([...old, ...shown.map(row => row.id)])] : old.filter(id => !shown.some(row => row.id === id)));
  return { selected, setSelected, select, selectPage };
}
