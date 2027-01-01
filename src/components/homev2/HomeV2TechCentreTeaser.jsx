import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Building2, CheckCircle2, Globe2, ShieldCheck, Wallet } from 'lucide-react';
import {
  REVENUE_STREAMS,
  formatMillions,
  formatNaira,
  getHubSplitForStudents,
} from '../../data/techCentreData';

const TIER_PRESETS = [
  { students: 25, label: '25 · 75/25' },
  { students: 40, label: '40 · 70/30' },
  { students: 60, label: '60 · 60/40' },
];

export default function HomeV2TechCentreTeaser() {
  const [students, setStudents] = useState(40);
  const fee = 35000;
  const tier = getHubSplitForStudents(students);
  const grossMonthly = students * fee;
  const schoolMonthly = grossMonthly * (tier.schoolPct / 100);
  const schoolAnnualLow = schoolMonthly * 10;
  const schoolAnnualHigh = schoolMonthly * 12;

  return (
    <section
      id="school-tech-centres"
      className="w-full bg-[#F4F9F6] py-20 lg:py-24 border-b border-slate-200/80"
    >
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 7 Cols: Interactive Revenue Preview + Models */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-10 shadow-sm flex flex-col justify-between space-y-7"
          >
            <div className="space-y-4">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
                New Business Model · Co-Branded School Tech Centres
              </p>
              <h2 className="text-[30px] sm:text-[38px] font-extrabold text-[#0B1220] leading-[1.12]">
                Your School Brings the Space. TechnoXian Brings the Business.
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed">
                Activate unused classrooms after school, on Saturdays, and during holidays with
                Coding, Robotics, UI/UX, Web Dev, Data Analysis &amp; AI for learners aged{' '}
                <strong>7+</strong>—with zero upfront capital on our{' '}
                <strong>tiered Hub Model (25%–40% school share)</strong> or full ownership on our{' '}
                <strong>Franchise Model (₦1M setup · 15% royalty)</strong>.
              </p>
            </div>

            {/* Interactive Live Hub Revenue Previewer */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5 sm:p-6 space-y-5">
              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[#0B1220] font-extrabold text-[14px]">
                  <Wallet size={17} className="text-[#00A859] shrink-0" />
                  <span>Tiered Hub Earnings Preview (₦35,000 / student)</span>
                </div>
                <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-white border border-slate-200 self-start">
                  {TIER_PRESETS.map((preset) => {
                    const active = students === preset.students;
                    return (
                      <button
                        key={preset.students}
                        id={`hv2-tc-tier-${preset.students}`}
                        type="button"
                        onClick={() => setStudents(preset.students)}
                        className={`relative px-3 py-1.5 rounded-lg text-[12px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                          active ? 'text-white' : 'text-slate-600 hover:text-[#0B1220]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hv2-tc-tier-pill"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-[#00A859]"
                          />
                        )}
                        <span className="relative z-10">{preset.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={students}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="grid sm:grid-cols-3 gap-3.5"
                >
                  <div className="p-4 rounded-xl bg-white border border-slate-200">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      Gross Monthly
                    </p>
                    <p className="text-[22px] font-extrabold text-[#0B1220] mt-1">
                      {formatNaira(grossMonthly)}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#00A859]/30">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#007A41]">
                      School Share ({tier.schoolPct}%)
                    </p>
                    <p className="text-[22px] font-extrabold text-[#007A41] mt-1">
                      {formatNaira(schoolMonthly)}
                      <span className="text-[12px] font-semibold">/mo</span>
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#0B1220] text-white">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Annual (10–12 Mos)
                    </p>
                    <p className="text-[20px] font-extrabold text-[#14C870] mt-1">
                      {formatMillions(schoolAnnualLow)} – {formatMillions(schoolAnnualHigh)}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                id="hv2-tc-explore-full"
                to="/tech-centre"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white font-extrabold text-[14px] transition-colors shadow-sm"
              >
                <span>Open Full Calculator &amp; Model Breakdown</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                id="hv2-tc-book-walkthrough"
                to="/tech-centre-form"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0B1220] font-bold text-[14px] transition-colors"
              >
                Book Walkthrough &amp; Free Demo Day
              </Link>
            </div>
          </motion.div>

          {/* Right 5 Cols: Nationwide School Onboarding & Governance Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            <div className="rounded-3xl bg-[#0B1220] text-white p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-5 shadow-lg">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00A859]/20 border border-[#00A859]/40 text-[#14C870] text-[11.5px] font-bold uppercase tracking-wider">
                    <Building2 size={13} />
                    Partner School Network
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 text-slate-200 text-[11px] font-bold">
                    <Globe2 size={12} className="text-[#14C870]" />
                    Onboarding Nationwide
                  </span>
                </div>

                <h3 className="text-[24px] font-extrabold text-white leading-snug">
                  Zero-Risk Launch With Built-In School Safeguards
                </h3>

                <p className="text-[14px] text-slate-300 leading-relaxed">
                  Test demand live with a <strong>Free 1-Day Campus Experience Day</strong> before
                  launching across four qualifying revenue streams:
                </p>

                <div className="flex flex-wrap gap-2">
                  {REVENUE_STREAMS.map((stream) => (
                    <span
                      key={stream.title}
                      className="px-3 py-1.5 rounded-full bg-white/[0.08] border border-white/10 text-[12px] font-semibold text-slate-200"
                    >
                      {stream.title}
                    </span>
                  ))}
                </div>

                <ul className="space-y-2.5 pt-3 border-t border-white/10 list-none">
                  {[
                    'Paystack Split Payments (or 5-day settlement guarantee) + live read-only Proprietor Portal dashboard',
                    'Vetted instructors with substitute SLA, 7-day swap right, Leave-It-Clean protocol & parent indemnity waivers',
                    'Free upskilling for 1–2 school ICT teachers + 2 scholarship seats per 40+ cohort & Term Demo Days',
                  ].map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-[13px] text-slate-200"
                    >
                      <CheckCircle2 size={15} className="text-[#14C870] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-slate-400">
                  <ShieldCheck size={15} className="text-[#14C870]" />
                  15-Student Launch Gate · 12-Mo MOU
                </span>
                <Link
                  to="/tech-centre-form"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-extrabold text-[#14C870] hover:text-white transition-colors"
                >
                  Partner Your School &rarr;
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
