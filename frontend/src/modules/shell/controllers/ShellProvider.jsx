"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { hasPreviewPermission } from "../models/preview";
import { useAccount } from "@/modules/account";
import { usePreviewSession } from "@/modules/auth/context";

const ShellContext = createContext(null);

export function ShellProvider({ children }) {
  const router = useRouter();
  const notify = useFeedback();
  const { user, resetAccount } = useAccount();
  const { signOut } = usePreviewSession();
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const isCollapsed = isMobile ? !mobileOpen : desktopCollapsed;
  const [hydrated, setHydrated] = useState(false);
  const [modal, setModal] = useState(null);
  const [pageSearch, setPageSearch] = useState(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");
    const sync = () => { setIsMobile(media.matches); setMobileOpen(false); };
    sync();
    media.addEventListener("change", sync);
    setHydrated(true);
    return () => media.removeEventListener("change", sync);
  }, []);

  const toggleSidebar = useCallback(() => {
    if (isMobile) setMobileOpen(value => !value);
    else setDesktopCollapsed(value => !value);
  }, [isMobile]);
  const closeSidebar = useCallback(() => setMobileOpen(false), []);
  const showPreview = useCallback(message => notify(message), [notify]);
  const requestLogout = useCallback(() => setModal({
    type: "confirm", title: "Konfirmasi Logout",
    message: "Apakah Anda yakin ingin keluar dari aplikasi?",
  }), []);
  const closeModal = useCallback(() => setModal(null), []);

  return <ShellContext.Provider value={{
    isCollapsed, isMobile, toggleSidebar, closeSidebar, hydrated,
    user, role: user.role, loading: false,
    hasPermission: hasPreviewPermission, showPreview, requestLogout,
    pageSearch, setPageSearch,
  }}>
    {children}
    {modal && <Modal {...modal} isOpen onClose={closeModal} onConfirm={() => {
      closeModal();
      resetAccount();
      signOut();
      router.replace("/login");
    }} />}
  </ShellContext.Provider>;
}

export function useShell() {
  const context = useContext(ShellContext);
  if (!context) throw new Error("useShell harus dipakai di dalam ShellProvider.");
  return context;
}
