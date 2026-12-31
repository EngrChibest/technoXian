import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Minus } from 'lucide-react';
import { AUDIENCE_PATHWAYS } from '../../data/homeV2Data';

export default function HomeV2PathwayFinder() {
  const [activeId, setActiveId] = useState(AUDIENCE_PATHWAYS[0].id);
  const current = AUDIENCE_PATHWAYS.find((p) => p.id === activeId) || AUDIENCE_PATHWAYS[0];

  return (
    <section
      id="find-your-path"
      className="w-full bg-[#F7F5EE] border-b border-[#E5E0D0] py-20 lg:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-[760px]">
            <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-[#007A41] mb-3">
              Find Exactly What You Need
            </p>
            <h2 className="text-[32px] sm:text-[42px] font-extrabold text-[#042F24] leading-[1.1]">
              One Innovation Ecosystem, Five Clear Pathways
            </h2>
          </div>
          <p className="text-[15.5px] text-[#475569] max-w-[440px] leading-relaxed">
            Select who you are below to jump straight to the right TechnoXian programme, pricing
            structure, and application form.
          </p>
        </div>

        {/* Interactive Audience Pill Tabs */}
        <div
          role="tablist"
          aria-label="Choose your TechnoXian pathway"
          className="flex flex-wrap gap-2.5 mb-8"
        >
          {AUDIENCE_PATHWAYS.map((pathway) => {
            const isSelected = pathway.id === current.id;
            return (
              <button
                key={pathway.id}
                id={`hv2-pathway-tab-${pathway.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(pathway.id)}
                className={`px-5 py-3 rounded-full text-[14px] font-bold transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-[#042F24] text-white border-[#042F24] shadow-sm'
                    : 'bg-white text-[#334155] border-[#DCD6C4] hover:border-[#00A859] hover:text-[#042F24]'
                }`}
              >
                {pathway.tabLabel}
              </button>
            );
          })}
        </div>

        {/* 3-Column Solution Matrix Panel */}
        <div
          role="tabpanel"
          aria-labelledby={`hv2-pathway-tab-${current.id}`}
          className="grid lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left: Dark Photo-Overlay Card with Dual CTAs */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden min-h-[420px] flex flex-col justify-end p-7 sm:p-8 bg-[#042F24] text-white shadow-md">
            <img
              src={current.image}
              alt={current.headline}
              className="absolute inset-0 w-full h-full object-cover opacity-50"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(4,47,36,0.22) 0%, rgba(4,47,36,0.82) 52%, rgba(4,47,36,0.97) 100%)',
              }}
            />
            <div className="relative z-10 space-y-4">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#F5B731]">
                {current.eyebrow}
              </p>
              <h3 className="text-[24px] sm:text-[28px] font-extrabold text-white leading-tight">
                {current.headline}
              </h3>
              <p className="text-[14.5px] text-white/85 leading-relaxed">{current.summary}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  id={`hv2-pathway-primary-${current.id}`}
                  to={current.primaryCta.to}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F5B731] hover:bg-[#fbca5b] text-[#042F24] font-extrabold text-[13.5px] transition-colors"
                >
                  <span>{current.primaryCta.label}</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  id={`hv2-pathway-secondary-${current.id}`}
                  to={current.secondaryCta.to}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-[13.5px] transition-colors"
                >
                  {current.secondaryCta.label}
                </Link>
              </div>
            </div>
          </div>

          {/* Center: Challenges Solved */}
          <div className="lg:col-span-3 rounded-2xl bg-white border border-[#E5E0D0] p-7 flex flex-col justify-between">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#64748B] mb-4">
                Challenges We Solve
              </p>
              <ul className="space-y-4 list-none">
                {current.challenges.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] text-[#334155]">
                    <Minus size={16} className="text-[#00A859] shrink-0 mt-1" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-6 mt-6 border-t border-[#E5E0D0]">
              <p className="text-[12.5px] text-[#64748B]">
                Need tailored guidance?{' '}
                <Link to="/contact" className="font-bold text-[#007A41] hover:underline">
                  Speak with our Abuja team &rarr;
                </Link>
              </p>
            </div>
          </div>

          {/* Right: What You Get + Direct Access Links */}
          <div className="lg:col-span-4 rounded-2xl bg-white border border-[#E5E0D0] p-7 flex flex-col justify-between">
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#007A41] mb-4">
                What You Get With TechnoXian
              </p>
              <ul className="divide-y divide-[#EFECE2] list-none">
                {current.deliverables.map((item) => (
                  <li
                    key={item}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3 text-[14px] text-[#0F172A]"
                  >
                    <CheckCircle2 size={18} className="text-[#00A859] shrink-0 mt-0.5" />
                    <span className="leading-relaxed font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 mt-5 border-t border-[#E5E0D0] flex flex-wrap items-center gap-3">
              {current.quickLinks.map((ql) => (
                <Link
                  key={ql.label}
                  to={ql.to}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#ECFDF5] hover:bg-[#00A859] text-[#007A41] hover:text-white text-[13px] font-bold transition-colors"
                >
                  <span>{ql.label}</span>
                  <ArrowRight size={13} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
