import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (props: P): P => ({
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  ...props,
});

export const IconDome = (props: P) => (
  <svg viewBox="328 242 361 286" fill="currentColor" aria-hidden="true" {...props}>
    <use href="/cupula.svg#domo" />
  </svg>
);

export const IconCalendar = (props: P) => (
  <svg {...base(props)}>
    <rect x="3.5" y="5" width="17" height="16" rx="1.5" />
    <path d="M3.5 9.5h17M8 2.8V6m8-3.2V6" />
    <path d="M8 13.5h3m-3 3.5h5" />
  </svg>
);

export const IconClock = (props: P) => (
  <svg {...base(props)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7v5.2l3.4 2" />
  </svg>
);

export const IconPin = (props: P) => (
  <svg {...base(props)}>
    <path d="M12 21.5s-6.8-5.6-6.8-11A6.8 6.8 0 0 1 12 3.7a6.8 6.8 0 0 1 6.8 6.8c0 5.4-6.8 11-6.8 11Z" />
    <circle cx="12" cy="10.4" r="2.4" />
  </svg>
);

export const IconInstagram = (props: P) => (
  <svg {...base(props)}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const IconWhatsApp = (props: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.73-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
  </svg>
);

export const IconArrow = (props: P) => (
  <svg {...base({ strokeWidth: 2, ...props })}>
    <path d="M5 19 19 5M6 5h13v13" />
  </svg>
);

export const IconDown = (props: P) => (
  <svg {...base({ strokeWidth: 2, ...props })}>
    <path d="M12 3v18m-8-8 8 8 8-8" />
  </svg>
);

export const IconExpand = (props: P) => (
  <svg {...base(props)}>
    <path d="M4 9V4h5M20 15v5h-5M4 4l6 6m10 10-6-6" />
  </svg>
);

export const IconClose = (props: P) => (
  <svg {...base(props)}>
    <path d="M5.5 5.5l13 13m0-13-13 13" />
  </svg>
);

export const IconChevronLeft = (props: P) => (
  <svg {...base(props)}>
    <path d="M14.5 5.5L8 12l6.5 6.5" />
  </svg>
);

export const IconChevronRight = (props: P) => (
  <svg {...base(props)}>
    <path d="M9.5 5.5L16 12l-6.5 6.5" />
  </svg>
);
