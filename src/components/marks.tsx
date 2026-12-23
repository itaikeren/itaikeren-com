/**
 * Project marks, inlined from each project's own favicon.svg so they stay
 * crisp and theme-aware. Kept faithful to the source art:
 *  - mdv: the lowercase pixel "m" (Pixelify Sans glyph), in terminal green.
 *  - locutory: the near-black tile with a single light slot — the one room
 *    where the monks could speak.
 *  - fac: the prompt chevron "›" from its logo (JetBrains Mono SemiBold), in teal.
 *  - cork: the light "C" on its near-black tile, filling the frame like locutory.
 */

export function MdvMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden>
      <path d="M3.0 25.3 L3.0 6.7 L14.39 6.7 L14.39 10.37 L17.61 10.37 L17.61 6.7 L25.38 6.7 L25.38 10.37 L29.0 10.37 L29.0 25.3 L24.98 25.3 L24.98 10.73 L18.01 10.73 L18.01 25.3 L13.99 25.3 L13.99 10.73 L7.07 10.73 L7.07 25.3 Z" />
    </svg>
  );
}

export function FacMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="currentColor" aria-hidden>
      <path d="M10.26 25 17.54 16.08 10.11 7H14.61L21.89 16L14.61 25Z" />
    </svg>
  );
}

export function LocutoryMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" fill="#0e0e0e" />
      <rect x="12" y="9" width="8" height="14" fill="#e2e2e2" />
    </svg>
  );
}

export function CorkMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" fill="#151515" />
      <path
        fill="#f4f4f4"
        d="M22.9 11.1C21.3 9.4 19.2 8.5 16.7 8.5c-4.7 0-8.2 3.4-8.2 7.8 0 4.5 3.4 7.7 8 7.7 2.7 0 4.9-1 6.5-3l-1.5-1.2c-1.2 1.4-2.8 2.1-4.7 2.1-3.3 0-5.5-2.2-5.5-5.6s2.2-5.7 5.5-5.7c1.7 0 3.1.6 4.2 1.7V14h1.8z"
      />
    </svg>
  );
}
