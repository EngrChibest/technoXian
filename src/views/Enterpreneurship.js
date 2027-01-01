import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  Cpu,
  FileSpreadsheet,
  Lightbulb,
  Mic2,
  Rocket,
  Trophy,
} from 'lucide-react';
import ModernPageLayout from '../layouts/ModernPageLayout';
import businessHeroImg from '../assets/images/section/business/contest-hero.png';
import pitchingImg from '../assets/images/section/business/pitching.jpg';
import awardImg from '../assets/images/section/business/award.jpg';

const INCUBATION_STAGES = [
  {
    step: '01',
    icon: Cpu,
    title: 'Build a Working Prototype',
    detail:
      'Turn an engineering, software, robotics, or AI idea into a functional market-ready prototype.',
  },
  {
    step: '02',
    icon: FileSpreadsheet,
    title: 'Write a Bankable Business Plan',
    detail:
      'Validate customer demand, unit economics, and go-to-market viability with mentor guidance.',
  },
  {
    step: '03',
    icon: Briefcase,
    title: 'Design Your Business Model Canvas',
    detail:
      'Map value propositions, channels, partnerships, and revenue streams clearly on one canvas.',
  },
  {
    step: '04',
    icon: Mic2,
    title: 'Deliver a Live Judges Elevator Pitch',
    detail:
      'Present your prototype and business case live before industry judges, investors, and partners.',
  },
];

export default function Enterpreneurship() {
  return (
    <ModernPageLayout
      title="Techno-Entrepreneurship & Youth Venture Pitch | TechnoXian Nigeria"
      description="Transform student prototypes into real technology ventures through TechnoXian Nigeria's Idea Pitch competition and Tech Enterprise Award."
    >
      {/* 1. VENTURE INCUBATOR HERO */}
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
                Techno-Entrepreneurship · From Lab Prototype to Venture
              </p>
              <h1 className="text-[36px] sm:text-[46px] lg:text-[54px] font-extrabold text-[#0B1220] leading-[1.06] tracking-[-0.03em]">
                Where Young Innovators Pitch{' '}
                <span className="text-[#00A859]">Market-Ready Tech Ventures.</span>
              </h1>
              <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.68] max-w-[620px]">
                Building technology is only half the journey. Techno-Entrepreneurship equips
                students and young builders to take working prototypes, craft bankable business
                plans, and pitch directly before panels of industry judges.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  id="ent-hero-contact"
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white font-extrabold text-[14.5px] shadow-sm transition-colors"
                >
                  <span>Inquire About Pitch Tracks</span>
                  <ArrowRight size={17} />
                </Link>
                <Link
                  to="/popup"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0B1220] font-bold text-[14.5px] transition-colors"
                >
                  Register Competition Team
                </Link>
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
                  src={businessHeroImg}
                  alt="Youth technology innovators pitching prototypes at TechnoXian"
                  fetchPriority="high"
                  className="w-full h-[320px] sm:h-[430px] object-cover block"
                />
                <div className="bg-[#0B1220] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[13.5px] font-semibold">
                    <Rocket size={16} className="text-[#14C870] shrink-0" />
                    <span>Idea Pitch · Business Model Canvas · Tech Enterprise Award</span>
                  </div>
                  <Link
                    to="/robotics-competition"
                    className="text-[13px] font-extrabold text-[#14C870] hover:text-white"
                  >
                    All WRC Arenas &rarr;
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. 4-STAGE PROTOTYPE-TO-PITCH ROADMAP */}
      <section className="w-full bg-[#0B1220] text-white py-20 lg:py-24">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-[740px]">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#14C870] mb-2.5">
              How Teams Compete
            </p>
            <h2 className="text-[32px] sm:text-[40px] font-extrabold text-white">
              Four Steps From Engineering Prototype to Winning Pitch
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INCUBATION_STAGES.map((stage) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.step}
                  className="p-7 rounded-2xl bg-white/[0.05] border border-white/10 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-[#00A859]/20 text-[#14C870] flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <span className="text-[24px] font-extrabold text-white/25">{stage.step}</span>
                  </div>
                  <h3 className="text-[18px] font-extrabold text-white">{stage.title}</h3>
                  <p className="text-[14px] text-slate-300 leading-relaxed">{stage.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. TWO FLAGSHIP VENTURE CONTESTS */}
      <section className="w-full bg-white py-20 lg:py-24 border-b border-slate-200/80">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Idea Pitch */}
          <div className="grid lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
                <img
                  src={pitchingImg}
                  alt="Student innovators delivering a live Idea Pitch to judges"
                  className="w-full h-[320px] sm:h-[400px] object-cover block"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
                <Lightbulb size={15} />
                <span>TX Contest · Track 01</span>
              </div>
              <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220]">
                Idea Pitch Challenge
              </h2>
              <p className="text-[15.5px] text-slate-600 leading-[1.74]">
                Competing teams build a working prototype of the technology they intend to take to
                market, draft a bankable business plan, prepare a Business Model Canvas, and deliver
                a crisp elevator pitch before a panel of industry judges. The team combining the
                strongest market-ready technology with a viable commercial plan wins the Idea Pitch.
              </p>
              <Link
                to="/popup"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white font-extrabold text-[14px] transition-colors"
              >
                <span>Register Your Pitch Team</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Tech Enterprise Award */}
          <div className="grid lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 space-y-5">
              <div className="inline-flex items-center gap-2 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
                <Award size={15} />
                <span>TX Contest · Track 02</span>
              </div>
              <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220]">
                Tech Enterprise Award
              </h2>
              <p className="text-[15.5px] text-slate-600 leading-[1.74]">
                The Tech Enterprise Award recognizes and celebrates the most impactful technology
                product designed by students or young builders and incubated within the TechnoXian
                ecosystem—spotlighting teams ready for real-world deployment, partnerships, and
                venture growth.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1220] hover:bg-[#00A859] text-white font-bold text-[14px] transition-colors"
              >
                <span>Nominate or Partner With Us</span>
                <ArrowRight size={15} />
              </Link>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
                <img
                  src={awardImg}
                  alt="Winners receiving the TechnoXian Tech Enterprise Award"
                  className="w-full h-[320px] sm:h-[400px] object-cover block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CTA BAND */}
      <section className="w-full bg-[#F4F9F6] py-16 lg:py-20">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-slate-200/90 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2 max-w-[700px]">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
                Have an Innovation Ready?
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-extrabold text-[#0B1220]">
                Speak With Our Innovation &amp; Competitions Desk
              </h2>
              <p className="text-[15px] text-slate-600">
                Whether you&apos;re a student team preparing a prototype or an organization interested
                in judging or sponsoring youth ventures, we&apos;d love to hear from you.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white font-extrabold text-[14.5px] transition-colors"
              >
                <span>Contact Us</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/robotics-competition"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0B1220] font-bold text-[14px] transition-colors"
              >
                <Trophy size={15} className="text-[#007A41]" />
                <span>Explore WRC</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </ModernPageLayout>
  );
}