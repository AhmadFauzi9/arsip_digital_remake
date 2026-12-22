"use client";

import { ShellProvider, useShell } from "../controllers/ShellProvider";
import Sidebar from "./Sidebar";
import TopNavbar from "./TopNavbar";
import "@/styles/dashboard-shell.css";

function ShellContent({ children }) {
  const { isCollapsed, isMobile } = useShell();
  return <div className="dashboard-compact flex min-h-screen w-full">
    <Sidebar />
    <main inert={isMobile && !isCollapsed ? "" : undefined} className="content dashboard-content flex-1 min-h-screen transition-all duration-300 p-0"
      style={{ "--dashboard-sidebar-width": isCollapsed ? "var(--dash-sidebar-collapsed-width)" : "var(--dash-sidebar-width)" }}>
      <TopNavbar />
      <div className="dashboard-content-wrapper w-full mx-auto p-4 pt-4 md:p-8 md:pt-4 space-y-6">{children}</div>
    </main>
  </div>;
}

export default function DashboardShell({ children }) {
  return <ShellProvider><ShellContent>{children}</ShellContent></ShellProvider>;
}
