"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import "@/styles/toast.css";

const ToastContext = createContext(null);

function ToastItem({ toast, dismiss }) {
  useEffect(() => {
    const timer = setTimeout(() => dismiss(toast.id), 4000);
    return () => clearTimeout(timer);
  }, [toast.id, toast.createdAt, dismiss]);
  return <div className={`app-toast app-toast-${toast.type}`}>
    <span className="app-toast-symbol" aria-hidden="true">{toast.type === "error" ? "!" : "i"}</span>
    <p role={toast.type === "error" ? "alert" : "status"}>{toast.message}</p>
    <button type="button" onClick={() => dismiss(toast.id)} aria-label="Tutup notifikasi">×</button>
  </div>;
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const sequence = useRef(0);
  const dismiss = useCallback(id => setToasts(items => items.filter(item => item.id !== id)), []);
  const notify = useCallback((message, type = "info", key) => {
    if (!message) return;
    const id = key || `toast-${++sequence.current}`;
    setToasts(items => [...items.filter(item => item.id !== id), { id, message, type, createdAt: ++sequence.current }].slice(-3));
  }, []);
  return <ToastContext.Provider value={notify}>
    {children}
    <section className="app-toast-stack" aria-label="Notifikasi">
      {toasts.map(toast => <ToastItem key={toast.id} toast={toast} dismiss={dismiss} />)}
    </section>
  </ToastContext.Provider>;
}

export function useToast() {
  const notify = useContext(ToastContext);
  if (!notify) throw new Error("useToast harus berada di dalam ToastProvider.");
  return notify;
}
