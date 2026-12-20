"use client";

import { useEffect, useRef, useState } from "react";
import { useShell } from "@/modules/shell";
import { DASHBOARD_DEMO_STATS } from "../models/dashboard";

export default function useDashboardController() {
  const { user } = useShell();
  const [loading, setLoading] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  function refresh() {
    clearTimeout(timer.current);
    setLoading(true);
    // Hanya umpan balik interaksi; tidak memanggil API atau mengubah fixture.
    timer.current = setTimeout(() => setLoading(false), 200);
  }

  return { user, userLoading: false, stats: DASHBOARD_DEMO_STATS, loading, error: null, refresh };
}
