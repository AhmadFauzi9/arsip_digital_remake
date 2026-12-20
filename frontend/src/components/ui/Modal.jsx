"use client";

import Icon from "@/components/ui/Icon";
// src/components/Modal.jsx

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import "@/styles/components/modal.css";
import "@/styles/components/modal-theme.css";

export default function Modal({
  isOpen,
  type = "info",
  title = "",
  message,
  onClose,
  onConfirm,
  confirmDisabled = false,
  children,
  maxWidth = "max-w-sm",
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!isOpen || !mounted) return null;

  const isLoading = type === "loading";
  const isConfirm = type === "confirm";
  const isCustom = Boolean(children) || type === "custom";

  return createPortal(
    <div className="app-modal-overlay fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#070b14]/60 backdrop-blur-md transition-opacity duration-300 animate-in fade-in"
        onClick={!isLoading ? onClose : undefined}
      />
      {isLoading ? (
        /* === UNIVERSAL MODERN LOADING MODAL === */
        <div role="dialog" aria-modal="true" aria-label={title || "Memproses"} className="app-modal-panel relative glass-card bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl rounded-3xl shadow-[0_24px_64px_rgba(0,0,0,0.25),0_0_30px_rgba(8,124,81,0.15)] border border-white/70 dark:border-brand-500/20 max-w-sm w-full p-7 text-center animate-in zoom-in-95 fade-in duration-200 z-10 flex flex-col items-center">
          {/* Modern Dual Interlocking Spinner Animation */}
          <div className="relative w-16 h-16 mx-auto mb-4 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-brand-500/20 blur-md animate-pulse" />
            <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-brand-600 border-r-brand-500 animate-spin" />
            <div className="w-10 h-10 rounded-full border-[3px] border-transparent border-b-brand-500 border-l-brand-400 animate-[spin_1.5s_linear_infinite_reverse]" />
            <div className="w-2.5 h-2.5 bg-gradient-to-tr from-brand-500 to-brand-400 rounded-full animate-ping opacity-80" />
          </div>

          {title && (
            <h3 className="text-base font-bold text-slate-800 dark:text-white mb-1.5 tracking-wide">
              {title}
            </h3>
          )}

          <div className="text-slate-600 dark:text-slate-200 text-sm font-medium leading-relaxed whitespace-pre-wrap tracking-wide">
            {message || "Sedang memproses..."}
          </div>
        </div>
      ) : isCustom ? (
        /* === CUSTOM CONTENT / FORM MODAL (DRY) BACKGROUND MODAL UPLOAD SATUAN/BATCH SKL === */
        <div
          className={`app-modal-panel app-modal-custom relative bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_24px_64px_rgba(0,0,0,0.25)] border border-white/60 max-w-lg w-full max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200 z-10`}
          onClick={(e) => e.stopPropagation()}
        >
          {title && (
            <div className="app-modal-heading bg-gradient-to-r from-[#073b32] to-brand-600 p-4 sm:p-5 text-white flex items-center justify-between">
              <h2 className="text-base sm:text-lg font-bold text-white tracking-wide">
                {title}
              </h2>
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="text-white/80 hover:text-white text-2xl leading-none cursor-pointer"
                  aria-label="Tutup"
                ><Icon name="xmark" /></button>
              )}
            </div>
          )}
          <>{children}</>
        </div>
      ) : (
        /* === STANDARD MODAL (SUCCESS / CONFIRM / ERROR / INFO) === */
        <div role={isConfirm || type === "error" ? "alertdialog" : "dialog"} aria-modal="true" aria-label={title || "Pemberitahuan"} className="app-modal-panel app-modal-notice relative glass-card bg-white/95 backdrop-blur-xl rounded-2xl shadow-[0_24px_64px_rgba(0,0,0,0.25)] border border-white/60 max-w-sm w-full p-6 text-center animate-in zoom-in-95 duration-200 z-10">
          {type === "success" && (
            <div className="app-modal-status-icon w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3.5 text-2xl font-bold shadow-inner"><Icon name="check" /></div>
          )}
          {isConfirm && (
            <div className="app-modal-status-icon w-14 h-14 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto mb-3.5 text-2xl font-bold shadow-inner"><Icon name="triangle-exclamation" /></div>
          )}
          {type === "error" && (
            <div className="app-modal-status-icon w-14 h-14 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto mb-3.5 text-2xl font-bold shadow-inner"><Icon name="xmark" /></div>
          )}
          {type === "info" && (
            <div className="app-modal-status-icon w-14 h-14 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center mx-auto mb-3.5 text-2xl font-bold shadow-inner"><Icon name="circle-info" /></div>
          )}

          {title && (
            <h3 className="text-lg font-bold text-[#073b32] mb-1">{title}</h3>
          )}

          <div className="app-modal-message text-slate-600 text-sm leading-relaxed mb-6 whitespace-pre-wrap">
            {message}
          </div>

          <footer className="app-modal-notice-footer">
          {isConfirm && (
            <div className="flex gap-2.5 justify-center">
              <button
                onClick={onConfirm}
                disabled={confirmDisabled}
                className="app-modal-confirm flex-1 bg-[#075443] text-white rounded-lg py-2.5 text-sm font-bold shadow hover:bg-brand-600 transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
              >
                OK
              </button>
              <button
                onClick={onClose}
                className="app-modal-cancel flex-1 bg-slate-100 text-slate-700 rounded-lg py-2.5 text-sm font-semibold hover:bg-slate-200 transition-all cursor-pointer"
              >
                Batal
              </button>
            </div>
          )}

          {!isConfirm && (
            <button
              onClick={onClose}
              className="app-modal-dismiss w-full bg-[#073b32] text-white rounded-full py-2.5 text-sm font-bold hover:bg-black transition-all shadow-md cursor-pointer"
            >
              Tutup
            </button>
          )}
          </footer>
        </div>
      )}
    </div>,
    document.body,
  );
}
