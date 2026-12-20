"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useShell } from "./ShellProvider";

export default function useNavbarController() {
  const pathname = usePathname();
  const { isCollapsed, toggleSidebar, user, role, showPreview, requestLogout } = useShell();
  const [openDropdown, setOpenDropdown] = useState(null);
  const headerRef = useRef(null);
  const settingsButtonRef = useRef(null);
  const accountButtonRef = useRef(null);

  useEffect(() => {
    if (!openDropdown) return;
    const pointer = event => {
      if (!headerRef.current?.contains(event.target)) setOpenDropdown(null);
    };
    const keyboard = event => {
      if (event.key !== "Escape") return;
      setOpenDropdown(null);
      (openDropdown === "settings" ? settingsButtonRef : accountButtonRef).current?.focus();
    };
    document.addEventListener("pointerdown", pointer);
    document.addEventListener("keydown", keyboard);
    return () => {
      document.removeEventListener("pointerdown", pointer);
      document.removeEventListener("keydown", keyboard);
    };
  }, [openDropdown]);

  return {
    pathname, isCollapsed, toggleSidebar, role, username: user.display_name, avatarSrc: user.photo_url,
    openDropdown, setOpenDropdown, headerRef, settingsButtonRef, accountButtonRef,
    canShowSettings: true, canOpenSettingsPage: true, canRegister: true,
    isRegisterOpen: false,
    openRegister() {
      setOpenDropdown(null);
      showPreview("Pendaftaran akun belum dibuat pada tahap frontend dashboard ini.");
    },
    requestLogout() { setOpenDropdown(null); requestLogout(); },
    handlePreviewNavigation(event) {
      event.preventDefault();
      setOpenDropdown(null);
      showPreview("Halaman ini belum dibuat pada tahap frontend dashboard ini.");
    },
    openNotifications() {
      showPreview("Notifikasi belum tersedia pada pratinjau frontend ini.");
    },
    showPreview,
  };
}
