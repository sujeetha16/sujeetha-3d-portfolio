/**
 * Minimal geometric line icons (stroke = currentColor) for a consistent
 * futuristic look. All are decorative unless labeled otherwise.
 */

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const Svg = ({ children, size = 24, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...base} {...rest}>
    {children}
  </svg>
)

/* ── About pillars ─────────────────────────────────────────────────────── */
export const IconData = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="2.4" />
    <circle cx="12" cy="12" r="5.4" opacity="0.55" />
    <circle cx="12" cy="12" r="8.6" opacity="0.3" />
    <path d="M12 3.4v2.4M12 18.2v2.4M3.4 12h2.4M18.2 12h2.4" />
  </Svg>
)

export const IconAI = (p) => (
  <Svg {...p}>
    <path d="M12 2.8l7.6 4.4v9.6L12 21.2l-7.6-4.4V7.2z" opacity="0.6" />
    <circle cx="12" cy="7.6" r="1.5" />
    <circle cx="8.2" cy="14.4" r="1.5" />
    <circle cx="15.8" cy="14.4" r="1.5" />
    <path d="M12 9.1v2.4m-2.6 1.6l-1-.6m5.2.6l1-.6" />
    <path d="M11 13h2" />
  </Svg>
)

export const IconEngineering = (p) => (
  <Svg {...p}>
    <rect x="4" y="4" width="16" height="16" rx="2.5" opacity="0.45" />
    <path d="M9 9h6M9 12h6M9 15h3.5" />
    <path d="M4 8.5H2.4M22 8.5h-1.6M4 15.5H2.4M22 15.5h-1.6" opacity="0.7" />
  </Svg>
)

export const IconCreativity = (p) => (
  <Svg {...p}>
    <path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z" />
    <path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" opacity="0.6" />
  </Svg>
)

/* ── Achievements ──────────────────────────────────────────────────────── */
export const IconInstitution = (p) => (
  <Svg {...p}>
    <path d="M3 9.5L12 4l9 5.5" />
    <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8" opacity="0.7" />
    <path d="M3 20h18" />
  </Svg>
)

export const IconGraduation = (p) => (
  <Svg {...p}>
    <path d="M2.5 9.5L12 5l9.5 4.5L12 14z" />
    <path d="M6.5 11.8V16c0 1.4 2.5 2.8 5.5 2.8s5.5-1.4 5.5-2.8v-4.2" />
    <path d="M21.5 9.5v5" />
  </Svg>
)

export const IconPodium = (p) => (
  <Svg {...p}>
    <path d="M12 3.5a2 2 0 100 4 2 2 0 000-4z" />
    <path d="M12 7.5v4M8 21v-6.5h8V21M4 21h16" opacity="0.75" />
    <path d="M12 11.5c-2.6 0-4.6 1.2-5.4 3M12 11.5c2.6 0 4.6 1.2 5.4 3" opacity="0.5" />
  </Svg>
)

export const IconLeaf = (p) => (
  <Svg {...p}>
    <path d="M5 19C5 10 10 5 20 4c0 10-5 15-13 15z" />
    <path d="M5 19c3-5 7-9 11-11" opacity="0.7" />
  </Svg>
)

export const IconFolder = (p) => (
  <Svg {...p}>
    <path d="M3 7.5A2.5 2.5 0 015.5 5h4l2 2.5h7A2.5 2.5 0 0121 10v7a2.5 2.5 0 01-2.5 2.5h-13A2.5 2.5 0 013 17z" />
    <path d="M3 10.5h18" opacity="0.6" />
  </Svg>
)

/* ── Beyond code ───────────────────────────────────────────────────────── */
export const IconBook = (p) => (
  <Svg {...p}>
    <path d="M12 6.5C10.5 5 8.4 4.5 4 4.5v14c4.4 0 6.5.5 8 2 1.5-1.5 3.6-2 8-2v-14c-4.4 0-6.5.5-8 2z" />
    <path d="M12 6.5v14" opacity="0.6" />
  </Svg>
)

export const IconMusic = (p) => (
  <Svg {...p}>
    <path d="M9 18.5V5.8l10-2v12.4" />
    <circle cx="6.8" cy="18.5" r="2.3" />
    <circle cx="16.8" cy="16.2" r="2.3" />
  </Svg>
)

export const IconWaveform = (p) => (
  <Svg {...p}>
    <path d="M3 12h2M7 8v8M11 4.5v15M15 7v10M19 10v4M21.5 12H23" transform="translate(-0.5 0)" />
  </Svg>
)

export const IconChess = (p) => (
  <Svg {...p}>
    <path d="M8 20h8M9 20v-2.2c0-1 .6-1.6 1.4-2.1-1.8-.9-3-2.6-3-4.7 0-2.9 2.1-5 4.6-5s4.6 2.1 4.6 5c0 2.1-1.2 3.8-3 4.7.8.5 1.4 1.1 1.4 2.1V20" />
    <path d="M10 8.5c.6-1 1.4-1.5 2-1.5" opacity="0.6" />
  </Svg>
)

export const IconBulb = (p) => (
  <Svg {...p}>
    <path d="M9 18h6M10 21h4" />
    <path d="M12 3a6 6 0 00-3.5 10.9c.8.6 1.2 1.3 1.3 2.1h4.4c.1-.8.5-1.5 1.3-2.1A6 6 0 0012 3z" />
  </Svg>
)

/* ── Misc UI ───────────────────────────────────────────────────────────── */
export const IconArrowRight = (p) => (
  <Svg {...p}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </Svg>
)

export const IconExternal = (p) => (
  <Svg {...p}>
    <path d="M14 4h6v6M20 4l-9 9" />
    <path d="M19 13.5V18a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2h4.5" />
  </Svg>
)

export const IconGitHub = ({ size = 20, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...rest}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.54-.02 2.79-.02 3.17 0 .31.21.68.8.56A10.52 10.52 0 0023.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
)

export const IconLinkedIn = ({ size = 20, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...rest}>
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0z" />
  </svg>
)

export const IconMail = (p) => (
  <Svg {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="2" />
    <path d="M3.5 7l8.5 6 8.5-6" />
  </Svg>
)

export const IconDownload = (p) => (
  <Svg {...p}>
    <path d="M12 4v11M7 10.5l5 5 5-5" />
    <path d="M4.5 19.5h15" />
  </Svg>
)

export const IconMenu = (p) => (
  <Svg {...p}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </Svg>
)

export const IconClose = (p) => (
  <Svg {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Svg>
)

/** Registry used by data-driven sections. */
export const ICONS = {
  data: IconData,
  ai: IconAI,
  engineering: IconEngineering,
  creativity: IconCreativity,
  institution: IconInstitution,
  graduation: IconGraduation,
  podium: IconPodium,
  leaf: IconLeaf,
  folder: IconFolder,
  book: IconBook,
  music: IconMusic,
  waveform: IconWaveform,
  chess: IconChess,
  bulb: IconBulb,
}