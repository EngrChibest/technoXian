import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Clock,
  Cpu,
  ExternalLink,
  Gift,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Megaphone,
  Users,
  Wrench,
} from 'lucide-react';
import ModernPageLayout from '../layouts/ModernPageLayout';
import corporateHeroImg from '../assets/images/section/coporate/corporate-hero.png';
import corporateServiceImg from '../assets/images/section/coporate/service.png';

const CORPORATE_BENEFITS = [
  {
    icon: Users,
    title: 'Employee Engagement',
    detail: 'Cross-functional employee teams collaborate, build autonomous bots, and compete together.',
  },
  {
    icon: Megaphone,
    title: 'Global Brand Promotion',
    detail: 'Elevate your brand from local visibility to an international technology stage across 60+ countries.',
  },
  {
    icon: Award,
    title: 'Brand Recognition',
    detail: 'Position your organization as an innovation and STEM leader among global engineering peers.',
  },
  {
    icon: Globe2,
    title: 'Executive & Industry Networking',
    detail: 'Connect with tech leaders, educators, and engineering organizations worldwide.',
  },
  {
    icon: GraduationCap,
    title: 'Free Practical Training',
    detail: 'Interactive live online sessions on robotics, coding, and embedded systems for team members.',
  },
  {
    icon: Clock,
    title: 'Flexible Corporate Scheduling',
    detail: 'Daytime, evening, and weekend workshop windows tailored around busy work calendars.',
  },
  {
    icon: Cpu,
    title: '10 Annual Tech Workshops',
    detail: 'Access up to 10 advanced technology workshops per year covering AI, IoT, and automation.',
  },
  {
    icon: Wrench,
    title: 'Guided Project Delivery',
    detail: 'Build real engineering prototypes with expert mentor troubleshooting from concept to demo.',
  },
  {
    icon: Gift,
    title: 'Official Membership Kit',
    detail: 'Every registered club member receives an official TechnoXian T-shirt and branded welcome kit.',
  },
];

const CORPORATE_TRACKS = [
  {
    badge: 'Employee Innovation · 10+ Members',
    title: 'Corporate RoboClub Team',
    summary:
      'Form an official company robotics club with a dedicated Corporate Liaison and Team Captain, competing in national and global WRC challenges.',
    highlight: false,
    points: [
      'Minimum 10 employees registered under your official company banner',
      'Live online robotics & AI workshops scheduled for working professionals',
      'Official international RoboClub ranking & competition entry pathway',
      'Branded TechnoXian membership kits & verified participation certificates',
    ],
    ctaLabel: 'Register Corporate Club',
  },
  {
    badge: 'CSR & Community STEM Impact',
    title: 'Corporate STEM Hub Sponsorship',
    summary:
      'Sponsor under-served schools, community RoboClubs, or student scholarships with transparent Paystack reporting and co-branded impact recognition.',
    highlight: true,
    points: [
      'Adopt a school cohort or co-sponsor a community TechnoXian Tech Centre',
      'Full brand visibility at National Qualifiers, Campus Demo Days & WRC',
      '100% cashless Paystack accountability & measurable student impact reports',
      'Employee volunteer & mentorship opportunities across Abuja & nationwide',
    ],
    ctaLabel: 'Sponsor Community STEM',
  },
];

