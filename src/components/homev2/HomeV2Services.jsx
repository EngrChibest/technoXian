import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICE_PILLARS } from '../../data/homeV2Data';

export default function HomeV2Services() {
  return (
    <section id="services" className="w-full bg-[#053327] text-white py-20 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/15">
          <div className="max-w-[740px]">
            <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-[#F5B731] mb-3">
              What We Do
            </p>
            <h2 className="text-[32px] sm:text-[42px] font-extrabold text-white leading-[1.1]">
              Five Core Programmes Driving Technology Education Across Nigeria
            </h2>
          </div>
          <p className="text-[15.5px] text-white/75 max-w-[440px] leading-relaxed">
            Every programme is backed by globally benchmarked curricula, vetted instructors,
            Abira Automation hardware, and our unified Student &amp; Staff Learning Portal.
          </p>
        </div>

        {/* Stacked Numbered Split Rows (01 - 05) */}
        <div className="divide-y divide-white/15">
          {SERVICE_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="py-10 lg:py-12 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            >
              {/* Zone 1: Numeral + Title */}
              <div className="lg:col-span-3 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-[38px] sm:text-[46px] font-extrabold text-[#F5B731] leading-none tracking-[-0.03em]">
                    {pillar.number}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-wide text-emerald-200">
                    {pillar.badge}
                  </span>
                </div>
                <h3 className="text-[24px] sm:text-[26px] font-extrabold text-white leading-tight">
                  {pillar.title}
                </h3>
              </div>

              {/* Zone 2: Summary + 2x2 Capability Grid + CTAs */}
              <div className="lg:col-span-5 space-y-5">
                <p className="text-[15px] text-white/80 leading-[1.7]">{pillar.summary}</p>

                <ul className="grid sm:grid-cols-2 gap-x-5 gap-y-2.5 pt-2 border-t border-white/10 list-none">
                  {pillar.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2 text-[13.5px] text-white/90 font-medium"
                    >
                      <CheckCircle2 size={15} className="text-[#34D399] shrink-0 mt-1" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    to={pillar.to}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#F5B731] text-[#042F24] font-extrabold text-[13.5px] transition-colors"
                  >
                    <span>{pillar.ctaLabel}</span>
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    to={pillar.secondaryTo}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-[13.5px] transition-colors"
                  >
                    {pillar.secondaryLabel}
                  </Link>
                </div>
              </div>

              {/* Zone 3: Rounded Photography */}
              <div className="lg:col-span-4">
                <Link
                  to={pillar.to}
                  className="block rounded-2xl overflow-hidden border border-white/15 bg-[#042F24] group"
                >
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="w-full h-[220px] sm:h-[240px] object-cover group-hover:scale-[1.03] transition-transform duration-300 block"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
