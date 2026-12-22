"use client";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/ui/Icon";
import Avatar from "@/components/ui/Avatar";
import { previewRoleLabel } from "@/utils/previewRoles";
import useSidebarController from "../controllers/useSidebarController";

export default function Sidebar() {
  const { isCollapsed, toggleSidebar, hydrated, user, role, groups, sections, isActive, isMobile, transitionsReady, tooltip, sidebarRef, flyoutRef, flyout, openMenu, dismissTooltip, showTooltip, toggleMenu, navigate, handleNavigation } = useSidebarController();
  const visualCollapsed = isCollapsed && !isMobile;
  const renderLink = (item, groupLabel = "", inFlyout = false) => {
    const label = item.disabled ? `${item.label} (Segera Hadir)` : item.label;
    const accessibleLabel = item.label === "Sampah" ? `${item.label} ${groupLabel}` : label;
    const common = {
      className: `sidebar-nav-link${item.active ? " active" : ""}${item.disabled ? " is-disabled" : ""}`,
      "aria-label": accessibleLabel,
      "data-tooltip": visualCollapsed ? accessibleLabel : undefined,
      onMouseEnter: event => showTooltip(event, accessibleLabel),
      onMouseLeave: dismissTooltip,
      onFocus: event => showTooltip(event, accessibleLabel),
      onBlur: dismissTooltip,
    };
    const content = <><span className="sidebar-nav-icon"><Icon src={item.icon} aria-hidden="true" /></span><span className="sidebar-nav-label" aria-hidden={visualCollapsed && !inFlyout ? true : undefined}>{item.label}</span></>;
    return <li key={item.href || item.label}>
      {item.disabled ? <span {...common} aria-disabled="true" tabIndex={0}>{content}</span> : <Link {...common} href={item.href} aria-current={item.active ? "page" : undefined} prefetch={false} onClick={event => handleNavigation(event, item)}>{content}</Link>}
    </li>;
  };

  const renderParent = group => {
    const opened = visualCollapsed ? flyout?.key === group.key : openMenu === group.key;
    return <li key={group.key} className="sidebar-parent-menu">
      <button type="button" className={`sidebar-nav-link sidebar-parent-toggle${group.items.some(item => item.active) ? " active" : ""}`} aria-label={group.title}
        aria-expanded={!!opened} aria-controls={`sidebar-submenu-${group.key}`} onClick={event => toggleMenu(group, event)}
        onMouseEnter={event => showTooltip(event, group.title)} onMouseLeave={dismissTooltip} onFocus={event => showTooltip(event, group.title)} onBlur={dismissTooltip}>
        <span className="sidebar-nav-icon"><Icon src={group.icon} aria-hidden="true" /></span>
        <span className="sidebar-nav-label" aria-hidden={visualCollapsed ? "" : undefined}>{group.title}</span><span className={`sidebar-parent-chevron${opened ? " is-open" : ""}`} aria-hidden="true"><Icon name="chevron-right" /></span>
      </button>
      <ul id={visualCollapsed ? undefined : `sidebar-submenu-${group.key}`} className={`sidebar-menu-list sidebar-submenu-list${!visualCollapsed && opened ? " is-open" : ""}`} style={{"--submenu-height": `${Math.max(0, group.items.length * 38 - 4)}px`}} aria-hidden={visualCollapsed || !opened} inert={visualCollapsed || !opened ? "" : undefined}>
        {group.items.map(item => renderLink(item, group.title))}
      </ul>
    </li>;
  };
  const popupGroup = groups.find(group => group.key === flyout?.key);

  return <>
    {isMobile && <button type="button" className={`sidebar-mobile-backdrop${!isCollapsed ? " is-open" : ""}`} aria-label="Tutup sidebar" aria-hidden={isCollapsed} tabIndex={-1} disabled={isCollapsed} onClick={toggleSidebar} />}
    <aside ref={sidebarRef} id="sidebar" aria-label="Navigasi SI-MATSAMA" role={isMobile && !isCollapsed ? "dialog" : undefined} aria-modal={isMobile && !isCollapsed ? true : undefined} className={`sidebar sidebar-grouped${isCollapsed && !isMobile ? " collapsed" : ""}${isMobile && isCollapsed ? " mobile-hidden" : ""}${isMobile && !isCollapsed ? " is-mobile-open" : ""}${!hydrated || !transitionsReady ? " no-transition" : ""}`} inert={isMobile && isCollapsed ? "" : undefined}>
      <div className="sidebar-brand-header">
        <Link href="/home" className="sidebar-brand" aria-label="SI-MATSAMA" onClick={navigate}>
          <Image src={visualCollapsed ? "/logos/SI-MATSAMA_icon_putih.svg" : "/logos/SI-MATSAMA_logo_putih.svg"} alt="SI-MATSAMA" width={visualCollapsed ? 754 : 1171} height={visualCollapsed ? 779 : 273} className="sidebar-brand-image" priority />
        </Link>
        {isMobile && <button type="button" className="sidebar-mobile-close" aria-label="Tutup menu navigasi" onClick={toggleSidebar}><Icon name="xmark" /></button>}
      </div>
      <div className="sidebar-brand-divider" aria-hidden="true" />
      <nav className="sidebar-navigation" aria-label="Menu utama" onScroll={dismissTooltip}>
        <ul className="sidebar-menu-list sidebar-home">{renderLink({href: "/home",label: "Dashboard",icon: "/icons/home-alt.svg",active: isActive("/home")})}</ul>
        {sections.filter(section => section.items.length).map(section => <section
          key={section.key} className="sidebar-section" aria-labelledby={`sidebar-section-${section.key}`}>
          <h2 id={`sidebar-section-${section.key}`} className="sidebar-group-heading"><span>{section.title}</span></h2>
          <ul className="sidebar-menu-list sidebar-section-items">
            {section.items.map(item => item.group ? renderParent(item.group) : renderLink(item.link))}
          </ul>
        </section>)}
      </nav>
      <div className="sidebar-user-footer sidebar-account-footer">
        <div className="profile-section sidebar-account-profile">
          <Avatar name={user.name} src={user.photo_url} size={36} className="profile-avatar sidebar-account-avatar" />
          <div className="sidebar-account-label" aria-hidden={visualCollapsed ? "" : undefined}><strong>{user?.username || user?.name || "Guest"}</strong><span>{previewRoleLabel(role)}</span></div>
        </div>
      </div>
    </aside>
    {isCollapsed && flyout && popupGroup && typeof document !== "undefined" && createPortal(<div ref={flyoutRef} className="sidebar-nested-flyout" role="group" aria-label={popupGroup.title} style={{top: flyout.top, left: flyout.left, "--flyout-arrow-top": `${flyout.arrowTop}px`}}>
      <ul id={`sidebar-submenu-${popupGroup.key}`} className="sidebar-menu-list">{popupGroup.items.map(item => renderLink(item, popupGroup.title, true))}</ul>
    </div>, document.body)}
    {isCollapsed && !flyout && tooltip && typeof document !== "undefined" && createPortal(<div role="tooltip" className="sidebar-tooltip sidebar-grouped-tooltip" style={{top: tooltip.top, left: tooltip.left}}>{tooltip.text}</div>, document.body)}
  </>;
}
