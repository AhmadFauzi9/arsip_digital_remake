"use client";

import { createContext, useCallback, useContext, useEffect, useId, useRef, useState } from "react";
import { useToast } from "./ToastProvider";
import FormDialog from "./FormDialog";
import Icon from "./Icon";
import { nativeValidationMessage } from "@/utils/validationMessage";
import "@/styles/components/feedback.css";

const FeedbackContext = createContext(null);

function FeedbackNotice({ notice, onClose }) {
  const messageId = useId();
  const validation = notice.type === "validation";
  return <FormDialog role="alertdialog" title={validation ? "Periksa data" : "Terjadi kesalahan"}
    className="ui-feedback-dialog" overlayClassName="ui-feedback-overlay" describedBy={messageId} returnFocus={notice.focusTarget}
    onClose={onClose} footer={<button type="button" className="data-primary" data-dialog-initial-focus onClick={onClose}>Tutup</button>}>
    <div className={`ui-feedback-message ${validation ? "is-validation" : "is-error"}`}>
      <span className="ui-feedback-symbol" aria-hidden="true"><Icon name={validation ? "triangle-exclamation" : "circle-xmark"} source="fontawesome" /></span>
      <p id={messageId}>{notice.message}</p>
    </div>
  </FormDialog>;
}

export function FeedbackProvider({ children }) {
  const toast = useToast();
  const [notices, setNotices] = useState([]);
  const sequence = useRef(0);
  const notify = useCallback((message, type = "info", key, options = {}) => {
    if (!message) return;
    if (type === "success" || type === "info") { toast(message, type, key); return; }
    const notice = { id: ++sequence.current, message, type: type === "validation" ? "validation" : "error", key, focusTarget: options.focusTarget };
    setNotices(items => items.some(item => key ? item.key === key : item.message === message && item.type === notice.type) ? items : [...items, notice]);
  }, [toast]);

  useEffect(() => {
    const handledForms = new WeakSet();
    const timers = new Set();
    const invalid = event => {
      event.preventDefault();
      const control = event.target;
      const form = control.form || control;
      if (handledForms.has(form)) return;
      handledForms.add(form);
      const timer = window.setTimeout(() => { handledForms.delete(form); timers.delete(timer); }, 0);
      timers.add(timer);
      notify(nativeValidationMessage(control), "validation", undefined, { focusTarget: control });
    };
    document.addEventListener("invalid", invalid, true);
    return () => { document.removeEventListener("invalid", invalid, true); timers.forEach(timer => window.clearTimeout(timer)); };
  }, [notify]);

  return <FeedbackContext.Provider value={notify}>
    {children}
    {notices[0] && <FeedbackNotice key={notices[0].id} notice={notices[0]} onClose={() => setNotices(items => items.slice(1))} />}
  </FeedbackContext.Provider>;
}

export function useFeedback() {
  const value = useContext(FeedbackContext);
  if (!value) throw new Error("useFeedback harus berada di dalam FeedbackProvider.");
  return value;
}
