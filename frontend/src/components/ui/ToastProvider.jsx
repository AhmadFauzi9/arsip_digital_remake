"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import "@/styles/toast.css";

const ToastContext = createContext(null);
const EXIT_DURATION = 180;

function ToastItem({ toast, dismiss, remove }) {
  useEffect(() => {
    if (toast.closing) return;
    const timer = setTimeout(() => dismiss(toast.id), 4000);
    return () => clearTimeout(timer);
  }, [toast.id, toast.closing, dismiss]);
  useEffect(() => {
    if (!toast.closing) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => remove(toast.id), reduced ? 0 : EXIT_DURATION + 40);
    return () => window.clearTimeout(timer);
  }, [toast.id, toast.closing, remove]);
  return <div className={`app-toast app-toast-${toast.type}${toast.closing ? " is-leaving" : ""}`} aria-hidden={toast.closing || undefined}
    style={{ "--toast-exit-duration": `${EXIT_DURATION}ms` }} onAnimationEnd={event => {
      if (toast.closing && event.target === event.currentTarget && event.animationName === "app-toast-out") remove(toast.id);
    }}>
    <span className="app-toast-symbol" aria-hidden="true">{toast.type === "success" ? "✓" : "i"}</span>
    <p role={toast.closing ? undefined : "status"}>{toast.message}</p>
    <button type="button" disabled={toast.closing} onClick={() => dismiss(toast.id)} aria-label="Tutup notifikasi">×</button>
  </div>;
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const sequence = useRef(0);
  const remove = useCallback(id => setToasts(items => items.filter(item => item.id !== id)), []);
  const dismiss = useCallback(id => setToasts(items => items.map(item => item.id === id ? { ...item, closing: true } : item)), []);
  const notify = useCallback((message, type = "info", key) => {
    if (!message) return;
    const id = `toast-${++sequence.current}`;
    setToasts(items => {
      const next = items.map(item => key && item.key === key ? { ...item, closing: true } : item);
      const active = next.filter(item => !item.closing);
      const overflow = new Set(active.slice(0, Math.max(0, active.length - 2)).map(item => item.id));
      return [...next.map(item => overflow.has(item.id) ? { ...item, closing: true } : item), { id, key, message, type, closing: false }];
    });
  }, []);
  return <ToastContext.Provider value={notify}>
    {children}
    <section className="app-toast-stack" aria-label="Notifikasi">
      {toasts.map(toast => <ToastItem key={toast.id} toast={toast} dismiss={dismiss} remove={remove} />)}
    </section>
  </ToastContext.Provider>;
}

export function useToast() {
  const notify = useContext(ToastContext);
  if (!notify) throw new Error("useToast harus berada di dalam ToastProvider.");
  return notify;
}
