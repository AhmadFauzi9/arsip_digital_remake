"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import "@/styles/components/clearable-input.css";

const ClearableInput = forwardRef(function ClearableInput({ as = "input", value, defaultValue = "", onValueChange, clearLabel, clearOffset = 0, ...props }, forwardedRef) {
  const Element = as === "textarea" ? "textarea" : "input";
  const inputRef = useRef(null);
  const [localValue, setLocalValue] = useState(defaultValue);
  const currentValue = value === undefined ? localValue : value;
  const locked = Boolean(props.disabled || props.readOnly);
  const canClear = !props.disabled && !props.readOnly && String(currentValue ?? "").length > 0;
  useEffect(() => {
    if (value !== undefined) return;
    const form = inputRef.current?.form;
    const reset = event => queueMicrotask(() => {
      if (!event.defaultPrevented) setLocalValue(defaultValue);
    });
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, [value, defaultValue]);
  function update(next) {
    if (value === undefined) setLocalValue(next);
    onValueChange?.(next);
  }
  return <span className="ui-clearable" data-locked={locked || undefined} data-has-value={canClear || undefined} style={{ "--clear-end": `${clearOffset}px` }}>
    <Element {...props} disabled={locked} aria-label={props["aria-label"] || clearLabel} value={currentValue} onChange={event => update(event.target.value)} ref={node => {
      inputRef.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    }} />
    {canClear && <button type="button" className="ui-input-clear" aria-label={`Kosongkan ${clearLabel || props["aria-label"] || props.placeholder || props.name || "isian"}`} onClick={() => {
      update("");
      inputRef.current?.focus();
    }}><svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" /></svg></button>}
  </span>;
});

export default ClearableInput;
