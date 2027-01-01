import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileText,
  Globe2,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { REVENUE_STREAMS } from '../../data/techCentreData';

const MODEL_MODES = [
  {
    id: 'hub',
    label: 'Hub Model · Zero Upfront',
    summary: 'Turnkey, zero-CapEx partnership where TechnoXian runs delivery end-to-end.',
    highlights: [
      {
        title: 'Zero Capital Outlay',
        detail: 'Activate existing classrooms with no facility buildout or equipment purchase.',
      },
      {
        title: 'Turnkey Operations',
        detail: 'Curriculum, background-vetted instructors, kits, marketing & Portal handled by us.',
      },
      {
        title: 'Tiered School Earnings',
        detail: 'Performance-tiered revenue share that scales upward as campus enrolment grows.',
      },
    ],
  },
  {
    id: 'franchise',
    label: 'Franchise · Full Ownership',
    summary: 'For schools that prefer to collect fees directly and teach with their own staff.',
    highlights: [
      {
        title: 'Full Fee Ownership',
        detail: 'Collect student tuition directly and run cohorts on your own campus schedule.',
      },
      {
        title: 'Licensed 6-Track Syllabus',
        detail: 'Complete ages 7+ curriculum, co-branding kit, LMS setup & teacher training.',
      },
      {
        title: 'Global Certification',
        detail: 'Standardized Portal CBT assessments, annual quality audits & verified certificates.',
      },
    ],
  },
];

export default function HomeV2TechCentreTeaser() {
  const [selectedModel, setSelectedModel] = useState('hub');
  const activeModel = MODEL_MODES.find((m) => m.id === selectedModel) || MODEL_MODES[0];

  return (
    <section
      id="school-tech-centres"
      className="w-full bg-[#F4F9F6] py-20 lg:py-24 border-b border-slate-200/80"
    >
      <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left 7 Cols: Executive School Partnership Model Overview (Option A — No Public Margin Numbers) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-10 shadow-sm flex flex-col justify-between space-y-7"
          >
            <div className="space-y-4">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
                School Partnerships · Co-Branded Tech Centres
              </p>
              <h2 className="text-[30px] sm:text-[38px] font-extrabold text-[#0B1220] leading-[1.12]">
                Your School Brings the Space. TechnoXian Brings the Business.
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed">
                Activate unused classrooms after school, on Saturdays, and during holidays with
                Coding, Robotics, UI/UX, Web Development, Data Analysis &amp; AI for learners aged{' '}
                <strong>7+</strong>—through our zero-CapEx <strong>Turnkey Hub Model</strong> or{' '}
                <strong>Full-Ownership Franchise Model</strong>.
              </p>
            </div>

            {/* Interactive 2-Model Overview Switcher */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5 sm:p-6 space-y-5">
              <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[#0B1220] font-extrabold text-[14px]">
                  <Layers size={17} className="text-[#00A859] shrink-0" />
                  <span>Compare Partnership Structures</span>
                </div>
                <div
                  role="tablist"
                  aria-label="Compare School Tech Centre partnership models"
                  className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-white border border-slate-200 self-start"
                >
                  {MODEL_MODES.map((mode) => {
                    const active = selectedModel === mode.id;
                    return (
                      <button
                        key={mode.id}
                        id={`hv2-tc-model-${mode.id}`}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedModel(mode.id)}
                        className={`relative px-3.5 py-1.5 rounded-lg text-[12px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                          active ? 'text-white' : 'text-slate-600 hover:text-[#0B1220]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hv2-tc-model-pill"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-[#00A859]"
                          />
                        )}
                        <span className="relative z-10">{mode.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeModel.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-4"
                >
                  <p className="text-[13.5px] font-semibold text-slate-600">
                    {activeModel.summary}
                  </p>
                  <div className="grid sm:grid-cols-3 gap-3.5">
                    {activeModel.highlights.map((item) => (
                      <div
                        key={item.title}
                        className="p-4 rounded-xl bg-white border border-slate-200 space-y-1.5"
                      >
                        <p className="text-[13.5px] font-extrabold text-[#0B1220]">{item.title}</p>
                        <p className="text-[12.5px] text-slate-600 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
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
                <span>Explore School Tech Centres</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                id="hv2-tc-book-walkthrough"
                to="/tech-centre-form"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0B1220] font-bold text-[14px] transition-colors"
              >
                <FileText size={15} className="text-[#007A41]" />
                <span>Request Proposal &amp; Walkthrough</span>
              </Link>
            </div>
          </motion.div>

          {/* Right 5 Cols: Nationwide School Onboarding & Experience Day Card */}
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
                  Start With a Free 1-Day Campus Experience Day
                </h3>

                <p className="text-[14px] text-slate-300 leading-relaxed">
                  Let your pupils and parents experience live robotics, coding &amp; AI on campus
                  before launching across four structured programme streams:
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
                    '100% cashless Paystack billing with transparent monthly statements & live Portal oversight',
                    'Background-vetted instructors, structured child safeguarding & End-of-Term Campus Demo Days',
                    'Co-branded campus signage, complimentary ICT teacher upskilling & partner scholarship support',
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
                  Full Commercial Schedule on Request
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
