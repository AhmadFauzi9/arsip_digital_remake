"use client";
import { MENU_ICONS } from "@/utils/menuIcons";

import Image from "next/image";
import useDashboardController from "../controllers/useDashboardController";
import Icon from "@/components/ui/Icon";
import Breadcrumb from "@/components/ui/Breadcrumb";
import StatsCards from "../components/StatsCards";
import RaportCompleteness from "../components/RaportCompleteness";
import BerkasCompleteness from "../components/BerkasCompleteness";
import IjazahCollectionChart from "../components/IjazahCollectionChart";
import "@/styles/dashboard-overview.css";

export default function DashboardView() {
  const { user, userLoading, stats, loading, error, refresh } = useDashboardController();
  const name = String(user?.display_name || user?.user?.name || user?.name || user?.username || "Pengguna").toUpperCase();
  const activity = [...(stats?.trend_upload_7hari || [])].reverse().filter(day => day.ijazah + day.skl + day.berkas > 0);

  return <div className="dashboard-overview" aria-busy={loading}>
    <header className="overview-heading" data-page-heading="ijazah">
      <div className="overview-heading-copy">
        <span className="overview-home-icon"><Icon src={MENU_ICONS.home} aria-hidden="true" /></span>
        <div><h1>Dashboard Utama</h1><Breadcrumb items={[{ label: "Beranda", href: "/home", icon: "/icons/home-alt.svg" }, { label: "Dashboard Utama" }]} /></div>
      </div>
      <span className="overview-demo-badge">Data contoh</span>
      <button className="overview-refresh" onClick={refresh} disabled={loading} aria-label="Refresh statistik dashboard" data-ui-tooltip="Refresh statistik"><Icon name="arrows-rotate" source="fontawesome" aria-hidden="true" /><span>{loading ? "Memuat…" : "Refresh"}</span></button>
    </header>

    <section className="overview-welcome" aria-label="Selamat datang">
      <div className="overview-welcome-art" aria-hidden="true">
        <Image src="/illustrations/Halaman Kampus Hijau untuk Arsip Digital.png" alt="" fill sizes="(max-width: 640px) 100vw, 46vw" className="overview-art-campus" priority />
      </div>
      <div className="overview-welcome-copy"><h2>Selamat Datang, {userLoading ? "…" : name}!</h2><p>Sistem Manajemen Arsip Pendidikan MTs Al Amiriyyah</p></div>
      <div className="overview-welcome-divider" aria-hidden="true" />
    </section>

    {error && <div role="alert" className="overview-error">{error} <button onClick={refresh} disabled={loading}>Coba lagi</button></div>}
    <section className="overview-stat-grid" aria-label="Statistik utama"><StatsCards stats={stats} loading={loading} /></section>

    <div className="overview-chart-grid">
      <BerkasCompleteness />
      <RaportCompleteness />
      <IjazahCollectionChart />
    </div>

    <section className="overview-panel overview-activity"><h2>Aktivitas Arsip Terbaru</h2>
      <p className="overview-caption">Ringkasan unggahan 7 hari terakhir</p>
      {loading ? <p className="overview-empty" role="status">Memuat aktivitas arsip…</p> : error ? <p className="overview-empty">Aktivitas belum dapat dimuat.</p> : activity.length ? <ul>{activity.map(day => <li key={day.date}><span className="overview-activity-dot" /><span>{[[day.ijazah, "Ijazah"], [day.skl, "SKL"], [day.berkas, "Berkas Siswa"]].filter(([count]) => count > 0).map(([count, label]) => `${count} ${label}`).join(" · ")} diunggah</span><time dateTime={day.date}>{new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", timeZone: "Asia/Jakarta" }).format(new Date(`${day.date}T12:00:00+07:00`))}</time></li>)}</ul> : <p className="overview-empty">Belum ada aktivitas unggah dalam 7 hari terakhir.</p>}
    </section>

  </div>;
}
