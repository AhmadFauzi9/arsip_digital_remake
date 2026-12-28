"use client";
import Link from "next/link";
import Image from "next/image";
import { previewRoleLabel } from "@/utils/previewRoles";
import Icon from "@/components/ui/Icon";
import OutlineIcon from "@/components/ui/OutlineIcon";
import Avatar from "@/components/ui/Avatar";
import useNavbarController from "../controllers/useNavbarController";
import NavbarSearch from "./NavbarSearch";

export default function TopNavbar() {
  const { pathname, isCollapsed, toggleSidebar, role, username, avatarSrc, periodYear, periodSemester, openDropdown, setOpenDropdown, headerRef, settingsButtonRef, accountButtonRef, canShowSettings, canOpenSettingsPage, canRegister, isRegisterOpen, openRegister, requestLogout, openNotifications } = useNavbarController();
  return (
    <header className="dashboard-top-navbar" ref={headerRef}>
      <div className="top-navbar-start">
        <button
          type="button"
          className="top-navbar-toggle"
          onClick={toggleSidebar}
          aria-label={isCollapsed ? "Buka sidebar" : "Tutup sidebar"}
          aria-expanded={!isCollapsed}
          aria-controls="sidebar"
          data-ui-tooltip={isCollapsed ? "Buka sidebar" : "Tutup sidebar"}
        >
          <Icon
            src="/icons/sidebar-left-alt.svg"
            className="top-navbar-menu-icon"
            aria-hidden="true"
          />
        </button>
        <Link href="/home" className="top-navbar-mobile-brand" aria-label="Beranda SI-MATSAMA"><Image src="/logos/SI-MATSAMA_logo_hijau.svg" alt="SI-MATSAMA" width={1171} height={273} /></Link>
      </div>

      <NavbarSearch />

      <div className="top-navbar-end">
        {(() => {
          const periodContent = <>
            <OutlineIcon name="calendar-days" aria-hidden="true" />
            <span className="top-navbar-period-text">
              <strong>{periodYear}</strong>
              {periodSemester && <span className="top-navbar-period-semester">Semester {periodSemester}</span>}
            </span>
          </>;
          return canOpenSettingsPage ? (
            <Link href="/settings/master/tahun" className="top-navbar-period is-link" prefetch={false} title="Kelola Periode Akademik" aria-label={`Periode Aktif: ${periodYear}${periodSemester ? ` Semester ${periodSemester}` : ""}`}>
              {periodContent}
            </Link>
          ) : (
            <div className="top-navbar-period" title="Periode Akademik Aktif" aria-label={`Periode Aktif: ${periodYear}${periodSemester ? ` Semester ${periodSemester}` : ""}`}>
              {periodContent}
            </div>
          );
        })()}
        <span className="top-navbar-divider" aria-hidden="true" />
        <div className="top-navbar-menu-wrap">
          <button
            type="button"
            className="top-navbar-settings"
            aria-label="Notifications"
            data-ui-tooltip="Notifikasi"
            onClick={openNotifications}
            aria-haspopup="menu"
          >
            <Icon src="/icons/notification-bell.svg" aria-hidden="true" />
          </button>
        </div>
        {canShowSettings && (
          <div className="top-navbar-menu-wrap">
            <button
              ref={settingsButtonRef}
              type="button"
              className="top-navbar-settings"
              aria-label="Pengaturan"
              aria-haspopup="menu"
              aria-expanded={openDropdown === "settings"}
              onClick={() =>
                setOpenDropdown((current) =>
                  current === "settings" ? null : "settings",
                )
              }
            >
              <Icon src="/icons/setting-1.svg" aria-hidden="true" />
            </button>
            {openDropdown === "settings" && (
              <div
                className="top-navbar-dropdown top-navbar-settings-dropdown"
                role="menu"
              >
                {canOpenSettingsPage && (
                  <>
                    <Link
                      href="/settings/access"
                      role="menuitem"
                      aria-current={
                        pathname === "/settings/access" ? "page" : undefined
                      }
                      className="top-navbar-dropdown-link"
                      prefetch={false} onClick={() => setOpenDropdown(null)}
                    >
                      <OutlineIcon name="gear" aria-hidden="true" />
                      Hak Akses
                    </Link>
                    <Link
                      href="/settings/master/kelas"
                      role="menuitem"
                      aria-current={
                        pathname === "/settings/master" ||
                        pathname === "/settings/master/kelas"
                          ? "page"
                          : undefined
                      }
                      className="top-navbar-dropdown-link"
                      prefetch={false} onClick={() => setOpenDropdown(null)}
                    >
                      <OutlineIcon name="school" aria-hidden="true" />
                      Master Kelas
                    </Link>
                    <Link
                      href="/settings/master/tahun"
                      role="menuitem"
                      aria-current={
                        pathname === "/settings/master/tahun"
                          ? "page"
                          : undefined
                      }
                      className="top-navbar-dropdown-link"
                      prefetch={false} onClick={() => setOpenDropdown(null)}
                    >
                      <OutlineIcon name="calendar-days" aria-hidden="true" />
                      Periode Akademik
                    </Link>
                    <Link href="/settings/master/mapel" role="menuitem" aria-current={pathname === "/settings/master/mapel" ? "page" : undefined} className="top-navbar-dropdown-link" prefetch={false} onClick={() => setOpenDropdown(null)}>
                      <OutlineIcon name="book-open" aria-hidden="true" />
                      Mata Pelajaran
                    </Link>
                    <Link href="/settings/master/siswa" role="menuitem" aria-current={pathname === "/settings/master/siswa" ? "page" : undefined} className="top-navbar-dropdown-link" prefetch={false} onClick={() => setOpenDropdown(null)}>
                      <OutlineIcon name="address-card" aria-hidden="true" />
                      Master Data Siswa
                    </Link>
                  </>
                )}
                <Link href="/settings/raport" role="menuitem" aria-current={pathname === "/settings/raport" ? "page" : undefined} className="top-navbar-dropdown-link" prefetch={false} onClick={() => setOpenDropdown(null)}><OutlineIcon name="gear" aria-hidden="true" />Pengaturan Raport</Link>
                {canRegister && (
                  <button
                    type="button"
                    role="menuitem"
                    className="top-navbar-dropdown-link"
                    onClick={openRegister}
                    data-active={isRegisterOpen || undefined}
                  >
                    <OutlineIcon name="user-plus" aria-hidden="true" />
                    Register
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        <div className="top-navbar-menu-wrap">
          <button
            ref={accountButtonRef}
            type="button"
            className="top-navbar-account-button"
            aria-label={`Akun ${username}`}
            aria-haspopup="menu"
            aria-expanded={openDropdown === "account"}
            onClick={() =>
              setOpenDropdown((current) =>
                current === "account" ? null : "account",
              )
            }
          >
            <Avatar name={username} src={avatarSrc} className="top-navbar-avatar top-navbar-initials" />
            <span className="top-navbar-user-copy">
              <span className="top-navbar-username">{username}</span>
              <span className="top-navbar-role">{previewRoleLabel(role)}</span>
            </span>
            <span className="top-navbar-chevron" aria-hidden="true" />
          </button>
          {openDropdown === "account" && (
            <div
              className="top-navbar-dropdown top-navbar-account-dropdown"
              role="menu"
            >
              <div className="top-navbar-dropdown-identity">
                <Avatar name={username} src={avatarSrc} className="top-navbar-avatar top-navbar-initials" />
                <span className="top-navbar-user-copy">
                  <span className="top-navbar-username">{username}</span>
                  <span className="top-navbar-role">{role || "User"}</span>
                </span>
              </div>
              {[
                { href: "/profil", label: "Profil Saya", icon: "user" },
                { href: "/riwayat-akun", label: "Aktivitas Akun", icon: "clock-rotate-left" },
                { href: "/keamanan-akun", label: "Keamanan Akun", icon: "shield-halved" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="top-navbar-dropdown-link"
                  prefetch={false} onClick={() => setOpenDropdown(null)}
                >
                  <OutlineIcon name={item.icon} aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              ))}
              <button
                type="button"
                role="menuitem"
                className="top-navbar-dropdown-link top-navbar-logout"
                onClick={requestLogout}
              >
                <OutlineIcon name="right-from-bracket" aria-hidden="true" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>

    </header>
  );
}
