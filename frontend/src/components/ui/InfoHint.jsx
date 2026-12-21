"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "./Icon";
import "@/styles/components/info-hint.css";

export default function InfoHint({ label, title = "Informasi", children }) {
  const details = useRef(null), panel = useRef(null);
  const id = useId();
  const [open, setOpen] = useState(false), [position, setPosition] = useState(null);
  useLayoutEffect(() => {
    if (!open || !panel.current) return;
    const anchor = details.current.querySelector("summary").getBoundingClientRect();
    const box = panel.current.getBoundingClientRect();
    setPosition({
      left: Math.max(12, Math.min(anchor.left, window.innerWidth - box.width - 12)),
      top: Math.max(12, anchor.bottom + box.height + 8 > window.innerHeight ? anchor.top - box.height - 8 : anchor.bottom + 8),
    });
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const close = () => { if (details.current) details.current.open = false; };
    const contains = target => details.current?.contains(target) || panel.current?.contains(target);
    const outside = event => { if (!contains(event.target)) close(); };
    const keydown = event => {
      if (event.key === "Escape") { event.preventDefault(); event.stopPropagation(); close(); details.current?.querySelector("summary")?.focus(); }
    };
    const scroll = event => { if (!panel.current?.contains(event.target)) close(); };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", keydown);
    window.addEventListener("scroll", scroll, true);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", keydown);
      window.removeEventListener("scroll", scroll, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);
  return <>
    <details ref={details} className="ui-info-hint" onToggle={event => { setOpen(event.currentTarget.open); setPosition(null); }}>
      <summary role="button" aria-label={label} aria-controls={open ? id : undefined} aria-expanded={open} aria-describedby={open ? id : undefined}><Icon name="circle-info" /></summary>
    </details>
    {open && createPortal(<div ref={panel} id={id} className="ui-info-panel" role="note" aria-label={title} style={position || { visibility: "hidden", left: 12, top: 12 }}>
      <strong>{title}</strong><div>{children}</div>
    </div>, document.body)}
  </>;
}
