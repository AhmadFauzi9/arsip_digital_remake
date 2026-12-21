"use client";

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import Icon from "./Icon";
import { lockBodyScroll } from "@/utils/scrollLock";
import "@/styles/components/form-dialog.css";

export default function FormDialog({ title, subtitle, onClose, children, footer, closeDisabled = false, role = "dialog", className = "", overlayClassName = "", describedBy, returnFocus }) {
  const panelRef = useRef(null);
  const titleId = useId();
  const subtitleId = useId();
  const closeRef = useRef(onClose);
  const returnFocusRef = useRef(returnFocus);
  returnFocusRef.current = returnFocus;
  closeRef.current = closeDisabled ? () => {} : onClose;

  useEffect(() => {
    const previous = document.activeElement;
    const unlockScroll = lockBodyScroll();
    const panel = panelRef.current;
    const focusable = () => [...panel.querySelectorAll('button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex="0"]')].filter(el => el.getClientRects().length);
    (panel.querySelector("[data-dialog-initial-focus]:not(:disabled)") || panel.querySelector("input:not(:disabled):not([readonly])") || focusable()[0] || panel).focus();
    const keydown = event => {
      const modals = document.querySelectorAll('[aria-modal="true"]');
      if (modals[modals.length - 1] !== panel) return;
      if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); closeRef.current(); }
      if (event.key !== "Tab") return;
      const items = focusable(), first = items[0], last = items[items.length - 1];
      if (!first) { event.preventDefault(); panel.focus(); return; }
      if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", keydown, true);
    return () => {
      document.removeEventListener("keydown", keydown, true);
      unlockScroll();
      const target = returnFocusRef.current || previous;
      if (target?.isConnected) target.focus();
    };
  }, []);

  if (typeof document === "undefined") return null;
  return createPortal(<div className={`ui-form-dialog-overlay ${overlayClassName}`} onClick={event => { if (event.target === event.currentTarget) closeRef.current(); }}>
    <section ref={panelRef} className={`ui-form-dialog ${className}`} role={role} aria-modal="true" aria-labelledby={titleId} aria-describedby={[describedBy, subtitle ? subtitleId : null].filter(Boolean).join(" ") || undefined} tabIndex={-1}>
      <header>{subtitle ? <div className="ui-form-dialog-heading"><h2 id={titleId}>{title}</h2><p id={subtitleId} className="ui-form-dialog-subtitle">{subtitle}</p></div> : <h2 id={titleId}>{title}</h2>}<button type="button" aria-label="Tutup dialog" onClick={onClose} disabled={closeDisabled}><Icon name="xmark" /></button></header>
      <div className="ui-form-dialog-body">{children}</div>
      {footer && <footer className="ui-form-dialog-footer">{footer}</footer>}
    </section>
  </div>, document.body);
}
