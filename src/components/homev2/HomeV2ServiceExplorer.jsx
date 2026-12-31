import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICE_CATALOG, SERVICE_FILTERS } from '../../data/homeV2Data';

export default function HomeV2ServiceExplorer() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleServices =
    activeFilter === 'all'
      ? SERVICE_CATALOG
      : SERVICE_CATALOG.filter((svc) => svc.categories.includes(activeFilter));

  return (
    <section id="services" className="w-full bg-white py-20 lg:py-24 border-b border-slate-200/80">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-[700px]">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41] mb-2.5">
              Our Services &amp; Programmes
            </p>
            <h2 className="text-[32px] sm:text-[42px] font-extrabold text-[#0B1220] leading-[1.1]">
              Everything You Need to Learn, Build &amp; Launch Tech in Nigeria
            </h2>
          </div>

          {/* Animated Sliding Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter TechnoXian services by category"
            className="inline-flex flex-wrap xl:flex-nowrap shrink-0 gap-1 p-1.5 rounded-2xl bg-slate-100 border border-slate-200/80 self-start"
          >
            {SERVICE_FILTERS.map((filter) => {
              const selected = filter.id === activeFilter;
              return (
                <button
                  key={filter.id}
                  id={`hv2-filter-${filter.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative px-3.5 py-2 rounded-xl text-[13px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    selected ? 'text-white' : 'text-slate-600 hover:text-[#0B1220]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="hv2-service-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#00A859] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Reflowing Bento Grid */}
        <motion.div layout className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleServices.map((svc) => (
              <motion.article
                layout
                key={svc.id}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className={`group rounded-3xl overflow-hidden border flex flex-col justify-between transition-shadow duration-300 hover:shadow-[0_22px_50px_-24px_rgba(11,18,32,0.22)] ${
                  svc.featured
                    ? 'bg-[#F2FBF6] border-[#00A859]/45'
                    : 'bg-[#F8FAFC] border-slate-200/90'
                }`}
              >
                <div>
                  {/* Image Header */}
                  <div className="relative h-[220px] overflow-hidden bg-slate-900">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 block"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(11,18,32,0.08) 0%, rgba(11,18,32,0.58) 100%)',
                      }}
                    />
                    <span
                      className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider ${
                        svc.featured
                          ? 'bg-[#00A859] text-white'
                          : 'bg-white/95 text-[#0B1220]'
                      }`}
                    >
                      {svc.badge}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 space-y-3.5">
                    <h3 className="text-[21px] font-extrabold text-[#0B1220] leading-snug">
                      {svc.title}
                    </h3>
                    <p className="text-[14px] text-slate-600 leading-relaxed">
                      {svc.description}
                    </p>
                    <ul className="space-y-2 pt-2 border-t border-slate-200/80 list-none">
                      {svc.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2 text-[13px] font-semibold text-slate-700"
                        >
                          <CheckCircle2 size={15} className="text-[#00A859] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Instant Action Footer */}
                <div className="px-6 pb-6 pt-1 flex flex-wrap items-center gap-2.5">
                  <Link
                    to={svc.primaryCta.to}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0B1220] hover:bg-[#00A859] text-white font-bold text-[13px] transition-colors"
                  >
                    <span>{svc.primaryCta.label}</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    to={svc.secondaryCta.to}
                    className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full bg-white hover:bg-slate-100 border border-slate-300 text-[#0B1220] font-bold text-[13px] transition-colors"
                  >
                    {svc.secondaryCta.label}
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
