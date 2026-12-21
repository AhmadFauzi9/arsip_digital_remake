const paths = {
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
