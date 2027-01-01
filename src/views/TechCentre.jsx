import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Cpu,
  CreditCard,
  Database,
  FileCheck2,
  FileText,
  Globe,
  Layers,
  Lock,
  Mail,
  MapPin,
  Palette,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import LayoutDefault from '../layouts/LayoutDefault';
import techCentreHeroImg from '../assets/images/section/tech-centre/tech-centre-hero.jpg';
import {
  CURRICULUM_TRACKS,
  GOVERNANCE_PILLARS,
  HUB_HOST_PROVIDES,
  HUB_TX_PROVIDES,
  LAUNCH_STEPS,
  PROPOSAL_PACK_ITEMS,
  REVENUE_STREAMS,
} from '../data/techCentreData';

const TRACK_ICONS = [Code2, Cpu, Palette, Globe, Database, Sparkles];

const GOVERNANCE_ICONS = {
  roles: Users,
  cashless: CreditCard,
  sla: Award,
  safety: ShieldCheck,
  custody: ClipboardCheck,
  terms: FileCheck2,
};

const PACK_ICONS = [TrendingUp, FileText, ShieldCheck];

export default function TechCentre() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Co-Branded School Tech Centres | TechnoXian Nigeria';

    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : null;
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Partner with TechnoXian Nigeria to establish a co-branded School Tech Centre on your campus with zero upfront capital. Turnkey Hub Model and Full-Ownership Franchise Model for learners aged 7+.'
    );

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc !== null) {
        metaDesc.setAttribute('content', prevDesc);
      }
    };
  }, []);

  return (
    <LayoutDefault>
      <div className="tx-tc-page pt-[96px]">
        {/* 1. HERO SECTION */}
        <section className="relative bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <div className="max-w-[1180px] mx-auto px-[20px] sm:px-[28px] py-[56px] lg:py-[76px]">
            <div className="grid lg:grid-cols-12 gap-[40px] items-center">
              <div className="lg:col-span-6 space-y-[22px]">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#007A41]">
                  TechnoXian Nigeria · School Partnership Programme
                </p>

                <h1 className="text-[34px] sm:text-[42px] lg:text-[48px] font-extrabold text-[#0F172A] leading-[1.12] tracking-[-0.025em]">
                  Your School Brings the Space. TechnoXian Brings the Business.
                </h1>

                <p className="text-[16px] sm:text-[17px] text-[#475569] leading-[1.68]">
                  Establish a co-branded <strong>TechnoXian Tech Centre</strong> inside your existing
                  campus—bringing hands-on Coding, Robotics, Product Design (UI/UX), Web Development,
                  Data Analysis, and Artificial Intelligence to learners aged <strong>7+</strong>,
                  while unlocking a recurring, zero-CapEx revenue stream.
                </p>

                <div className="flex flex-wrap gap-[12px] pt-[6px]">
                  <Link
                    id="tc-hero-partner-cta"
                    to="/tech-centre-form"
                    className="inline-flex items-center gap-[8px] px-[24px] py-[14px] rounded-[12px] bg-[#00A859] hover:bg-[#007A41] text-white font-bold text-[15px] shadow-sm transition-colors"
                  >
                    Request Proposal &amp; Walkthrough
                    <ArrowRight size={17} />
                  </Link>
                  <a
                    id="tc-hero-models-cta"
                    href="#partnership-models"
                    className="inline-flex items-center gap-[8px] px-[22px] py-[14px] rounded-[12px] bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1] font-bold text-[15px] transition-colors"
                  >
                    Compare Partnership Models
                  </a>
                </div>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-[14px] pt-[16px] border-t border-[#E2E8F0]">
                  <div>
                    <p className="text-[22px] font-extrabold text-[#0F172A]">Zero CapEx</p>
                    <p className="text-[12px] font-medium text-[#64748B]">Turnkey Hub Option</p>
                  </div>
                  <div>
                    <p className="text-[22px] font-extrabold text-[#007A41]">2 Models</p>
                    <p className="text-[12px] font-medium text-[#64748B]">Hub &amp; Franchise</p>
                  </div>
                  <div>
                    <p className="text-[22px] font-extrabold text-[#0F172A]">7+</p>
                    <p className="text-[12px] font-medium text-[#64748B]">Learner Age Range</p>
                  </div>
                  <div>
                    <p className="text-[22px] font-extrabold text-[#0F172A]">100%</p>
                    <p className="text-[12px] font-medium text-[#64748B]">Cashless Paystack</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-[20px] overflow-hidden shadow-[0_24px_60px_-24px_rgba(15,23,42,0.28)] border border-[#E2E8F0] bg-white">
                  <img
                    src={techCentreHeroImg}
                    alt="Students collaborating on robotics and coding inside a co-branded TechnoXian School Tech Centre"
                    className="w-full h-[320px] sm:h-[400px] object-cover block"
                  />
                  <div className="bg-[#0F172A] text-white px-[22px] py-[16px] flex flex-col sm:flex-row sm:items-center justify-between gap-[8px]">
                    <div className="flex items-center gap-[10px]">
                      <MapPin size={18} className="text-[#11B96A] shrink-0" />
                      <div>
                        <p className="text-[13px] font-bold text-white leading-tight">
                          Onboarding Partner Schools Across Nigeria
                        </p>
                        <p className="text-[12px] text-[#CBD5E1]">
                          Start With a Free 1-Day Campus Robotics &amp; AI Experience Day
                        </p>
                      </div>
                    </div>
                    <Link
                      to="/tech-centre-form"
                      className="text-[12px] font-bold text-[#34D399] hover:text-white whitespace-nowrap"
                    >
                      Partner With Us &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CURRICULUM TRACKS & PROGRAMME STREAMS */}
        <section className="py-[68px] bg-white">
          <div className="max-w-[1180px] mx-auto px-[20px] sm:px-[28px]">
            <div className="max-w-[740px] mb-[40px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#007A41] mb-[8px]">
                World-Class Hands-On Instruction
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-extrabold text-[#0F172A] mb-[12px]">
                Six Future-Ready Tech Tracks for Learners Aged 7+
              </h2>
              <p className="text-[15px] text-[#475569]">
                Activate underutilized classrooms after school, on Saturdays, and during school
                holidays—without the overhead of building standalone facilities.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-[20px] mb-[48px]">
              {CURRICULUM_TRACKS.map((track, idx) => {
                const Icon = TRACK_ICONS[idx % TRACK_ICONS.length];
                return (
                  <article
                    key={track.title}
                    className="p-[24px] rounded-[16px] bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#00A859]/50 transition-colors"
                  >
                    <div className="w-[42px] h-[42px] rounded-[10px] bg-[#ECFDF5] text-[#007A41] flex items-center justify-center mb-[14px]">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-[17px] font-bold text-[#0F172A] mb-[4px]">{track.title}</h3>
                    <p className="text-[12px] font-semibold text-[#007A41] mb-[8px]">{track.tools}</p>
                    <p className="text-[14px] text-[#475569] leading-[1.6]">{track.summary}</p>
                  </article>
                );
              })}
            </div>

            {/* 4 On-Campus Programme Streams */}
            <div className="rounded-[18px] bg-[#0F172A] text-white p-[28px] sm:p-[36px]">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px] mb-[26px]">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#34D399] mb-[6px]">
                    Four On-Campus Programme Streams
                  </p>
                  <h3 className="text-[22px] sm:text-[26px] font-extrabold text-white">
                    Turning Underutilized Campus Hours into Year-Round Impact
                  </h3>
                </div>
                <p className="text-[13px] text-[#CBD5E1] max-w-[380px]">
                  All four on-campus streams feed into transparent monthly Paystack reporting under
                  your school&apos;s unique centre code.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
                {REVENUE_STREAMS.map((stream, index) => (
                  <div
                    key={stream.title}
                    className="p-[20px] rounded-[14px] bg-white/[0.06] border border-white/10"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#34D399] mb-[6px]">
                      Stream 0{index + 1}
                    </p>
                    <h4 className="text-[16px] font-bold text-white mb-[4px]">{stream.title}</h4>
                    <p className="text-[12px] font-semibold text-[#94A3B8] mb-[8px]">
                      {stream.schedule}
                    </p>
                    <p className="text-[13px] text-[#CBD5E1] leading-[1.55]">{stream.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. TWO STRUCTURED PARTNERSHIP MODELS */}
        <section id="partnership-models" className="py-[72px] bg-[#F8FAFC] border-y border-[#E2E8F0]">
          <div className="max-w-[1180px] mx-auto px-[20px] sm:px-[28px]">
            <div className="max-w-[740px] mb-[40px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#007A41] mb-[8px]">
                Flexible Partnership Structures
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-extrabold text-[#0F172A] mb-[12px]">
                Two Structured Models Aligned to Your School&apos;s Preference
              </h2>
              <p className="text-[15px] text-[#475569]">
                Choose our zero-capital turnkey Hub Model with growth-based revenue sharing, or
                retain full ownership and direct fee collection through our School Franchise Model.
              </p>
            </div>

            <div className="space-y-[28px]">
              {/* OPTION A: HUB MODEL */}
              <article className="rounded-[20px] bg-white border-2 border-[#00A859] shadow-[0_18px_40px_-24px_rgba(0,168,89,0.28)] overflow-hidden">
                <div className="bg-[#ECFDF5] border-b border-[#D1FAE5] px-[26px] sm:px-[34px] py-[22px] flex flex-col sm:flex-row sm:items-center justify-between gap-[14px]">
                  <div>
                    <div className="flex flex-wrap items-center gap-[10px] mb-[6px]">
                      <span className="inline-block px-[10px] py-[3px] rounded-[6px] bg-[#00A859] text-white text-[11px] font-bold uppercase tracking-[0.08em]">
                        Option A · Recommended
                      </span>
                      <span className="text-[13px] font-bold text-[#007A41]">
                        Zero Upfront Capital · Turnkey Operations
                      </span>
                    </div>
                    <h3 className="text-[24px] sm:text-[28px] font-extrabold text-[#0F172A]">
                      The Hub Model (Performance-Tiered Revenue Share)
                    </h3>
                    <p className="text-[14px] text-[#475569] mt-[4px]">
                      Turnkey, zero-CapEx partnership that rewards growing campus enrolment with a
                      higher school share automatically.
                    </p>
                  </div>

                  <Link
                    id="tc-select-hub-btn"
                    to="/tech-centre-form?model=hub"
                    className="inline-flex items-center justify-center gap-[8px] px-[22px] py-[12px] rounded-[10px] bg-[#00A859] hover:bg-[#007A41] text-white font-bold text-[14px] whitespace-nowrap transition-colors"
                  >
                    Request Hub Proposal
                    <ArrowRight size={16} />
                  </Link>
                </div>

                <div className="p-[26px] sm:p-[34px] space-y-[28px]">
                  <div className="grid lg:grid-cols-2 gap-[28px]">
                    {/* Host School Provides */}
                    <div>
                      <div className="flex items-center gap-[10px] mb-[16px]">
                        <div className="w-[34px] h-[34px] rounded-[8px] bg-[#F1F5F9] text-[#0F172A] flex items-center justify-center">
                          <Building2 size={18} />
                        </div>
                        <h4 className="text-[18px] font-bold text-[#0F172A]">
                          What the Host School Provides
                        </h4>
                      </div>
                      <ul className="space-y-[14px] list-none">
                        {HUB_HOST_PROVIDES.map((item) => (
                          <li key={item.heading} className="flex items-start gap-[10px]">
                            <CheckCircle2
                              size={18}
                              className="text-[#00A859] shrink-0 mt-[3px]"
                            />
                            <p className="text-[14px] text-[#334155] leading-[1.6]">
                              <strong className="text-[#0F172A]">{item.heading}:</strong>{' '}
                              {item.detail}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* TechnoXian Provides */}
                    <div>
                      <div className="flex items-center gap-[10px] mb-[16px]">
                        <div className="w-[34px] h-[34px] rounded-[8px] bg-[#ECFDF5] text-[#007A41] flex items-center justify-center">
                          <Layers size={18} />
                        </div>
                        <h4 className="text-[18px] font-bold text-[#0F172A]">
                          What TechnoXian Nigeria Provides
                        </h4>
                      </div>
                      <ul className="space-y-[14px] list-none">
                        {HUB_TX_PROVIDES.map((item) => (
                          <li key={item.heading} className="flex items-start gap-[10px]">
                            <CheckCircle2
                              size={18}
                              className="text-[#00A859] shrink-0 mt-[3px]"
                            />
                            <p className="text-[14px] text-[#334155] leading-[1.6]">
                              <strong className="text-[#0F172A]">{item.heading}:</strong>{' '}
                              {item.detail}
                            </p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Private Commercial Schedule Notice */}
                  <div className="pt-[24px] border-t border-[#E2E8F0]">
                    <div className="rounded-[14px] bg-[#F8FAFC] border border-[#E2E8F0] p-[20px] sm:p-[24px] flex flex-col md:flex-row md:items-center justify-between gap-[16px]">
                      <div className="space-y-[6px] max-w-[680px]">
                        <div className="inline-flex items-center gap-[8px] text-[12px] font-extrabold uppercase tracking-[0.08em] text-[#007A41]">
                          <Lock size={14} />
                          <span>Performance-Tiered Revenue Share Schedule</span>
                        </div>
                        <p className="text-[14px] text-[#334155] leading-[1.6]">
                          Our Hub Model operates on a transparent, cashless{' '}
                          <strong>Launch → Target → Scale</strong> gross revenue share that
                          increases your school&apos;s percentage as active enrolment grows, with a
                          built-in Centre Coordinator incentive option. Exact tier splits and a
                          custom campus earnings model are shared directly in your Partnership
                          Proposal.
                        </p>
                      </div>
                      <Link
                        id="tc-hub-schedule-cta"
                        to="/tech-centre-form?model=hub"
                        className="inline-flex items-center justify-center gap-[8px] px-[20px] py-[12px] rounded-[10px] bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-[13.5px] whitespace-nowrap transition-colors shrink-0"
                      >
                        Request Commercial Schedule
                        <ArrowRight size={15} />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>

              {/* OPTION B: FRANCHISE MODEL */}
              <article className="rounded-[20px] bg-white border border-[#CBD5E1] shadow-sm overflow-hidden">
                <div className="px-[26px] sm:px-[34px] py-[22px] bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-[14px]">
                  <div>
                    <span className="inline-block px-[10px] py-[3px] rounded-[6px] bg-[#0F172A] text-white text-[11px] font-bold uppercase tracking-[0.08em] mb-[6px]">
                      Option B · Full Ownership
                    </span>
                    <h3 className="text-[24px] sm:text-[26px] font-extrabold text-[#0F172A]">
                      The Franchise Model (Full School Ownership)
                    </h3>
                    <p className="text-[14px] text-[#475569] mt-[4px]">
                      Designed for schools that prefer to collect 100% of student fees directly and
                      deliver classes with their own TechnoXian-trained faculty.
                    </p>
                  </div>

                  <Link
                    id="tc-select-franchise-btn"
                    to="/tech-centre-form?model=franchise"
                    className="inline-flex items-center justify-center gap-[8px] px-[22px] py-[12px] rounded-[10px] bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-[14px] whitespace-nowrap transition-colors"
                  >
                    Request Franchise Pack
                    <ArrowRight size={16} />
                  </Link>
                </div>

                <div className="p-[26px] sm:p-[34px] grid md:grid-cols-3 gap-[20px]">
                  <div className="p-[20px] rounded-[14px] bg-[#F8FAFC] border border-[#E2E8F0]">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#64748B] mb-[6px]">
                      Setup, Licensing &amp; Training
                    </p>
                    <p className="text-[20px] font-extrabold text-[#0F172A] mb-[8px]">
                      Turnkey Curriculum License
                    </p>
                    <p className="text-[13.5px] text-[#475569] leading-[1.6]">
                      One-time onboarding package covering our 6-track curriculum license (ages 7+),
                      co-branding kit, Learning Portal setup, and hands-on training for your
                      designated school teachers. Hardware kits can be sourced via Abira Automation.
                    </p>
                  </div>

                  <div className="p-[20px] rounded-[14px] bg-[#F8FAFC] border border-[#E2E8F0]">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#64748B] mb-[6px]">
                      Fee Ownership &amp; Portal Seats
                    </p>
                    <p className="text-[20px] font-extrabold text-[#0F172A] mb-[8px]">
                      100% Direct Fee Collection
                    </p>
                    <p className="text-[13.5px] text-[#475569] leading-[1.6]">
                      Your school collects student fees directly and operates on a straightforward
                      royalty and active term Portal seat structure—full fee and royalty terms are
                      provided in our Franchise Commercial Pack.
                    </p>
                  </div>

                  <div className="p-[20px] rounded-[14px] bg-[#F8FAFC] border border-[#E2E8F0]">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#64748B] mb-[6px]">
                      Quality Control &amp; Auditing
                    </p>
                    <p className="text-[20px] font-extrabold text-[#0F172A] mb-[8px]">
                      Portal Seats &amp; Annual Audits
                    </p>
                    <p className="text-[13.5px] text-[#475569] leading-[1.6]">
                      TechnoXian continuously oversees syllabus updates, portal-verified enrolment
                      tracking, standardized CBT examinations, official certificates, and annual
                      quality assurance audits.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 4. CUSTOM PROPOSAL & CAMPUS EARNINGS PACK (GATED COMMERCIAL DETAILS) */}
        <section id="custom-proposal" className="py-[72px] bg-white">
          <div className="max-w-[1180px] mx-auto px-[20px] sm:px-[28px]">
            <div className="rounded-[24px] bg-[#F4F9F6] border border-[#00A859]/25 p-[28px] sm:p-[40px] space-y-[28px]">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-[20px]">
                <div className="max-w-[680px]">
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#007A41] mb-[8px]">
                    Tailored to Your Campus
                  </p>
                  <h2 className="text-[28px] sm:text-[34px] font-extrabold text-[#0F172A] mb-[10px]">
                    Request Your School&apos;s Custom Proposal &amp; Earnings Projection
                  </h2>
                  <p className="text-[15px] text-[#475569] leading-[1.65]">
                    Because tuition tiers, classroom capacity, and parent demographics vary by city
                    and neighbourhood, we prepare a customized commercial schedule and 12-month
                    revenue forecast for every partner school during our walkthrough process.
                  </p>
                </div>

                <Link
                  id="tc-request-pack-cta"
                  to="/tech-centre-form"
                  className="inline-flex items-center justify-center gap-[8px] px-[24px] py-[14px] rounded-[12px] bg-[#00A859] hover:bg-[#007A41] text-white font-bold text-[15px] shadow-sm whitespace-nowrap transition-colors self-start"
                >
                  Request Partnership Proposal
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="grid md:grid-cols-3 gap-[20px]">
                {PROPOSAL_PACK_ITEMS.map((item, idx) => {
                  const Icon = PACK_ICONS[idx % PACK_ICONS.length];
                  return (
                    <div
                      key={item.title}
                      className="p-[24px] rounded-[16px] bg-white border border-[#E2E8F0] space-y-[10px]"
                    >
                      <div className="w-[40px] h-[40px] rounded-[10px] bg-[#ECFDF5] text-[#007A41] flex items-center justify-center">
                        <Icon size={20} />
                      </div>
                      <h3 className="text-[17px] font-extrabold text-[#0F172A]">{item.title}</h3>
                      <p className="text-[14px] text-[#475569] leading-[1.6]">{item.summary}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 5. OPERATING STRUCTURE, GOVERNANCE & MUTUAL SAFEGUARDS */}
        <section className="py-[72px] bg-[#F8FAFC] border-y border-[#E2E8F0]">
          <div className="max-w-[1180px] mx-auto px-[20px] sm:px-[28px]">
            <div className="max-w-[740px] mb-[40px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#007A41] mb-[8px]">
                Built for Mutual Institutional Trust
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-extrabold text-[#0F172A] mb-[12px]">
                Operating Structure, Quality Standards &amp; Safeguarding
              </h2>
              <p className="text-[15px] text-[#475569]">
                Every TechnoXian School Tech Centre runs on clear roles, strict child safeguarding,
                mutual hardware accountability, and transparent cashless Paystack reporting.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-[22px]">
              {GOVERNANCE_PILLARS.map((pillar) => {
                const Icon = GOVERNANCE_ICONS[pillar.key] || ShieldCheck;
                return (
                  <article
                    key={pillar.key}
                    className="p-[24px] rounded-[16px] bg-white border border-[#E2E8F0] shadow-xs flex flex-col"
                  >
                    <div className="w-[40px] h-[40px] rounded-[10px] bg-[#ECFDF5] text-[#007A41] flex items-center justify-center mb-[14px]">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-[18px] font-bold text-[#0F172A] mb-[12px]">
                      {pillar.title}
                    </h3>
                    <ul className="space-y-[10px] list-none">
                      {pillar.points.map((pt, i) => (
                        <li
                          key={i}
                          className="text-[13.5px] text-[#475569] leading-[1.6] pl-[14px] relative"
                        >
                          <span
                            aria-hidden="true"
                            className="w-[5px] h-[5px] rounded-full bg-[#00A859] absolute left-0 top-[9px]"
                          />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. ZERO-RISK 3-STEP LAUNCH PATH */}
        <section id="partner-spotlight" className="py-[72px] bg-white">
          <div className="max-w-[1180px] mx-auto px-[20px] sm:px-[28px] space-y-[32px]">
            <div className="max-w-[740px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#007A41] mb-[8px]">
                Zero-Risk Launch Path
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-extrabold text-[#0F172A] mb-[10px]">
                Test Demand Live on Your Campus Before Launching
              </h2>
              <p className="text-[15px] text-[#475569]">
                We don&apos;t ask schools to commit blind—every partnership begins with a walkthrough
                and a Free 1-Day Campus Robotics &amp; AI Experience Day for your students and
                parents.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-[20px]">
              {LAUNCH_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-[24px] rounded-[18px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-[10px]"
                >
                  <span className="text-[28px] font-extrabold text-[#00A859] leading-none block">
                    {item.step}
                  </span>
                  <h3 className="text-[18px] font-extrabold text-[#0F172A]">{item.title}</h3>
                  <p className="text-[14px] text-[#475569] leading-[1.6]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. NEXT STEPS / FACILITY WALKTHROUGH CTA */}
        <section className="py-[64px] bg-[#0F172A] text-white">
          <div className="max-w-[1180px] mx-auto px-[20px] sm:px-[28px]">
            <div className="grid lg:grid-cols-12 gap-[28px] items-center">
              <div className="lg:col-span-8 space-y-[14px]">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#34D399]">
                  Next Steps
                </p>
                <h2 className="text-[28px] sm:text-[34px] font-extrabold text-white">
                  Book a 20-Minute Walkthrough &amp; Request Your Partnership Proposal
                </h2>
                <p className="text-[15px] text-[#CBD5E1] max-w-[660px] leading-[1.68]">
                  Share your campus details and preferred model. Our Partnerships team will send
                  your tailored Commercial Schedule and arrange a brief walkthrough plus a free live
                  robotics and AI demo day for your students and parents.
                </p>
                <div className="flex flex-wrap gap-[20px] pt-[6px] text-[14px] text-[#CBD5E1]">
                  <a
                    href="tel:09160605054"
                    className="inline-flex items-center gap-[8px] text-[#CBD5E1] hover:text-white"
                  >
                    <Phone size={16} className="text-[#34D399]" />
                    0916 060 5054 / 0915 644 4478
                  </a>
                  <a
                    href="mailto:info@technoxiannigeria.com"
                    className="inline-flex items-center gap-[8px] text-[#CBD5E1] hover:text-white"
                  >
                    <Mail size={16} className="text-[#34D399]" />
                    info@technoxiannigeria.com
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-[12px]">
                <Link
                  id="tc-bottom-walkthrough-cta"
                  to="/tech-centre-form"
                  className="inline-flex items-center justify-center gap-[8px] px-[24px] py-[15px] rounded-[12px] bg-[#00A859] hover:bg-[#11B96A] text-white font-bold text-[15px] transition-colors"
                >
                  <Calendar size={18} />
                  Request Proposal &amp; Demo Day
                </Link>
                <Link
                  id="tc-bottom-contact-cta"
                  to="/contact"
                  className="inline-flex items-center justify-center gap-[8px] px-[24px] py-[14px] rounded-[12px] bg-white/10 hover:bg-white/15 text-white border border-white/20 font-bold text-[14px] transition-colors"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </LayoutDefault>
  );
}
