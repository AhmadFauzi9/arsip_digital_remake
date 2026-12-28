"use client";
import { Children, useEffect, useId, useRef, useState } from "react";
import ActionToolbar from "./ActionToolbar";
import Icon from "./Icon";

export default function DataToolbar({ label, children, search, actions = [] }) {
  const [open, setOpen] = useState(false), ref = useRef(null), toggleRef = useRef(null), id = useId();
  const [panel, setPanel] = useState({ side: "bottom", maxHeight: 360 });
  const [searchWrap, setSearchWrap] = useState(false);
  const filterCount = Children.toArray(children).filter(child => child?.type && child.type !== "button").reduce((count, child) => count + (child.type.filterControlCount || 1), 0);
  const compactPair = filterCount <= 2;
  useEffect(() => {
    const toolbar = ref.current, filters = toolbar.querySelector('.data-filters'), actions = toolbar.querySelector('.ui-action-toolbar');
    const measure = () => {
      if (getComputedStyle(filters).position === "absolute" || getComputedStyle(filters).display === "none") return;
      const filterGap = parseFloat(getComputedStyle(filters).columnGap) || 0;
      const controls = [...filters.children].filter(child => getComputedStyle(child).display !== "none");
      const filtersWidth = controls.reduce((sum, child) => sum + child.getBoundingClientRect().width, 0) + Math.max(0, controls.length - 1) * filterGap;
      const gap = parseFloat(getComputedStyle(toolbar).columnGap) || 0;
      setSearchWrap(filtersWidth + (actions?.getBoundingClientRect().width || 0) + (search ? 180 : 0) + gap * (actions ? 2 : 1) > toolbar.clientWidth);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(toolbar); observer.observe(filters); if (actions) observer.observe(actions);
    measure();
    return () => observer.disconnect();
  }, [children, search, actions.length]);
  useEffect(() => {
    if (!open) return;
    const outside = event => { if (!ref.current?.querySelector(".data-filters")?.contains(event.target) && !toggleRef.current?.contains(event.target)) setOpen(false); };
    const keydown = event => { if (event.key === "Escape" && !event.target.closest('.ui-filter-select-trigger[aria-expanded="true"]')) { event.preventDefault(); event.stopPropagation(); setOpen(false); toggleRef.current?.focus(); } };
    const close = () => setOpen(false);
    document.addEventListener("pointerdown", outside);
    ref.current?.addEventListener("keydown", keydown);
    const node = ref.current;
    window.addEventListener("resize", close);
    return () => { document.removeEventListener("pointerdown", outside); node?.removeEventListener("keydown", keydown); window.removeEventListener("resize", close); };
  }, [open]);
  function toggle() {
    const rect = toggleRef.current.getBoundingClientRect(), below = window.innerHeight - rect.bottom - 20, above = rect.top - 20;
    const top = below < 160 && above > below;
    setPanel({ side: top ? "top" : "bottom", maxHeight: Math.max(80, Math.min(360, top ? above : below)) });
    setOpen(value => !value);
  }
  return <div className="data-toolbar" ref={ref} data-search-wrap={searchWrap} data-has-search={Boolean(search)} data-has-actions={actions.length > 0}>
    <button ref={toggleRef} type="button" className="data-filter-toggle" aria-label="Tampilkan filter" data-ui-tooltip="Filter" aria-expanded={open} aria-controls={id} onClick={toggle}><Icon name="filter" source="fontawesome" /></button>
    <div id={id} className="data-filters" role="group" aria-label="Filter tabel" data-filter-odd={filterCount % 2 === 1} data-compact-pair={compactPair} data-open={open} data-side={panel.side} style={open ? { maxHeight: panel.maxHeight } : undefined}>
      <div className="data-filter-panel-heading"><strong>Filter</strong><button type="button" aria-label="Tutup filter" onClick={() => { setOpen(false); toggleRef.current?.focus(); }}><Icon name="xmark" /></button></div>
      {children}
    </div>
    {search}
    {actions.length > 0 && <ActionToolbar label={label} actions={actions} />}
  </div>;
}
