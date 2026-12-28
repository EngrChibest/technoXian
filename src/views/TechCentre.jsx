import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Cpu,
  CreditCard,
  Database,
  Globe,
  Layers,
  MapPin,
  Palette,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  Award,
  FileCheck2,
  Mail,
} from 'lucide-react';
import LayoutDefault from '../layouts/LayoutDefault';
import techCentreHeroImg from '../assets/images/section/tech-centre/tech-centre-hero.jpg';
import {
  CURRICULUM_TRACKS,
  GOVERNANCE_PILLARS,
  HUB_HOST_PROVIDES,
  HUB_REVENUE_TIERS,
  HUB_TX_PROVIDES,
  PARTNER_TECH_CENTRES,
  REVENUE_STREAMS,
  formatNaira,
} from '../data/techCentreData';

const TRACK_ICONS = [Code2, Cpu, Palette, Globe, Database, Sparkles];

const GOVERNANCE_ICONS = {
  roles: Users,
  cashless: CreditCard,
  branding: Award,
  safety: ShieldCheck,
  custody: ClipboardCheck,
  terms: FileCheck2,
};

export default function TechCentre() {
  const [calcModel, setCalcModel] = useState('hub');
  const [students, setStudents] = useState(40);
  const [monthlyFee, setMonthlyFee] = useState(35000);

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
      'Partner with TechnoXian Nigeria to establish a co-branded School Tech Centre on your campus with zero CapEx. Hub Model (75/25 revenue share) and Franchise Model for ages 7–17.'
    );

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc !== null) {
        metaDesc.setAttribute('content', prevDesc);
      }
    };
  }, []);

  // Financial calculations
  const grossMonthly = students * monthlyFee;
  const hubSchoolMonthly = grossMonthly * 0.25;
  const hubSchoolAnnual = hubSchoolMonthly * 12;
  const hubCoordinatorStipend = hubSchoolMonthly * 0.1;
  const hubTxMonthly = grossMonthly * 0.75;

  // Franchise calculations (School collects 100%, remits 20% royalty + ₦3,000/student/term ≈ ₦1,000/student/month amortized across 3-month term)
  const franchiseRoyaltyMonthly = grossMonthly * 0.2;
  const franchisePortalPerTerm = students * 3000;
  const franchisePortalMonthlyAvg = franchisePortalPerTerm / 3;
  const franchiseSchoolNetMonthly = grossMonthly - franchiseRoyaltyMonthly - franchisePortalMonthlyAvg;
  const franchiseSchoolNetAnnual = franchiseSchoolNetMonthly * 12;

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
                  Data Analysis, and Artificial Intelligence to learners aged <strong>7–17</strong>,
                  while unlocking a recurring, zero-CapEx revenue stream.
                </p>

                <div className="flex flex-wrap gap-[12px] pt-[6px]">
                  <Link
                    id="tc-hero-partner-cta"
                    to="/tech-centre-form"
                    className="inline-flex items-center gap-[8px] px-[24px] py-[14px] rounded-[12px] bg-[#00A859] hover:bg-[#007A41] text-white font-bold text-[15px] shadow-sm transition-colors"
                  >
                    Book a 20-Min Walkthrough
                    <ArrowRight size={17} />
                  </Link>
                  <a
                    id="tc-hero-calculator-cta"
                    href="#revenue-calculator"
                    className="inline-flex items-center gap-[8px] px-[22px] py-[14px] rounded-[12px] bg-white hover:bg-[#F1F5F9] text-[#0F172A] border border-[#CBD5E1] font-bold text-[15px] transition-colors"
                  >
                    Estimate School Revenue
                  </a>
                </div>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-[14px] pt-[16px] border-t border-[#E2E8F0]">
                  <div>
                    <p className="text-[22px] font-extrabold text-[#0F172A]">₦0</p>
                    <p className="text-[12px] font-medium text-[#64748B]">Upfront CapEx (Hub)</p>
                  </div>
                  <div>
                    <p className="text-[22px] font-extrabold text-[#007A41]">25%</p>
                    <p className="text-[12px] font-medium text-[#64748B]">Host Gross Share</p>
                  </div>
                  <div>
                    <p className="text-[22px] font-extrabold text-[#0F172A]">7–17</p>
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
                          Flagship Partner: Jaypecstar Academy, FHA, Lugbe
                        </p>
                        <p className="text-[12px] text-[#CBD5E1]">
                          Co-Branded Tech Centre · Centre Code: TECH-JAYPECSTAR-01
                        </p>
                      </div>
                    </div>
                    <a
                      href="#partner-spotlight"
                      className="text-[12px] font-bold text-[#34D399] hover:text-white whitespace-nowrap"
                    >
                      View Partner &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CURRICULUM TRACKS & REVENUE STREAMS */}
        <section className="py-[68px] bg-white">
          <div className="max-w-[1180px] mx-auto px-[20px] sm:px-[28px]">
            <div className="max-w-[740px] mb-[40px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#007A41] mb-[8px]">
                World-Class Hands-On Instruction
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-extrabold text-[#0F172A] mb-[12px]">
                Six Future-Ready Tech Tracks for Ages 7–17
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

            {/* 4 Qualifying Revenue Streams */}
            <div className="rounded-[18px] bg-[#0F172A] text-white p-[28px] sm:p-[36px]">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px] mb-[26px]">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#34D399] mb-[6px]">
                    Four Qualifying Revenue Streams
                  </p>
                  <h3 className="text-[22px] sm:text-[26px] font-extrabold text-white">
                    Turning Underutilized Campus Hours into Year-Round Income
                  </h3>
                </div>
                <p className="text-[13px] text-[#CBD5E1] max-w-[360px]">
                  All four streams contribute to transparent monthly gross revenue settlement under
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
                Choose our zero-capital turnkey Hub Model or retain full ownership and direct fee
                collection through our School Franchise Model.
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
                        Zero Upfront Cost
                      </span>
                    </div>
                    <h3 className="text-[24px] sm:text-[28px] font-extrabold text-[#0F172A]">
                      The Hub Model (Turnkey Revenue Share)
                    </h3>
                    <p className="text-[14px] text-[#475569] mt-[4px]">
                      Designed for schools seeking a turnkey, revenue-generating partnership with
                      zero capital outlay.
                    </p>
                  </div>

                  <Link
                    id="tc-select-hub-btn"
                    to="/tech-centre-form?model=hub"
                    className="inline-flex items-center justify-center gap-[8px] px-[22px] py-[12px] rounded-[10px] bg-[#00A859] hover:bg-[#007A41] text-white font-bold text-[14px] whitespace-nowrap transition-colors"
                  >
                    Apply for Hub Model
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

                  {/* Gross Revenue Share Breakdown */}
                  <div className="pt-[24px] border-t border-[#E2E8F0]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[8px] mb-[16px]">
                      <h4 className="text-[17px] font-bold text-[#0F172A]">
                        Gross Revenue Share &amp; Financial Transparency
                      </h4>
                      <span className="text-[12px] font-semibold text-[#64748B]">
                        Net collectible revenue after deducting only verifiable Paystack transaction fees
                      </span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-[16px]">
                      <div className="p-[20px] rounded-[14px] bg-[#F8FAFC] border border-[#E2E8F0]">
                        <div className="flex items-baseline justify-between mb-[6px]">
                          <p className="text-[15px] font-bold text-[#0F172A]">TechnoXian Nigeria</p>
                          <span className="text-[24px] font-extrabold text-[#0F172A]">75%</span>
                        </div>
                        <p className="text-[13.5px] text-[#475569] leading-[1.6]">
                          Covers all instructor salaries, transport allowances, curriculum,
                          marketing, quality assurance, printing, certificates, internet data, and
                          diesel top-ups.
                        </p>
                      </div>

                      <div className="p-[20px] rounded-[14px] bg-[#ECFDF5] border border-[#A7F3D0]">
                        <div className="flex items-baseline justify-between mb-[6px]">
                          <p className="text-[15px] font-bold text-[#064E3B]">Host School</p>
                          <span className="text-[24px] font-extrabold text-[#007A41]">25%</span>
                        </div>
                        <p className="text-[13.5px] text-[#065F46] leading-[1.6]">
                          Pure passive income for venue, base power, security, and parent access.{' '}
                          <strong>Recommended:</strong> allocate 10% of the school&apos;s share as a
                          monthly stipend to the appointed Centre Coordinator.
                        </p>
                      </div>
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
                      Designed for schools that prefer to retain 100% of student fees and manage
                      classes directly with their own staff.
                    </p>
                  </div>

                  <Link
                    id="tc-select-franchise-btn"
                    to="/tech-centre-form?model=franchise"
                    className="inline-flex items-center justify-center gap-[8px] px-[22px] py-[12px] rounded-[10px] bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-[14px] whitespace-nowrap transition-colors"
                  >
                    Inquire About Franchise
                    <ArrowRight size={16} />
                  </Link>
                </div>

                <div className="p-[26px] sm:p-[34px] grid md:grid-cols-3 gap-[20px]">
                  <div className="p-[20px] rounded-[14px] bg-[#F8FAFC] border border-[#E2E8F0]">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#64748B] mb-[6px]">
                      One-Time Franchise Fee
                    </p>
                    <p className="text-[26px] font-extrabold text-[#0F172A] mb-[8px]">₦1,000,000</p>
                    <p className="text-[13.5px] text-[#475569] leading-[1.6]">
                      Covers centre setup, curriculum licensing, onboarding support, and training
                      for your school&apos;s designated teachers.
                    </p>
                  </div>

                  <div className="p-[20px] rounded-[14px] bg-[#F8FAFC] border border-[#E2E8F0]">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#64748B] mb-[6px]">
                      Revenue &amp; Royalty
                    </p>
                    <p className="text-[22px] font-extrabold text-[#0F172A] mb-[8px]">
                      100% Collected · 20% Royalty
                    </p>
                    <p className="text-[13.5px] text-[#475569] leading-[1.6]">
                      Your school collects 100% of student fees and remits a 20% royalty to
                      TechnoXian, plus <strong>₦3,000 per student/term</strong> for portal access,
                      examinations, and official certification.
                    </p>
                  </div>

                  <div className="p-[20px] rounded-[14px] bg-[#F8FAFC] border border-[#E2E8F0]">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#64748B] mb-[6px]">
                      Quality Control
                    </p>
                    <p className="text-[22px] font-extrabold text-[#0F172A] mb-[8px]">
                      Annual Audits &amp; Syllabus
                    </p>
                    <p className="text-[13.5px] text-[#475569] leading-[1.6]">
                      TechnoXian continuously oversees syllabus updates, standardized examinations,
                      certification issuance, and annual quality audits.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 4. INTERACTIVE PROJECTED MONTHLY REVENUE CALCULATOR & TABLE */}
        <section id="revenue-calculator" className="py-[72px] bg-white">
          <div className="max-w-[1180px] mx-auto px-[20px] sm:px-[28px]">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-[20px] mb-[36px]">
              <div className="max-w-[680px]">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#007A41] mb-[8px]">
                  Projected Monthly &amp; Annual Earnings
                </p>
                <h2 className="text-[28px] sm:text-[34px] font-extrabold text-[#0F172A] mb-[10px]">
                  School Revenue Calculator &amp; Hub Model Illustration
                </h2>
                <p className="text-[15px] text-[#475569]">
                  Model your school&apos;s projected earnings based on student enrolment and monthly
                  fee (excluding minor Paystack transaction charges).
                </p>
              </div>

              {/* Model Toggle */}
              <div
                className="inline-flex p-[4px] rounded-[12px] bg-[#F1F5F9] border border-[#E2E8F0] self-start"
                role="tablist"
                aria-label="Select partnership model for revenue calculation"
              >
                <button
                  id="tc-calc-tab-hub"
                  type="button"
                  role="tab"
                  aria-selected={calcModel === 'hub'}
                  onClick={() => setCalcModel('hub')}
                  className={`px-[16px] py-[9px] rounded-[9px] text-[13px] font-bold transition-colors cursor-pointer ${
                    calcModel === 'hub'
                      ? 'bg-[#00A859] text-white shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  Hub Model (25% Share)
                </button>
                <button
                  id="tc-calc-tab-franchise"
                  type="button"
                  role="tab"
                  aria-selected={calcModel === 'franchise'}
                  onClick={() => setCalcModel('franchise')}
                  className={`px-[16px] py-[9px] rounded-[9px] text-[13px] font-bold transition-colors cursor-pointer ${
                    calcModel === 'franchise'
                      ? 'bg-[#0F172A] text-white shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  Franchise Model
                </button>
              </div>
            </div>

            {/* Interactive Estimator Panel */}
            <div className="rounded-[20px] bg-[#F8FAFC] border border-[#E2E8F0] p-[24px] sm:p-[32px] mb-[32px]">
              <div className="grid lg:grid-cols-12 gap-[28px] items-center">
                <div className="lg:col-span-5 space-y-[22px]">
                  <div>
                    <div className="flex items-center justify-between mb-[8px]">
                      <label
                        htmlFor="tc-students-slider"
                        className="text-[14px] font-bold text-[#0F172A]"
                      >
                        Active Enrolled Students
                      </label>
                      <span className="text-[18px] font-extrabold text-[#007A41]">
                        {students} students
                      </span>
                    </div>
                    <input
                      id="tc-students-slider"
                      type="range"
                      min={25}
                      max={100}
                      step={5}
                      value={students}
                      onChange={(e) => setStudents(Number(e.target.value))}
                      className="w-full accent-[#00A859] cursor-pointer"
                    />
                    <div className="flex flex-wrap gap-[8px] mt-[10px]">
                      {[
                        { count: 25, label: '25 Minimum' },
                        { count: 40, label: '40 Target' },
                        { count: 60, label: '60 Scale' },
                        { count: 80, label: '80 Multi-Hall' },
                      ].map((preset) => (
                        <button
                          key={preset.count}
                          id={`tc-preset-${preset.count}`}
                          type="button"
                          onClick={() => setStudents(preset.count)}
                          className={`px-[12px] py-[6px] rounded-[8px] text-[12px] font-bold border transition-colors cursor-pointer ${
                            students === preset.count
                              ? 'bg-[#0F172A] text-white border-[#0F172A]'
                              : 'bg-white text-[#475569] border-[#CBD5E1] hover:border-[#00A859]'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-[8px]">
                      <label
                        htmlFor="tc-fee-slider"
                        className="text-[14px] font-bold text-[#0F172A]"
                      >
                        Average Monthly Fee / Student
                      </label>
                      <span className="text-[16px] font-extrabold text-[#0F172A]">
                        {formatNaira(monthlyFee)}
                      </span>
                    </div>
                    <input
                      id="tc-fee-slider"
                      type="range"
                      min={25000}
                      max={60000}
                      step={2500}
                      value={monthlyFee}
                      onChange={(e) => setMonthlyFee(Number(e.target.value))}
                      className="w-full accent-[#00A859] cursor-pointer"
                    />
                    <p className="text-[12px] text-[#64748B] mt-[6px]">
                      Conservative proposal benchmark: <strong>₦35,000</strong> per student / month.
                    </p>
                  </div>
                </div>

                {/* Live Result Readout */}
                <div className="lg:col-span-7 grid sm:grid-cols-2 gap-[16px]">
                  <div className="p-[20px] rounded-[14px] bg-white border border-[#E2E8F0]">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#64748B] mb-[6px]">
                      Gross Monthly Revenue
                    </p>
                    <p className="text-[28px] font-extrabold text-[#0F172A]">
                      {formatNaira(grossMonthly)}
                    </p>
                    <p className="text-[12px] text-[#64748B] mt-[4px]">
                      {students} students × {formatNaira(monthlyFee)} / month
                    </p>
                  </div>

                  <div className="p-[20px] rounded-[14px] bg-[#ECFDF5] border border-[#A7F3D0]">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#065F46] mb-[6px]">
                      {calcModel === 'hub'
                        ? 'Host School Monthly Share (25%)'
                        : 'School Net Monthly (After 20% Royalty & Portal)'}
                    </p>
                    <p className="text-[28px] font-extrabold text-[#007A41]">
                      {formatNaira(calcModel === 'hub' ? hubSchoolMonthly : franchiseSchoolNetMonthly)}
                    </p>
                    <p className="text-[12px] text-[#065F46] mt-[4px]">
                      {calcModel === 'hub'
                        ? `Incl. ~${formatNaira(hubCoordinatorStipend)}/mo recommended Coordinator stipend (10%)`
                        : 'Before internal teacher salaries & one-time ₦1M setup fee'}
                    </p>
                  </div>

                  <div className="p-[20px] rounded-[14px] bg-[#0F172A] text-white">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#94A3B8] mb-[6px]">
                      12-Month Projected School Revenue
                    </p>
                    <p className="text-[28px] font-extrabold text-[#34D399]">
                      {formatNaira(calcModel === 'hub' ? hubSchoolAnnual : franchiseSchoolNetAnnual)}
                    </p>
                    <p className="text-[12px] text-[#CBD5E1] mt-[4px]">
                      Across after-school clubs, Saturday &amp; holiday bootcamps
                    </p>
                  </div>

                  <div className="p-[20px] rounded-[14px] bg-white border border-[#E2E8F0]">
                    <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#64748B] mb-[6px]">
                      {calcModel === 'hub'
                        ? 'TechnoXian Operational Share (75%)'
                        : 'TechnoXian Royalty + Portal Fee'}
                    </p>
                    <p className="text-[28px] font-extrabold text-[#0F172A]">
                      {formatNaira(
                        calcModel === 'hub'
                          ? hubTxMonthly
                          : franchiseRoyaltyMonthly + franchisePortalMonthlyAvg
                      )}
                    </p>
                    <p className="text-[12px] text-[#64748B] mt-[4px]">
                      {calcModel === 'hub'
                        ? 'Covers payroll, kits, marketing, data, diesel & QA'
                        : `20% royalty (${formatNaira(franchiseRoyaltyMonthly)}/mo) + ${formatNaira(franchisePortalPerTerm)}/term portal`}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Conservative Hub Model Reference Table */}
            <div className="rounded-[18px] border border-[#E2E8F0] overflow-hidden bg-white shadow-sm">
              <div className="px-[24px] py-[18px] bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-[8px]">
                <h3 className="text-[17px] font-bold text-[#0F172A]">
                  Hub Model Reference Table (At ₦35,000 / student / month)
                </h3>
                <span className="text-[12px] font-semibold text-[#64748B]">
                  Zero CapEx · Excludes minor Paystack transaction charges
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white border-b border-[#E2E8F0] text-[12px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
                      <th className="px-[24px] py-[14px]">Enrolment Tier</th>
                      <th className="px-[24px] py-[14px]">Gross Monthly Revenue</th>
                      <th className="px-[24px] py-[14px]">Host School Share (25%)</th>
                      <th className="px-[24px] py-[14px]">TechnoXian Share (75%)</th>
                      <th className="px-[24px] py-[14px]">12-Month School Potential</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0] text-[14px]">
                    {HUB_REVENUE_TIERS.map((row) => {
                      const gross = row.students * row.fee;
                      const school = gross * 0.25;
                      const tx = gross * 0.75;
                      const annualSchool = school * 12;
                      return (
                        <tr
                          key={row.tier}
                          className={row.highlight ? 'bg-[#ECFDF5]/70' : 'hover:bg-[#F8FAFC]'}
                        >
                          <td className="px-[24px] py-[16px] font-bold text-[#0F172A]">
                            {row.tier}
                          </td>
                          <td className="px-[24px] py-[16px] font-semibold text-[#334155]">
                            {formatNaira(gross)}
                          </td>
                          <td className="px-[24px] py-[16px] font-extrabold text-[#007A41]">
                            {formatNaira(school)} / month
                          </td>
                          <td className="px-[24px] py-[16px] font-semibold text-[#334155]">
                            {formatNaira(tx)} / month
                          </td>
                          <td className="px-[24px] py-[16px] font-bold text-[#0F172A]">
                            {formatNaira(annualSchool)} / year
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="px-[24px] py-[16px] bg-[#ECFDF5] border-t border-[#D1FAE5] flex items-center gap-[12px]">
                <Wallet size={20} className="text-[#007A41] shrink-0" />
                <p className="text-[14px] text-[#065F46]">
                  Over a 12-month cycle (clubs + holiday bootcamps), a steady cohort of{' '}
                  <strong>40 students</strong> can generate over{' '}
                  <strong>₦4.2 million annually</strong> in additional, zero-CapEx revenue for your
                  school.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. OPERATING STRUCTURE, GOVERNANCE & STANDARDS */}
        <section className="py-[72px] bg-[#F8FAFC] border-y border-[#E2E8F0]">
          <div className="max-w-[1180px] mx-auto px-[20px] sm:px-[28px]">
            <div className="max-w-[740px] mb-[40px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#007A41] mb-[8px]">
                Built for Institutional Trust
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-extrabold text-[#0F172A] mb-[12px]">
                Operating Structure, Governance &amp; Safeguarding
              </h2>
              <p className="text-[15px] text-[#475569]">
                Every TechnoXian School Tech Centre runs on clear operational roles, strict child
                safeguarding protocols, asset accountability, and 100% cashless Paystack auditing.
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

        {/* 6. PARTNER SCHOOL SPOTLIGHT (JAYPECSTAR ACADEMY) */}
        <section id="partner-spotlight" className="py-[72px] bg-white">
          <div className="max-w-[1180px] mx-auto px-[20px] sm:px-[28px]">
            <div className="max-w-[740px] mb-[32px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#007A41] mb-[8px]">
                Partner School Network
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-extrabold text-[#0F172A] mb-[10px]">
                Featured Co-Branded Partner Tech Centre
              </h2>
              <p className="text-[15px] text-[#475569]">
                Forward-thinking schools across Nigeria are partnering with TechnoXian to become
                technology-forward hubs in their communities.
              </p>
            </div>

            {PARTNER_TECH_CENTRES.map((centre) => (
              <div
                key={centre.centreCode}
                className="rounded-[20px] bg-[#F8FAFC] border border-[#E2E8F0] p-[28px] sm:p-[36px] grid lg:grid-cols-12 gap-[28px] items-center"
              >
                <div className="lg:col-span-8 space-y-[14px]">
                  <div className="flex flex-wrap items-center gap-[10px]">
                    <span className="inline-flex items-center gap-[6px] px-[12px] py-[4px] rounded-[8px] bg-[#ECFDF5] text-[#007A41] text-[12px] font-bold">
                      <MapPin size={14} />
                      {centre.location}
                    </span>
                    <span className="px-[12px] py-[4px] rounded-[8px] bg-[#0F172A] text-white text-[12px] font-bold">
                      {centre.centreCode}
                    </span>
                  </div>

                  <h3 className="text-[24px] sm:text-[28px] font-extrabold text-[#0F172A]">
                    {centre.designation}
                  </h3>

                  <p className="text-[15px] text-[#475569] leading-[1.68]">{centre.description}</p>

                  <div className="flex flex-wrap gap-[8px] pt-[4px]">
                    {centre.programs.map((prog) => (
                      <span
                        key={prog}
                        className="px-[12px] py-[6px] rounded-[8px] bg-white border border-[#CBD5E1] text-[12.5px] font-semibold text-[#334155]"
                      >
                        {prog}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 lg:border-l lg:border-[#E2E8F0] lg:pl-[28px] space-y-[14px]">
                  <p className="text-[14px] font-bold text-[#0F172A]">
                    Want your school to join our partner network?
                  </p>
                  <p className="text-[13.5px] text-[#475569]">
                    We are onboarding partner schools across Abuja, Lagos, and nationwide for
                    after-school clubs, Saturday bootcamps, and holiday camps.
                  </p>
                  <Link
                    id="tc-partner-spotlight-cta"
                    to="/tech-centre-form"
                    className="inline-flex items-center justify-center gap-[8px] w-full px-[20px] py-[13px] rounded-[10px] bg-[#00A859] hover:bg-[#007A41] text-white font-bold text-[14px] transition-colors"
                  >
                    Partner Your School
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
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
                  Schedule a 20-Minute Facility Walkthrough &amp; Review Meeting
                </h2>
                <p className="text-[15px] text-[#CBD5E1] max-w-[660px] leading-[1.68]">
                  Share your school&apos;s campus details and preferred partnership model. Our team
                  will arrange a brief 20-minute facility walkthrough to review classroom capacity,
                  co-branding setup, and your launch timeline.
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
                    href="mailto:info@technoxiannigeria.ng"
                    className="inline-flex items-center gap-[8px] text-[#CBD5E1] hover:text-white"
                  >
                    <Mail size={16} className="text-[#34D399]" />
                    info@technoxiannigeria.ng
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
                  Book Facility Walkthrough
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
