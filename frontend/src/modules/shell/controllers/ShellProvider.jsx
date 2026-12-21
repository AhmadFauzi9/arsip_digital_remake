"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Modal from "@/components/ui/Modal";
import { useFeedback } from "@/components/ui/FeedbackProvider";
import { hasPreviewPermission } from "../models/preview";
import { useAccount } from "@/modules/account";

const ShellContext = createContext(null);

export function ShellProvider({ children }) {
  const router = useRouter();
  const notify = useFeedback();
  const { user, resetAccount } = useAccount();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [modal, setModal] = useState(null);

  useEffect(() => {
    // Sidebar ponsel mulai tertutup. Preferensi hanya hidup selama layout terpasang.
    setIsCollapsed(window.matchMedia("(max-width: 768px)").matches);
    setHydrated(true);
  }, []);

  const toggleSidebar = useCallback(() => setIsCollapsed(value => !value), []);
  const showPreview = useCallback(message => notify(message), [notify]);
  const requestLogout = useCallback(() => setModal({
    type: "confirm", title: "Konfirmasi Logout",
    message: "Apakah Anda yakin ingin keluar dari aplikasi?",
  }), []);
  const closeModal = useCallback(() => setModal(null), []);

  return <ShellContext.Provider value={{
    isCollapsed, toggleSidebar, hydrated,
    user, role: user.role, loading: false,
    hasPermission: hasPreviewPermission, showPreview, requestLogout,
  }}>
    {children}
    {modal && <Modal {...modal} isOpen onClose={closeModal} onConfirm={() => {
      closeModal();
      resetAccount();
      router.replace("/login");
    }} />}
  </ShellContext.Provider>;
}

export function useShell() {
  const context = useContext(ShellContext);
  if (!context) throw new Error("useShell harus dipakai di dalam ShellProvider.");
  return context;
}
