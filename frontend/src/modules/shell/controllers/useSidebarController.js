"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useShell } from "./ShellProvider";
import { buildSidebarNavigation } from "../models/navigation";
import { lockBodyScroll } from "@/utils/scrollLock";

export default function useSidebarController() {
  const pathname = usePathname();
  const { isCollapsed, isMobile, toggleSidebar, closeSidebar, hydrated, user, role, loading, hasPermission, showPreview } = useShell();
  const [transitionsReady, setTransitionsReady] = useState(false);
  const [tooltip, setTooltip] = useState(null);
  const sidebarRef = useRef(null);
  const flyoutRef = useRef(null);
  const [openMenu, setOpenMenu] = useState(null);
  const [flyout, setFlyout] = useState(null);
  const tooltipAnchor = useRef(null);
  const { groups, sections, isActive, isAdminOrSuper } = buildSidebarNavigation({ pathname, user, role, loading, hasPermission });
  const activeGroup = groups.find(group => group.items.some(item => item.active))?.key;
  useEffect(() => { setOpenMenu(activeGroup || null); }, [pathname, activeGroup]);

  useEffect(() => {
    if (!isMobile || isCollapsed) return;
    const previous = document.activeElement;
    const unlock = lockBodyScroll();
    const controls = () => [...sidebarRef.current.querySelectorAll('a[href],button:not(:disabled),[tabindex="0"]')].filter(el => el.getClientRects().length && !el.closest('[inert]'));
    controls()[0]?.focus();
    const trap = event => {
      if (event.key !== "Tab") return;
      const items = controls(), first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", trap);
    return () => { unlock(); document.removeEventListener("keydown", trap); if (previous?.isConnected) previous.focus(); };
  }, [isMobile, isCollapsed]);
  useEffect(() => {
    if (!hydrated) return;
    const frame = requestAnimationFrame(() => setTransitionsReady(true));
    return () => cancelAnimationFrame(frame);
  }, [hydrated]);
  useEffect(() => {
    tooltipAnchor.current = null;
    setTooltip(null);
    setFlyout(null);
  }, [pathname, isCollapsed]);
  useEffect(() => {
    const dismiss = () => { tooltipAnchor.current = null; setTooltip(null); };
    const escape = event => {
      if (event.key !== "Escape") return;
      dismiss();
      setFlyout(null);
      if (!isMobile) setOpenMenu(null);
      if (isMobile && !isCollapsed) closeSidebar();
    };
    window.addEventListener("resize", dismiss);
    window.addEventListener("scroll", dismiss, true);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("resize", dismiss);
      window.removeEventListener("scroll", dismiss, true);
      document.removeEventListener("keydown", escape);
    };
  }, [isMobile, isCollapsed, closeSidebar]);

  const dismissTooltip = () => { tooltipAnchor.current = null; setTooltip(null); };
  const showTooltip = (event, text) => {
    if (!isCollapsed || !hydrated) return;
    const rect = event.currentTarget.getBoundingClientRect();
    tooltipAnchor.current = event.currentTarget;
    setTooltip({text, top: Math.max(16, Math.min(window.innerHeight - 16, rect.top + rect.height / 2)), left: rect.right + 10});
  };
  useEffect(() => {
    if (!flyout) return;
    const closeOutside = event => {
      if (!sidebarRef.current?.contains(event.target) && !flyoutRef.current?.contains(event.target)) setFlyout(null);
    };
    const close = event => {
      if (event?.type === "scroll" && flyoutRef.current?.contains(event.target)) return;
      setFlyout(null);
    };
    document.addEventListener("pointerdown", closeOutside);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", close, true);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", close, true);
    };
  }, [flyout]);
  const toggleMenu = (group, event) => {
    dismissTooltip();
    if (!isCollapsed) { setOpenMenu(current => current === group.key ? null : group.key); return; }
    const rect = event.currentTarget.getBoundingClientRect();
    const panelHeight = Math.min(group.items.length * 38 + 8, window.innerHeight - 16);
    const top = Math.max(8, Math.min(rect.top, window.innerHeight - panelHeight - 8));
    const sidebarRight = sidebarRef.current?.getBoundingClientRect().right ?? rect.right;
    setFlyout(current => current?.key === group.key ? null : {
      key: group.key, left: sidebarRight + 12, top,
      arrowTop: Math.max(12, Math.min(rect.top + rect.height / 2 - top, panelHeight - 12)),
    });
  };

  const navigate = () => {
    dismissTooltip();
    setFlyout(null);
    if (isMobile && !isCollapsed) closeSidebar();
  };
  const handleNavigation = (event, item) => {
    navigate();
    if (!["/home", "/dashboard", "/master_siswa", "/berkas_siswa", "/berkas_siswa/arsip", "/berkas_siswa/trash_berkas_siswa", "/berkas_siswa/riwayat", "/berkas_siswa/proses", "/raport_siswa/semester", "/guru/data", "/guru/koordinator", "/guru/master-jabatan", "/guru/riwayat-penugasan", "/wali-kelas", "/guru/wali-kelas", "/settings/admin-accounts"].includes(item.href)) {
      event.preventDefault();
      showPreview(`${item.label} belum dibuat pada tahap frontend dashboard ini.`);
    }
  };
  return { isCollapsed, toggleSidebar, hydrated, user, role, groups, sections, isActive, isAdminOrSuper, isMobile, transitionsReady, tooltip, sidebarRef, flyoutRef, flyout, openMenu, dismissTooltip, showTooltip, toggleMenu, navigate, handleNavigation };
}
