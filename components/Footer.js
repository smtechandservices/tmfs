import Logo from './Logo';
import FooterGroup from './FooterGroup';
import { SITE, FOOTER_BLURB, DISCLAIMER } from '@/content/site';
import { FOOTER_COLUMNS, LEGAL_LINKS } from '@/content/nav';

const ICONS = {
  facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-[16px] w-[16px]">
      <path d="M22 12.06C22 6.48 17.52 2 11.94 2 6.36 2 1.88 6.48 1.88 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.42V9.85c0-2.39 1.42-3.71 3.6-3.71 1.04 0 2.14.19 2.14.19v2.36h-1.21c-1.19 0-1.56.74-1.56 1.5v1.8h2.66l-.43 2.91h-2.23V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-[16px] w-[16px]">
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3.25a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.45 20h-3.37v-5.9c0-1.41-.03-3.22-1.96-3.22-1.97 0-2.27 1.54-2.27 3.12V20H9.48V8.5h3.24v1.57h.05c.45-.86 1.56-1.77 3.21-1.77 3.44 0 4.47 2.26 4.47 5.2V20Z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[16px] w-[16px]">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
};

export default function Footer() {
  return (
    <footer className="bg-blue text-white">
      <div className="mx-auto max-w-[1320px] px-[20px] pt-[44px] pb-[28px] max-navd:pt-[32px]">
        {/* Brand row: logo, blurb, contact and socials side by side on desktop. */}
        <div className="grid items-start gap-[20px] border-b border-white/15 pb-[28px] navd:grid-cols-[auto_minmax(0,1.5fr)_minmax(0,1fr)_auto] navd:gap-[40px]">
          <a href="/" className="inline-block">
            <Logo className="block h-[64px] w-[64px]" />
          </a>
          <p className="max-w-[62ch] text-[13px] leading-[1.6] text-white/75 max-navp:hidden">{FOOTER_BLURB}</p>
          <ul className="flex flex-col gap-[4px] text-[13px] leading-[1.5]">
            <li className="text-white/75">
              {SITE.address}, {SITE.poBox}
            </li>
            <li className="flex flex-wrap gap-x-[16px]">
              <a href={`tel:${SITE.phone}`} className="font-semibold text-white hover:text-white/75">{SITE.phoneDisplay}</a>
              <a href={SITE.emailHref} className="text-white hover:text-white/75">{SITE.email}</a>
            </li>
          </ul>
          <div className="flex gap-[8px]">
            {SITE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener"
                aria-label={s.label}
                style={{ background: s.bg }}
                className="flex h-[34px] w-[34px] items-center justify-center rounded-[9px] text-white hover:text-white hover:opacity-90 hover:-translate-y-[2px]"
              >
                {ICONS[s.icon]}
              </a>
            ))}
          </div>
        </div>

        {/* Link columns; long lists run in two columns so none of them sets the height alone. */}
        <div className="grid pt-[8px] navd:grid-cols-[2fr_1.15fr_2fr_0.8fr] navd:gap-x-[32px] navd:pt-[28px]">
          {FOOTER_COLUMNS.map((col) => (
            <FooterGroup key={col.title} title={col.title} items={col.items} split={col.items.length > 11} />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1320px] border-t border-white/15 px-[20px] pt-[16px] pb-[20px]">
        <div className="mb-[8px] flex flex-wrap items-center justify-between gap-x-[14px] gap-y-[6px]">
          <span className="text-[12px] text-white/60">© {SITE.since}–{new Date().getFullYear()} Time Machine Group | All rights reserved</span>
          <ul className="flex gap-[18px]">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[12px] text-white/85 hover:text-white">{l.title}</a>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-[11px] leading-[1.5] text-white/55">{DISCLAIMER}</p>
      </div>
    </footer>
  );
}
