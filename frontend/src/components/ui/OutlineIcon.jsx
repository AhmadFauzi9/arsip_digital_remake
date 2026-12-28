const paths = {
  "file-import": <><path d="M14 3H6v6m0 8v4h12V7l-4-4v5h4M2 13h10m-3-3 3 3-3 3" /></>,
  "floppy-disk": <><path d="M4 3h13l4 4v14H3V3h1Z" /><path d="M7 3v6h10V3M7 21v-8h10v8M14 5v2" /></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" /></>,
  "lock-open": <><rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0M12 14v3" /></>,
  print: <><path d="M7 8V3h10v5M7 17H4a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-3" /><path d="M7 14h10v7H7ZM17 11h1" /></>,
  gear: <><path d="m9.5 3-.7 2.1-2 .9-2.1-.4-2.5 4.2 1.4 1.7v2.4l-1.4 1.7 2.5 4.2 2.1-.4 2 .9.7 2.1h5l.7-2.1 2-.9 2.1.4 2.5-4.2-1.4-1.7v-2.4l1.4-1.7-2.5-4.2-2.1.4-2-.9-.7-2.1Z" /><circle cx="12" cy="12" r="3" /></>,
  school: <><path d="M4 10v11h16V10M2 10l10-7 10 7M9 21v-6h6v6M7 12h.01M17 12h.01" /><circle cx="12" cy="9" r="1.5" /></>,
  "calendar-days": <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4m8-4v4M3 11h18M7 15h2m6 0h2M7 18h2m6 0h2" /></>,
  "book-open": <path d="M12 6C9 4 5 3 2 4v16c3-1 7 0 10 2m0-16c3-2 7-3 10-2v16c-3-1-7 0-10 2V6Z" />,
  "user-plus": <><circle cx="8" cy="8" r="4" /><path d="M2 21v-2a6 6 0 0 1 12 0v2M19 8v6m-3-3h6" /></>,
  upload: <><path d="M12 15V3m-5 5 5-5 5 5M4 14v6a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-6" /></>,
  "file-excel": <><path d="M14 3H6v18h12V7Z" /><path d="M14 3v5h4m-9 4 6 6m0-6-6 6" /></>,
  "pen-to-square": <><path d="M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7" /><path d="m16 3 5 5-10 10-6 1 1-6Z" /></>,
  "trash-can": <><path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7" /></>,
  "address-card": <><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="8" cy="10" r="2" /><path d="M5 16a3 3 0 0 1 6 0M14 9h4M14 13h4M14 16h2" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21v-2a8 8 0 0 1 16 0v2Z" /></>,
  "clock-rotate-left": <><path d="M3 10a9 9 0 1 1 2 8M3 4v6h6" /><path d="M12 7v5l3 2" /></>,
  "shield-halved": <><path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
  "right-from-bracket": <><path d="M9 4H4v16h5M17 8l4 4-4 4M9 12h12" /></>,
};

// Ikon outline lokal bersama; tidak bergantung pada varian Solid/Regular font.
export default function OutlineIcon({ name, className = "", ...props }) {
  return <svg viewBox="0 0 24 24" width="1em" height="1em"
    fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" strokeLinejoin="round"
    className={`icon-mask outline-icon ${className}`} aria-hidden="true" {...props}>
    {paths[name]}
  </svg>;
}
