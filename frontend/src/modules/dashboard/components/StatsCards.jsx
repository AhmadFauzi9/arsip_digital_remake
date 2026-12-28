"use client";

import Icon from "@/components/ui/Icon";
// frontend/src/components/dashboard/StatsCards.jsx

import React from "react";

export default function StatsCards({ stats = {}, loading = false }) {
  const cards = [
    {
      title: "TOTAL SISWA",
      value: stats?.total_siswa ?? "—",
      subtext: stats?.year_context === "READY"
        ? `Siswa aktif · ${stats.tahun_ajaran_aktif}`
        : "Tahun aktif belum dapat ditentukan",
      icon: "graduation-cap",
    },
    {
      title: "TOTAL GURU",
      value: stats?.total_guru ?? "—",
      subtext: "Tenaga pendidik & staf",
      icon: "chalkboard-user",
    },
    {
      title: "TOTAL KELAS",
      value: stats?.total_kelas ?? "—",
      subtext: "Kelas resmi lintas tahun",
      icon: "school",
    },
    {
      title: "TAHUN AJARAN",
      compactValue: true,
      value: stats?.tahun_ajaran_aktif || "-",
      subtext: stats.activeSemester ? `Semester ${stats.activeSemester} · Nilai ${stats.gradeEntryOpen ? "dibuka" : "ditutup"} (pratinjau)` : "Periode aktif",
      icon: "calendar-days",
    },
  ];

  return <>{cards.map(c => <article className="overview-stat-card" key={c.title}>
    <div className="overview-stat-label"><Icon name={c.icon} source="fontawesome" aria-hidden="true" /><span>{c.title}</span></div>
    <strong className={`overview-stat-value${c.compactValue ? " is-year" : ""}`}>{loading ? "…" : c.value}</strong>
    <p>{c.subtext}</p>
  </article>)}</>;
}
