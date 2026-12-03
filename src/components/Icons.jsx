/**
 * Icons.jsx — set de iconos SVG en línea (stroke = currentColor).
 * Sin librerías: cada icono mide 24px en su viewBox original y hereda el color.
 */

const PATHS = {
  table: (
    <>
      <path d="M4 9h16M12 9v11M7 20h10" />
      <path d="M6 9V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" />
    </>
  ),
  bag: (
    <>
      <path d="M5 8h14l-1.2 11a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  scooter: (
    <>
      <circle cx="6" cy="17" r="3" />
      <circle cx="18" cy="17" r="3" />
      <path d="M9 17h6M15 17l-3-9h3l2.5 5" />
      <path d="M9 8h4" />
    </>
  ),
  cash: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 9v.01M18 15v.01" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3 10h18M7 15h3" />
    </>
  ),
  transfer: (
    <>
      <rect x="6" y="3" width="12" height="18" rx="2.5" />
      <path d="M10 18h4M12 7v6M9.5 10.5 12 13l2.5-2.5" />
    </>
  ),
  coffee: (
    <>
      <path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
      <path d="M17 10h2a2 2 0 0 1 0 4h-2" />
      <path d="M8 3c-.8 1 .8 2 0 3M11.5 3c-.8 1 .8 2 0 3" />
    </>
  ),
  iced: (
    <>
      <path d="M6 8h12l-1.2 11a2 2 0 0 1-2 1.7H9.2a2 2 0 0 1-2-1.7z" />
      <path d="M14 2v6M6.5 11.5h11" />
      <path d="M9.5 14.5v3M13 14.5v3" />
    </>
  ),
  cake: (
    <>
      <path d="M4 20h16M4 20v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6" />
      <path d="M4 16c2 1.5 4 1.5 6 0s4-1.5 6 0 2 1.5 4 0" />
      <path d="M12 8V5M9 5.5c0-1 1.5-1.5 1.5-3M16 5.5c0-1-1.5-1.5-1.5-3" />
    </>
  ),
  waffle: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M8 6.5 17.5 16M11 5.5 18.5 13M5.5 10 14 18.5M6.5 7 17 17.5" />
    </>
  ),
  tea: (
    <>
      <path d="M5 8h11l-1 10a2 2 0 0 1-2 1.8H8a2 2 0 0 1-2-1.8z" />
      <path d="M16 9h2a2 2 0 0 1 0 4h-2.3" />
      <path d="M8.5 4.5c-.7 1 .7 1.6 0 2.6M12 4.5c-.7 1 .7 1.6 0 2.6" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="M4.5 12.5 9.5 17.5 19.5 6.8" />,
  trash: (
    <>
      <path d="M4 7h16M9.5 7V5h5v2M6.5 7l.8 12.2a2 2 0 0 0 2 1.8h5.4a2 2 0 0 0 2-1.8L17.5 7" />
      <path d="M10.5 11v6M13.5 11v6" />
    </>
  ),
  cart: (
    <>
      <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L20 8H6" />
      <circle cx="10" cy="20" r="1.3" />
      <circle cx="17" cy="20" r="1.3" />
    </>
  ),
  whatsapp: (
    <path
      d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.86.5 3.6 1.4 5.1L2 22l5.2-1.5a9.9 9.9 0 0 0 4.84 1.26h.01c5.43 0 9.83-4.4 9.83-9.84C21.88 6.4 17.47 2 12.04 2Zm5.77 14.05c-.24.68-1.4 1.3-1.94 1.35-.54.05-1.05.24-3.5-.87-2.96-1.34-4.8-4.44-4.95-4.64-.14-.2-1.17-1.57-1.17-3 0-1.42.75-2.12 1.02-2.4.26-.3.57-.36.77-.36.2 0 .4 0 .57.02.18 0 .43-.07.67.51.24.6.83 2.02.9 2.16.07.14.12.31.02.5-.1.2-.15.32-.3.5-.14.17-.3.38-.43.5-.14.15-.29.31-.12.6.17.28.75 1.24 1.62 2.01 1.11 1 2.05 1.3 2.34 1.45.29.15.46.13.63-.08.17-.2.72-.84.91-1.13.2-.29.39-.24.66-.14.27.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17 7v.01" />
    </>
  ),
  phone: (
    <path d="M5 4h3.2l1.6 4-2 1.6a12 12 0 0 0 6.6 6.6L16 14.2l4 1.6V19a2 2 0 0 1-2.2 2A16 16 0 0 1 4 7.2 2 2 0 0 1 5 4Z" />
  ),
  pin: (
    <>
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </>
  ),
  sparkle: (
    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />
  ),
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowUp: <path d="M12 19V5M6 11l6-6 6 6" />,
  chevronLeft: <path d="M15 5 8 12l7 7" />,
  leaf: (
    <>
      <path d="M20 4C11 4 4.5 8.5 4.5 15.5c0 2 .7 3.6 1.5 4.5C8 14 12 10.5 18 9.5c-4 2.5-7 6-8.5 10.5" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5M12 8v.01" />
    </>
  ),
  send: <path d="M4 12l16-8-6 16-2.6-6.4z" />,
  heart: (
    <path d="M12 20s-7-4.4-7-9.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7 3.1C19 15.6 12 20 12 20Z" />
  ),
  sliders: (
    <>
      <path d="M5 7h9M17 7h2M5 17h3M11 17h8" />
      <circle cx="15.5" cy="7" r="2" />
      <circle cx="9.5" cy="17" r="2" />
    </>
  ),
};

const FILLED = new Set(["whatsapp"]);

export function Icon({
  name,
  size = 20,
  className = "",
  strokeWidth = 1.8,
  label,
}) {
  const path = PATHS[name];
  if (!path) return null;

  return (
    <svg
      className={`icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={FILLED.has(name) ? "none" : "currentColor"}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={label ? undefined : "true"}
      role={label ? "img" : undefined}
      aria-label={label}
      focusable="false"
    >
      {path}
    </svg>
  );
}

export default Icon;
