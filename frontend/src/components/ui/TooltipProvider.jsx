"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "@/styles/components/tooltip.css";

export function TooltipProvider({ children }) {
  const [tooltip, setTooltip] = useState(null), [position, setPosition] = useState(null);
  const panel = useRef(null);
  const tooltipId = useId();

  useEffect(() => {
    let timer, anchor, suppressFocus = false;
    const hide = () => { clearTimeout(timer); anchor = null; setTooltip(null); setPosition(null); };
    const dismiss = () => { suppressFocus = true; hide(); };
    const show = (target, immediate = false) => {
      if (!(target instanceof Element)) return;
      const element = target.closest("[data-ui-tooltip],button[aria-label],a[aria-label]") || target.closest("img[alt]");
      // Sidebar sudah memiliki tooltip posisi samping untuk mode mengecil.
      const modals = document.querySelectorAll('[aria-modal="true"]');
      const modal = modals[modals.length - 1];
      if (!element || element.closest(".sidebar-grouped,.sidebar-nested-flyout") || (modal && !modal.contains(element))) return;
      const text = (element.getAttribute("data-ui-tooltip") || element.getAttribute("aria-label") || element.getAttribute("alt") || "").trim();
      if (!text || element === anchor) return;
      hide(); anchor = element;
      timer = window.setTimeout(() => { if (anchor === element && element.isConnected) setTooltip({ element, text }); }, immediate ? 0 : 350);
    };
    const pointerOver = event => { if (event.pointerType !== "touch") show(event.target); };
    const pointerOut = event => { if (anchor && !anchor.contains(event.relatedTarget)) hide(); };
    const focusIn = event => { if (!suppressFocus && event.target.matches?.(":focus-visible")) show(event.target, true); };
    const focusOut = event => { if (anchor?.contains(event.target)) hide(); };
    const keyDown = event => { if (event.key === "Escape") dismiss(); else suppressFocus = false; };
    document.addEventListener("pointerover", pointerOver);
    document.addEventListener("pointerout", pointerOut);
    document.addEventListener("focusin", focusIn);
    document.addEventListener("focusout", focusOut);
    document.addEventListener("pointerdown", dismiss, true);
    document.addEventListener("click", dismiss, true);
    document.addEventListener("keydown", keyDown, true);
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("scroll", hide, true);
    window.addEventListener("resize", hide);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("pointerover", pointerOver);
      document.removeEventListener("pointerout", pointerOut);
      document.removeEventListener("focusin", focusIn);
      document.removeEventListener("focusout", focusOut);
      document.removeEventListener("pointerdown", dismiss, true);
      document.removeEventListener("click", dismiss, true);
      document.removeEventListener("keydown", keyDown, true);
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
    };
  }, []);

  useLayoutEffect(() => {
    if (!tooltip || !panel.current) return;
    const trigger = tooltip.element.getBoundingClientRect(), box = panel.current.getBoundingClientRect();
    const below = trigger.bottom + 8;
    setPosition({
      left: Math.max(12, Math.min(trigger.left + trigger.width / 2 - box.width / 2, window.innerWidth - box.width - 12)),
      top: below + box.height <= window.innerHeight - 12 ? below : Math.max(12, trigger.top - box.height - 8),
    });
    const previous = tooltip.element.getAttribute("aria-describedby") || "";
    tooltip.element.setAttribute("aria-describedby", `${previous} ${tooltipId}`.trim());
    return () => {
      const remaining = (tooltip.element.getAttribute("aria-describedby") || "").split(/\s+/).filter(value => value && value !== tooltipId).join(" ");
      if (remaining) tooltip.element.setAttribute("aria-describedby", remaining);
      else tooltip.element.removeAttribute("aria-describedby");
    };
  }, [tooltip, tooltipId]);

  return <>{children}{tooltip && createPortal(<div ref={panel} id={tooltipId} role="tooltip" className="ui-tooltip" style={position || { left: 0, top: 0, visibility: "hidden" }}>{tooltip.text}</div>, document.body)}</>;
}
