"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "./Icon";
import "@/styles/components/row-action-menu.css";

export default function RowActionMenu({ label, items, triggerIcon = "ellipsis-vertical", disabled = false, menuWidth = 144, iconSource }) {
  const [position, setPosition] = useState(null);
  const trigger = useRef(null), panel = useRef(null);
  const menuId = useId();
  useEffect(() => {
    if (!position) return;
    panel.current?.querySelector("button:not(:disabled)")?.focus({ preventScroll: true });
    const outside = event => { if (!trigger.current?.contains(event.target) && !panel.current?.contains(event.target)) setPosition(null); };
    const dismiss = () => setPosition(null);
    const scroll = event => { if (!panel.current?.contains(event.target)) dismiss(); };
    document.addEventListener("pointerdown", outside);
    // Let the browser finish scrolling a table trigger into view before
    // listening for later scrolls that should dismiss the menu.
    const frame = requestAnimationFrame(() => window.addEventListener("scroll", scroll, true));
    window.addEventListener("resize", dismiss);
    return () => { cancelAnimationFrame(frame); document.removeEventListener("pointerdown", outside); window.removeEventListener("scroll", scroll, true); window.removeEventListener("resize", dismiss); };
  }, [position]);

  function toggle() {
    if (position) { setPosition(null); return; }
    const rect = trigger.current.getBoundingClientRect();
    const width = Math.min(menuWidth, window.innerWidth - 24);
    const height = Math.min(items.length * 34 + 12, window.innerHeight - 24);
    const overlay = trigger.current.closest(".ui-form-dialog-overlay");
    const zIndex = overlay ? Math.max(9000, (parseInt(getComputedStyle(overlay).zIndex, 10) || 10000) + 1) : 9000;
    setPosition({ width, zIndex, left: Math.max(12, Math.min(rect.right - width, window.innerWidth - width - 12)), top: Math.max(12, rect.bottom + height + 8 > window.innerHeight ? rect.top - height - 6 : rect.bottom + 6) });
  }

  return <>
    <button ref={trigger} type="button" disabled={disabled} className="ui-row-menu-trigger" aria-label={label} aria-haspopup="menu" aria-expanded={Boolean(position)} aria-controls={position ? menuId : undefined} onClick={toggle}><Icon name={triggerIcon} /></button>
    {position && createPortal(<div id={menuId} ref={panel} role="menu" aria-label={label} className="ui-row-action-menu" style={position} onKeyDown={event => {
      const buttons = [...panel.current.querySelectorAll("button:not(:disabled)")];
      const index = buttons.indexOf(document.activeElement);
      if (event.key === "Escape" || event.key === "Tab") { setPosition(null); trigger.current?.focus(); if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); } }
      if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
        event.preventDefault();
        buttons[event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1 : (index + (event.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length]?.focus();
      }
    }}>
      {items.map(item => <button key={item.label} role="menuitem" type="button" className={item.danger ? "is-danger" : ""} disabled={item.disabled} onClick={() => { setPosition(null); trigger.current?.focus(); item.onSelect(); }}><Icon name={item.icon} source={item.iconSource || iconSource} /><span>{item.label}</span></button>)}
    </div>, document.body)}
  </>;
}
