const paths = {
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
