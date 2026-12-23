'use client';

import { useEffect, useRef } from 'react';

// Matches the `navd` breakpoint in globals.css.
const DESKTOP = '(min-width: 940px)';

/**
 * One footer link column. On desktop it is always open; on mobile it folds
 * into a tap-to-open row so the footer stays short. It renders open on the
 * server, so every link is in the HTML, and folds after mount on small
 * screens (the footer is below the fold, so nothing visibly jumps).
 */
export default function FooterGroup({ title, items, split = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const sync = () => {
      if (ref.current) ref.current.open = mq.matches;
    };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return (
    <details
      ref={ref}
      open
      className="group/fg border-b border-white/15 navd:border-0"
      onToggle={(e) => {
        // Desktop columns can't be folded.
        if (window.matchMedia(DESKTOP).matches && !e.currentTarget.open) e.currentTarget.open = true;
      }}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between py-[14px] text-[11px] font-semibold uppercase tracking-[.18em] text-white/60 navd:pointer-events-none navd:mb-[12px] navd:cursor-default navd:py-0 [&::-webkit-details-marker]:hidden">
        {title}
        <span aria-hidden="true" className="text-[16px] leading-none text-white/70 transition-transform duration-200 group-open/fg:rotate-45 navd:hidden">
          +
        </span>
      </summary>
      <ul className={`gap-x-[24px] pb-[16px] navd:pb-0 ${split ? 'columns-2' : 'max-navd:columns-2'}`}>
        {items.map((l) => (
          <li key={l.href} className="mb-[7px] break-inside-avoid leading-[1.35]">
            <a href={l.href} className="text-[13px] text-white/85 hover:text-white">
              {l.title}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
