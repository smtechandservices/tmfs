import Reveal from './Reveal';
import ConsultationForm from './sections/ConsultationForm';
import { SITE } from '@/content/site';
import { CONSULTATION } from '@/content/home';

export default function Contact({ content = CONSULTATION, defaultService }) {
  return (
    <section id="contact" className="scroll-mt-[108px] mx-auto max-w-[1320px] px-[20px] py-[clamp(64px,9vw,116px)]">
      {/* Mobile: heading, form, then contact details. Desktop: heading and details on the left, form on the right. */}
      <div className="grid gap-[clamp(28px,4vw,56px)] md:grid-cols-2 md:grid-rows-[auto_1fr] md:gap-y-0">
        <Reveal className="max-md:order-1 md:col-start-1 md:row-start-1">
          <div className="mb-[14px] font-mono text-[13px] uppercase tracking-[.2em] text-black">{content.eyebrow}</div>
          <h2 className="font-corporate mb-[18px] max-w-[20ch] text-pretty text-[clamp(28px,3vw,40px)] font-semibold leading-[1.2] tracking-[-.01em]">{content.title}</h2>
          <p className="max-w-[44ch] text-[16px] leading-[1.65] text-muted md:mb-[32px]">{content.intro}</p>
        </Reveal>

        <Reveal className="max-md:order-3 md:col-start-1 md:row-start-2">
          <ul className="flex flex-col gap-[20px]">
            <li>
              <div className="mb-[6px] font-mono text-[12px] uppercase tracking-[.16em] text-muted-2">Office</div>
              <div className="text-[15.5px] font-medium leading-[1.55] text-ink">
                {SITE.address}
                <br />
                {SITE.poBox}
              </div>
            </li>
            <li>
              <div className="mb-[6px] font-mono text-[12px] uppercase tracking-[.16em] text-muted-2">Phone &amp; WhatsApp</div>
              <a href={`tel:${SITE.phone}`} className="text-[19px] font-bold text-ink hover:text-black">{SITE.phoneDisplay}</a>
            </li>
            <li>
              <div className="mb-[6px] font-mono text-[12px] uppercase tracking-[.16em] text-muted-2">Email</div>
              <a href={SITE.emailHref} className="text-[16px] font-semibold text-ink hover:text-black">{SITE.email}</a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={140} className="max-md:order-2 rounded-[22px] border border-line bg-white p-[clamp(24px,3.4vw,38px)] shadow-[0_18px_44px_rgba(20,18,26,.06)] md:col-start-2 md:row-span-2 md:row-start-1 md:self-start">
          <ConsultationForm defaultService={defaultService} />
        </Reveal>
      </div>
    </section>
  );
}
