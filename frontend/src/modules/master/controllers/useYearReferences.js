"use client";
import { useEffect } from "react";
import { useMasterData } from "./MasterDataProvider";

// Stable content dependency: callers may derive a fresh array on every render.
export default function useYearReferences(owner, names) {
  const { registerYearReferences } = useMasterData();
  const key = JSON.stringify([...new Set(names.filter(Boolean))].sort());
  useEffect(() => registerYearReferences(owner, JSON.parse(key)), [owner, key, registerYearReferences]);
}
