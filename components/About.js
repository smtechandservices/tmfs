import Reveal from './Reveal';
import AboutTrustStats from './AboutTrustStats';


const VALUES = [
  { title: 'Precision', desc: 'Every element of our work is deliberate. Nothing is accidental, precision in approach signals precision in advice.' },
  { title: 'Momentum', desc: 'Wealth compounds, time moves. We build forward motion into every engagement, from first call to renewal.' },
  { title: 'Authority', desc: 'Structured process and plain answers build trust, positioning TMFS as a dependable advisory partner.' },
  { title: 'Clarity', desc: 'Complex financial and regulatory landscapes demand clear communication, not noise or clutter.' },
  { title: 'Boldness', desc: 'We take positions, make calls, and back them up with the documentation to support them.' },
  { title: 'Longevity', desc: 'Built for clients who plan to stay for years, not for a single filing cycle.' },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-[1320px] px-[20px] py-12">
      <Reveal className="mb-[48px]">
        <div className="mb-[14px] font-mono text-[11px] uppercase tracking-[.2em] text-black">About us</div>
        <h2 className="font-corporate max-w-[20ch] text-pretty text-[clamp(28px,3vw,40px)] font-semibold leading-[1.2] tracking-[-.01em]">Time Machine Financial Services</h2>
      </Reveal>

      <div className="mb-[56px] grid grid-cols-1 gap-[24px] navp:grid-cols-2">
        <Reveal className="rounded-[20px] border border-line bg-white p-[28px]">
          <span className="mb-[14px] inline-block rounded-full bg-brand-tint px-[13px] py-[5px] font-mono text-[10px] font-bold uppercase tracking-[.1em] text-black">
            Company vision
          </span>
          <p className="text-[14.5px] leading-[1.65] text-muted">
            Time Machine Financial Services (TMFS) prime focus is to make it the preferred, leading, and easily approachable for all clients to avail of our personalized financial broker services. We strive to develop a strong collaboration with our partners to increase credibility and trust. Moreover, our high vision is to make TMFS a shining star and a perfect model for other regional financial solution companies.
          </p>
        </Reveal>
        <Reveal delay={100} className="rounded-[20px] border border-line bg-white p-[28px]">
          <span className="mb-[14px] inline-block rounded-full bg-brand-tint px-[13px] py-[5px] font-mono text-[10px] font-bold uppercase tracking-[.1em] text-black">
            Company mission
          </span>
          <p className="text-[14.5px] leading-[1.65] text-muted">
            We are determined and dedicated to delivering 5-star customer-oriented services that responsibly qualify all your financial needs and problems. We offer you result-driven, superior customer services based on ethics, loyalty, and commitment. To make your business fast-growing, TMFS is the first choice that promises you quality, satisfying, and one-stop financial solutions.
          </p>
        </Reveal>
      </div>

      <Reveal className="mb-[56px] rounded-[20px] border border-blue bg-blue px-[28px] py-[clamp(36px,6vw,56px)] text-center">
        <p className="text-pretty font-display text-[clamp(22px,3.6vw,34px)] font-light leading-[1.15] tracking-[-.02em] text-white">
          Your vision, <span className="text-black">our</span> expertise.
        </p>
      </Reveal>

      <div className="mb-[56px]">
        <Reveal className="mb-[20px]">
          <div className="mb-[10px] font-mono text-[11px] uppercase tracking-[.2em] text-black">What we stand for</div>
          <h3 className="font-corporate text-[22px] font-semibold tracking-[-.01em] text-black">Brand values</h3>
        </Reveal>
        <div className="grid grid-cols-1 gap-[16px] navp:grid-cols-2 navd:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 60} className="rounded-[18px] border border-line bg-white p-[22px]">
              <h4 className="font-corporate mb-[7px] text-[17px] font-semibold tracking-[-.01em] text-black">{v.title}</h4>
              <p className="text-[13.5px] leading-[1.6] text-muted">{v.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <AboutTrustStats />
    </section>
  );
}
