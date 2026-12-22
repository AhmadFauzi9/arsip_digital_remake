"use client";
import { Children, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "@/styles/components/filter-select.css";

// Controlled table filter; desktop retains the native select.
export default function FilterSelect({ children, value, onChange, className = "", disabled, ...props }) {
  const [compact, setCompact] = useState(false), [position, setPosition] = useState(null), [active, setActive] = useState(0);
  const trigger = useRef(null), panel = useRef(null), typeahead = useRef({ text: "", time: 0 }), id = useId();
  const options = Children.toArray(children).filter(child => child?.type === "option").map(child => ({ value: String(child.props.value ?? child.props.children), label: child.props.children, disabled: child.props.disabled }));
  const selected = options.findIndex(option => option.value === String(value));
  useEffect(() => {
    const media = window.matchMedia("(max-width:1024px)");
    const sync = () => { setCompact(media.matches); setPosition(null); };
    sync(); media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (!position) return;
    const outside = event => { if (!trigger.current?.contains(event.target) && !panel.current?.contains(event.target)) setPosition(null); };
    const dismiss = event => { if (!panel.current?.contains(event.target)) setPosition(null); };
    document.addEventListener("pointerdown", outside);
    window.addEventListener("resize", dismiss);
    const frame = requestAnimationFrame(() => window.addEventListener("scroll", dismiss, true));
    return () => { cancelAnimationFrame(frame); document.removeEventListener("pointerdown", outside); window.removeEventListener("resize", dismiss); window.removeEventListener("scroll", dismiss, true); };
  }, [position]);
  useEffect(() => {
    const list = panel.current, option = list?.querySelector(`[data-index="${active}"]`);
    if (!option) return;
    if (option.offsetTop < list.scrollTop) list.scrollTop = option.offsetTop;
    else if (option.offsetTop + option.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = option.offsetTop + option.offsetHeight - list.clientHeight;
  }, [active, position]);
  function open(index = selected < 0 ? 0 : selected) {
    const rect = trigger.current.getBoundingClientRect(), below = window.innerHeight - rect.bottom - 12, above = rect.top - 12;
    const up = below < 160 && above > below, maxHeight = Math.max(40, Math.min(260, up ? above : below));
    const height = Math.min(options.length * 35 + 10, maxHeight), width = Math.min(Math.max(rect.width, 210), window.innerWidth - 24);
    setActive(index); setPosition({ width, maxHeight, left: Math.max(12, Math.min(rect.left, window.innerWidth - width - 12)), top: up ? rect.top - height - 5 : rect.bottom + 5 });
  }
  function choose(index) {
    const option = options[index];
    if (!option || option.disabled) return;
    onChange?.({ target: { value: option.value } }); setPosition(null); trigger.current?.focus();
  }
  function keyboard(event) {
    const enabled = options.map((option, index) => !option.disabled ? index : -1).filter(index => index >= 0);
    if (!enabled.length) return;
    if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      const current = enabled.indexOf(position ? active : selected);
      const index = event.key === "Home" ? enabled[0] : event.key === "End" ? enabled[enabled.length - 1] : enabled[(current + (event.key === "ArrowDown" ? 1 : -1) + enabled.length) % enabled.length];
      if (position) setActive(index); else open(index);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault(); if (position) choose(active); else open();
    } else if (event.key === "Escape" && position) {
      event.preventDefault(); event.stopPropagation(); setPosition(null);
    } else if (event.key === "Tab") setPosition(null);
    else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const now = Date.now(), text = (now - typeahead.current.time < 600 ? typeahead.current.text : "") + event.key.toLocaleLowerCase("id-ID");
      typeahead.current = { text, time: now };
      const index = options.findIndex(option => !option.disabled && String(option.label).toLocaleLowerCase("id-ID").startsWith(text));
      if (index >= 0) { event.preventDefault(); if (position) setActive(index); else open(index); }
    }
  }
  if (!compact) return <select {...props} className={className} value={value} disabled={disabled} onChange={onChange}>{children}</select>;
  return <>
    <button {...props} ref={trigger} type="button" role="combobox" className={`ui-filter-select-trigger ${className}`} disabled={disabled} aria-expanded={Boolean(position)} aria-haspopup="listbox" aria-controls={position ? id : undefined} aria-activedescendant={position ? `${id}-${active}` : undefined} onKeyDown={keyboard} onClick={() => position ? setPosition(null) : open()}><span>{options[selected]?.label || "Pilih"}</span></button>
    {position && createPortal(<div ref={panel} id={id} role="listbox" aria-label={props["aria-label"]} className="ui-filter-listbox" style={position} onPointerDown={event => event.stopPropagation()}>
      {options.map((option, index) => <div key={option.value} id={`${id}-${index}`} role="option" aria-selected={index === selected} aria-disabled={Boolean(option.disabled)} data-index={index} data-active={index === active} onMouseMove={() => { if (!option.disabled) setActive(index); }} onClick={() => choose(index)}><span>{option.label}</span>{index === selected && <span aria-hidden="true">✓</span>}</div>)}
    </div>, document.body)}
  </>;
}
