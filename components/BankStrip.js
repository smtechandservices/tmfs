import FreeZoneMarquee, { BANKS } from './FreeZoneMarquee';

/** Bank logo band: under the home hero, and above the footer on every page. */
export default function BankStrip() {
  return (
    <section aria-label="Banks we work with" className="border-b border-rule bg-white pt-[36px] pb-[32px] max-md:pt-[28px] max-md:pb-[24px]">
      <div className="mx-auto max-w-[1320px] px-[24px]">
        <div className="mb-[18px] text-center text-[.85rem] font-bold uppercase tracking-[.14em] text-[#6b7280]">Banks we work with</div>
        <FreeZoneMarquee items={BANKS} />
      </div>
    </section>
  );
}
