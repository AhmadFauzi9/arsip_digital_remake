"use client";

import { useEffect, useRef, useState } from "react";
import { useShell } from "@/modules/shell";
import { useMasterData } from "@/modules/master";
import { DASHBOARD_DEMO_STATS } from "../models/dashboard";

export default function useDashboardController() {
  const { user } = useShell();
  const { classes, years, activeYear, activeSemester, gradeEntryOpen } = useMasterData();
  const stats = { ...DASHBOARD_DEMO_STATS, activeSemester, gradeEntryOpen, total_kelas: classes.length, tahun_ajaran_aktif: activeYear?.name || "", total_tahun_ajaran: years.length, year_context: activeYear ? "READY" : "EMPTY" };
  const [loading, setLoading] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  function refresh() {
    clearTimeout(timer.current);
    setLoading(true);
    // Hanya umpan balik interaksi; tidak memanggil API atau mengubah fixture.
    timer.current = setTimeout(() => setLoading(false), 200);
  }

  return { user, userLoading: false, stats, loading, error: null, refresh };
}