export default function Corporate() {
  return (
    <ModernPageLayout
      title="Corporate RoboClub & STEM CSR Partnerships | TechnoXian Nigeria"
      description="Launch a Corporate RoboClub for employee engagement or sponsor measurable STEM impact in Nigerian schools with TechnoXian Nigeria."
    >
      {/* 1. EXECUTIVE HERO */}
      <section className="w-full bg-gradient-to-b from-[#F2FBF6] via-white to-white border-b border-slate-200/80 py-14 lg:py-20">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
                Organizations · Employee Innovation &amp; CSR
              </p>
              <h1 className="text-[36px] sm:text-[46px] lg:text-[54px] font-extrabold text-[#0B1220] leading-[1.06] tracking-[-0.03em]">
                Corporate RoboClub &amp;{' '}
                <span className="text-[#00A859]">High-Impact STEM Sponsorships.</span>
              </h1>
              <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.68] max-w-[610px]">
                Energize your workforce through hands-on robotics engineering or champion Nigeria&apos;s
                next generation of innovators through transparent, measurable corporate STEM
                sponsorships.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  id="corp-hero-register"
                  to="/corporate-form"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white font-extrabold text-[14.5px] shadow-sm transition-colors"
                >
                  <span>Register Your Organization</span>
                  <ArrowRight size={17} />
                </Link>
                <a
                  href="#corporate-tracks"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0B1220] font-bold text-[14.5px] transition-colors"
                >
                  Explore Partnership Tracks
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-[0_28px_70px_-24px_rgba(11,18,32,0.22)] bg-[#0B1220]">
                <img
                  src={corporateHeroImg}
                  alt="Corporate robotics team collaborating at TechnoXian"
                  fetchPriority="high"
                  className="w-full h-[320px] sm:h-[430px] object-cover block"
                />
                <div className="bg-[#0B1220] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[13.5px] font-semibold">
                    <Building2 size={16} className="text-[#14C870] shrink-0" />
                    <span>Minimum 10 Members · Dedicated Liaison &amp; Team Captain</span>
                  </div>
                  <a
                    href="https://www.technoxian.com/corporate-roboclub/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] font-extrabold text-[#14C870] hover:text-white"
                  >
                    <span>Global Overview</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL STORY SPLIT */}
      <section className="w-full bg-white py-20 lg:py-24 border-b border-slate-200/80">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
                <img
                  src={corporateServiceImg}
                  alt="Engineers building collaborative robotics projects"
                  className="w-full h-[340px] sm:h-[420px] object-cover block"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
                Build Together · Win Together
              </p>
              <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220] leading-tight">
                Let&apos;s Build Robots Together on a Global Stage
              </h2>
              <p className="text-[15.5px] text-slate-600 leading-[1.72]">
                TechnoXian unites innovators across academia and industry to compete in international
                technology championships under the guidance of experienced research and engineering
                mentors.
              </p>
              <p className="text-[15.5px] text-slate-600 leading-[1.72]">
                Any corporate organization, tech company, bank, energy firm, or public agency can
                register a <strong>TX Corporate RoboClub</strong> with a minimum of 10 members—or
                sponsor youth robotics cohorts across Nigeria with complete transparency.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/corporate-form"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1220] hover:bg-[#00A859] text-white font-bold text-[14px] transition-colors"
                >
                  <span>Start Corporate Registration</span>
                  <ArrowRight size={15} />
                </Link>
                <a
                  href="https://www.technoxian.com/corporate-roboclub/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-slate-300 hover:border-[#00A859] text-[#0B1220] font-bold text-[14px] transition-colors"
                >
                  <span>International Guidelines</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 9 CORPORATE BENEFITS */}
      <section className="w-full bg-[#F4F9F6] py-20 lg:py-24 border-b border-slate-200/80">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-[740px]">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41] mb-2.5">
              Membership Value
            </p>
            <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220]">
              Nine Strategic Benefits for Your Team &amp; Brand
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORPORATE_BENEFITS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.38, delay: idx * 0.04 }}
                  className="p-7 rounded-2xl bg-white border border-slate-200/90 hover:border-[#00A859]/45 transition-colors space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#ECFDF5] text-[#007A41] flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-[18px] font-extrabold text-[#0B1220]">{item.title}</h3>
                  <p className="text-[14px] text-slate-600 leading-relaxed">{item.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. REAL CORPORATE ENGAGEMENT TRACKS (REPLACES LEGACY PLACEHOLDER) */}
      <section id="corporate-tracks" className="w-full bg-white py-20 lg:py-24">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-[740px]">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41] mb-2.5">
              Partnership Tracks
            </p>
            <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220]">
              Tailored Corporate Plans Built Around Your Goals
            </h2>
            <p className="text-[15.5px] text-slate-600 mt-3 leading-relaxed">
              Submit your organization&apos;s profile to receive a custom Corporate RoboClub or CSR
              sponsorship schedule from our Abuja partnerships desk.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {CORPORATE_TRACKS.map((track) => (
              <div
                key={track.title}
                className={`rounded-3xl p-8 sm:p-10 flex flex-col justify-between space-y-7 ${
                  track.highlight
                    ? 'bg-[#0B1220] text-white shadow-xl border-2 border-[#00A859]'
                    : 'bg-[#F8FAFC] text-[#0B1220] border border-slate-200/90'
                }`}
              >
                <div className="space-y-5">
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-[11.5px] font-extrabold uppercase tracking-wider ${
                      track.highlight
                        ? 'bg-[#00A859] text-white'
                        : 'bg-[#ECFDF5] text-[#007A41]'
                    }`}
                  >
                    {track.badge}
                  </span>
                  <h3
                    className={`text-[26px] font-extrabold ${
                      track.highlight ? 'text-white' : 'text-[#0B1220]'
                    }`}
                  >
                    {track.title}
                  </h3>
                  <p
                    className={`text-[15px] leading-relaxed ${
                      track.highlight ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {track.summary}
                  </p>
                  <ul className="space-y-3 pt-3 border-t border-current/10 list-none">
                    {track.points.map((pt) => (
                      <li
                        key={pt}
                        className={`flex items-start gap-2.5 text-[14px] ${
                          track.highlight ? 'text-slate-200' : 'text-slate-700'
                        }`}
                      >
                        <CheckCircle2 size={16} className="text-[#00A859] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/corporate-form"
                  className={`inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full font-extrabold text-[14.5px] transition-colors ${
                    track.highlight
                      ? 'bg-[#00A859] hover:bg-[#11B96A] text-white'
                      : 'bg-[#0B1220] hover:bg-[#00A859] text-white'
                  }`}
                >
                  <HeartHandshake size={16} />
                  <span>{track.ctaLabel}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ModernPageLayout>
  );
}