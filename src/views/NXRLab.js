import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Cpu,
  FlaskConical,
  GraduationCap,
  Layers,
  Play,
  ShieldCheck,
  Sparkles,
  Trophy,
  Wrench,
  X,
} from 'lucide-react';
import ModernPageLayout from '../layouts/ModernPageLayout';
import nxrHeroImg from '../assets/images/section/nxrlab/nxr-hero.png';
import option1Img from '../assets/images/section/nxrlab/option-1.png';
import option2Img from '../assets/images/section/nxrlab/option-2.png';
import labClassVideo from '../assets/images/section/nxrlab/nxr-lab-class.mp4';
import labOpeningVideo from '../assets/images/section/nxrlab/nxr-lab-opening.mp4';
import labHackathonVideo from '../assets/images/section/nxrlab/competition.mp4';

const LAB_VIDEOS = [
  {
    id: 'features',
    title: 'NxR & AI Robotics Lab Features',
    caption: 'Inside the six specialized hardware, automation, and AI workstations.',
    src: labClassVideo,
  },
  {
    id: 'opening',
    title: 'Campus Lab Opening Ceremony',
    caption: 'Turnkey installation, co-branding, and institutional commissioning.',
    src: labOpeningVideo,
  },
  {
    id: 'hackathon',
    title: 'Robotics & AI Project Hackathon',
    caption: 'Students prototyping and testing real autonomous systems on campus.',
    src: labHackathonVideo,
  },
];

const SIX_BAYS = [
  { name: 'Instrumentation Section', detail: 'Sensors, oscilloscopes, multimeters & circuit diagnostics.' },
  { name: 'Mechanical Section', detail: 'Chassis fabrication, torque assemblies, gears & structural tooling.' },
  { name: 'Robotics Section', detail: 'Microcontrollers, actuators, autonomous drive kits & bot arenas.' },
  { name: 'Software & AI Section', detail: 'Embedded C/Python programming, vision & applied machine learning.' },
  { name: 'UAV & Drone Section', detail: 'Quadcopter assembly, aerodynamics, flight controllers & safety.' },
  { name: '3D Printing Section', detail: 'CAD modelling, rapid prototyping & custom mechanical part printing.' },
];

const COMPARISON_ROWS = [
  { feature: 'Instrumentation Section', zeroInception: true, membership: true },
  { feature: 'Mechanical Section', zeroInception: true, membership: true },
  { feature: 'Robotics Section', zeroInception: true, membership: true },
  { feature: 'Software & AI Section', zeroInception: true, membership: true },
  { feature: 'UAV & Drone Section', zeroInception: true, membership: true },
  { feature: '3D Printing Section', zeroInception: true, membership: true },
  { feature: 'Project-Based Curriculum Manuals', zeroInception: true, membership: false },
  { feature: 'Individual Student Hardware Kits', zeroInception: true, membership: false },
  { feature: 'Weekly In-House Certified Training', zeroInception: true, membership: true },
  { feature: 'AICRA Level Certification (O / A / B)', zeroInception: true, membership: true },
  { feature: 'International WRC Competition Prep', zeroInception: true, membership: true },
  { feature: 'Faculty Train-The-Trainer (TTT) Included', zeroInception: true, membership: false },
];

const LAB_BENEFITS = [
  {
    icon: FlaskConical,
    title: 'Next-Gen Robotics & AI Lab',
    detail: 'Blends student creativity and engineering rigor directly into STEM curricula.',
  },
  {
    icon: Award,
    title: '3-Year AICRA Certification',
    detail: 'Progressive O-Level, A-Level, and B-Level credentials recognizing verified engineering mastery.',
  },
  {
    icon: Trophy,
    title: 'Global Competition Readiness',
    detail: 'Direct mentorship preparing institutional teams to represent your campus at WRC.',
  },
  {
    icon: GraduationCap,
    title: 'Certified Campus Trainers',
    detail: 'Weekly 2-hour in-house sessions (45–64 hrs/academic year) delivered by certified engineers.',
  },
  {
    icon: Cpu,
    title: 'eDC – IIT Delhi & AICRA Modules',
    detail: 'Comprehensive project manuals and R&D-backed e-learning modules developed by robotics engineers.',
  },
  {
    icon: Sparkles,
    title: '20+ Specialized Workshops',
    detail: 'Optional 8–16 hr workshops across AI, Augmented Reality, IoT, Big Data, and Automation.',
  },
];

export default function NXRLab() {
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const currentVideo = LAB_VIDEOS[activeVideoIdx];

  return (
    <ModernPageLayout
      title="NXR Innovation Laboratory — AICRA Robotics, AI, IoT & UAV Labs | TechnoXian Nigeria"
      description="Equip your secondary school, polytechnic, or university in Nigeria with an AICRA-certified NXR Innovation Lab powered by Abira Automation across 6 specialized engineering bays."
    >
      {/* 1. INSTITUTIONAL ENGINEERING HERO */}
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
                Powered by Abira Automation · AICRA Certified
              </p>
              <h1 className="text-[36px] sm:text-[46px] lg:text-[54px] font-extrabold text-[#0B1220] leading-[1.06] tracking-[-0.03em]">
                Turnkey <span className="text-[#00A859]">NXR Robotics &amp; AI</span> Innovation
                Laboratories.
              </h1>
              <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.68] max-w-[620px]">
                Built for secondary schools, polytechnics, universities, and training centres across
                Nigeria. Equip your campus with six specialized engineering bays—Robotics,
                Instrumentation, Mechanical, Software/AI, UAV Drones, and 3D Printing—backed by
                certified trainers and Faculty Train-The-Trainer (TTT) programmes.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  id="nxr-hero-request"
                  to="/nxr-lab-form"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white font-extrabold text-[14.5px] shadow-sm transition-colors"
                >
                  <span>Request Lab Setup Proposal</span>
                  <ArrowRight size={17} />
                </Link>
                <a
                  href="#lab-models"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0B1220] font-bold text-[14.5px] transition-colors"
                >
                  Compare Deployment Options
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-5 border-t border-slate-200/80 max-w-[540px]">
                <div>
                  <p className="text-[22px] font-extrabold text-[#0B1220]">6 Bays</p>
                  <p className="text-[12.5px] font-medium text-slate-500">Full Engineering Stack</p>
                </div>
                <div>
                  <p className="text-[22px] font-extrabold text-[#007A41]">45–64 hrs</p>
                  <p className="text-[12.5px] font-medium text-slate-500">Annual Campus Training</p>
                </div>
                <div>
                  <p className="text-[22px] font-extrabold text-[#0B1220]">O · A · B</p>
                  <p className="text-[12.5px] font-medium text-slate-500">AICRA Level Certs</p>
                </div>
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
                  src={nxrHeroImg}
                  alt="TechnoXian NXR Innovation Laboratory equipped with robotics and AI stations"
                  fetchPriority="high"
                  className="w-full h-[320px] sm:h-[440px] object-cover block"
                />
                <div className="bg-[#0B1220] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[13.5px] font-semibold">
                    <Wrench size={16} className="text-[#14C870] shrink-0" />
                    <span>Official Nigerian Representative of Abira Automation</span>
                  </div>
                  <Link
                    to="/tech-centre"
                    className="text-[13px] font-extrabold text-[#14C870] hover:text-white transition-colors"
                  >
                    Zero-CapEx School Hub &rarr;
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SIX SPECIALIZED LAB BAYS */}
      <section className="w-full bg-white py-20 lg:py-24 border-b border-slate-200/80">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-[740px]">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41] mb-2.5">
              Inside Every NXR Lab
            </p>
            <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220]">
              Six Integrated Technology &amp; Engineering Sections
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SIX_BAYS.map((bay, idx) => (
              <motion.div
                key={bay.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="p-7 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 hover:border-[#00A859]/45 transition-colors space-y-2.5"
              >
                <span className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#007A41]">
                  Section 0{idx + 1}
                </span>
                <h3 className="text-[19px] font-extrabold text-[#0B1220]">{bay.name}</h3>
                <p className="text-[14px] text-slate-600 leading-relaxed">{bay.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE 3-VIDEO LAB CINEMA SHOWCASE */}
      <section className="w-full bg-[#0B1220] text-white py-20 lg:py-24">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[700px]">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#14C870] mb-2.5">
                See the Lab in Action
              </p>
              <h2 className="text-[32px] sm:text-[40px] font-extrabold text-white">
                Next Generation Robotics &amp; AI Laboratory Showcase
              </h2>
            </div>
            <p className="text-[15px] text-slate-300 max-w-[440px]">
              Switch between lab features, an institutional commissioning ceremony, and student
              hackathon footage.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-3">
              {LAB_VIDEOS.map((vid, idx) => {
                const active = idx === activeVideoIdx;
                return (
                  <button
                    key={vid.id}
                    id={`nxr-video-tab-${vid.id}`}
                    type="button"
                    onClick={() => setActiveVideoIdx(idx)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#00A859]/15 border-[#00A859] text-white'
                        : 'bg-white/[0.04] border-white/10 text-slate-300 hover:bg-white/[0.08]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                          active ? 'bg-[#00A859] text-white' : 'bg-white/10 text-[#14C870]'
                        }`}
                      >
                        <Play size={14} className="fill-current ml-0.5" />
                      </span>
                      <div>
                        <p className="text-[15px] font-extrabold text-white">{vid.title}</p>
                        <p className="text-[12.5px] text-slate-400 mt-0.5 leading-snug">
                          {vid.caption}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentVideo.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-3xl overflow-hidden border border-white/15 bg-black shadow-2xl"
                >
                  <video
                    src={currentVideo.src}
                    controls
                    playsInline
                    className="w-full max-h-[500px] bg-black block"
                  />
                  <div className="px-6 py-4 bg-white/[0.05] border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[15px] font-bold text-white">{currentVideo.title}</p>
                    <span className="text-[12.5px] text-slate-400">{currentVideo.caption}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TWO DEPLOYMENT OPTIONS + CAPABILITY MATRIX */}
      <section id="lab-models" className="w-full bg-[#F8FAFC] py-20 lg:py-24 border-b border-slate-200/80">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-[740px]">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41] mb-2.5">
              Flexible Institutional Deployment
            </p>
            <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220]">
              Institute Membership vs. Zero Inception Cost Models
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Option 1 */}
            <article className="rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-sm flex flex-col justify-between">
              <div>
                <img
                  src={option1Img}
                  alt="Institute Membership NXR Robotics Lab setup"
                  className="w-full h-[250px] object-cover block"
                />
                <div className="p-7 sm:p-9 space-y-4">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#007A41]">
                    Option 01 · Institute Membership
                  </p>
                  <h3 className="text-[24px] font-extrabold text-[#0B1220]">
                    Complete Lab Purchase &amp; Annual Academic Support
                  </h3>
                  <p className="text-[14.5px] text-slate-600 leading-relaxed">
                    Integrate Robotics &amp; AI as a core STEM subject or structured co-curricular
                    programme with full lab ownership, eDC–IIT Delhi &amp; AICRA study manuals,
                    weekly certified trainers, and optional 10-day Faculty TTT certification.
                  </p>
                  <ul className="space-y-2.5 pt-2 list-none text-[14px] text-slate-700">
                    {[
                      'Full 6-bay lab equipment setup with AMC & service support',
                      'Weekly 2-hr (45–64 hrs/year) certified in-house trainer visits',
                      'Progressive AICRA O / A / B-Level student certifications',
                      'Optional 10-day Faculty Train-The-Trainer (TTT) & WRC coaching',
                    ].map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <CheckCircle2 size={16} className="text-[#00A859] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-7 sm:px-9 pb-8">
                <Link
                  to="/nxr-lab-form"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1220] hover:bg-[#00A859] text-white font-bold text-[14px] transition-colors"
                >
                  <span>Request Option 1 Quote</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </article>

            {/* Option 2 */}
            <article className="rounded-3xl overflow-hidden bg-white border-2 border-[#00A859] shadow-md flex flex-col justify-between">
              <div>
                <img
                  src={option2Img}
                  alt="Zero Inception Cost NXR Robotics Lab setup"
                  className="w-full h-[250px] object-cover block"
                />
                <div className="p-7 sm:p-9 space-y-4">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#007A41]">
                    Option 02 · Zero Inception Cost (3-Year Structured Plan)
                  </p>
                  <h3 className="text-[24px] font-extrabold text-[#0B1220]">
                    Company-Equipped Lab With Annual Student Membership
                  </h3>
                  <p className="text-[14.5px] text-slate-600 leading-relaxed">
                    Launch an advanced 6-bay Robotics &amp; AI Lab without upfront hardware
                    procurement—spread smoothly across an institutional membership structure with
                    level-based project manuals, seminars, and year-round faculty support.
                  </p>
                  <ul className="space-y-2.5 pt-2 list-none text-[14px] text-slate-700">
                    {[
                      'Advanced 6-section robotics laboratory equipped by TechnoXian / Abira',
                      'Individual project manuals & level-based robotics kits included',
                      'Weekly 2-hr certified in-house training + 2 free online seminars/year',
                      'Year-round online & telephone faculty support + AICRA exams',
                    ].map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <CheckCircle2 size={16} className="text-[#00A859] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-7 sm:px-9 pb-8">
                <Link
                  to="/nxr-lab-form"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white font-extrabold text-[14px] transition-colors"
                >
                  <span>Request Option 2 Proposal</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          </div>

          {/* Clean Comparison Matrix */}
          <div className="rounded-3xl bg-white border border-slate-200/90 overflow-hidden shadow-xs">
            <div className="px-6 sm:px-8 py-5 bg-[#0B1220] text-white flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-[19px] font-extrabold text-white">
                  Capability Comparison Matrix
                </h3>
                <p className="text-[13px] text-slate-300">
                  Compare included bays, kits, curriculum, and training across both options.
                </p>
              </div>
              <Link
                to="/nxr-lab-form"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#00A859] hover:bg-[#11B96A] text-white text-[13px] font-bold transition-colors"
              >
                <span>Request Custom Pricing</span>
                <ArrowRight size={14} />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F8FAFC] text-[12px] font-extrabold uppercase tracking-wider text-slate-500">
                    <th className="px-6 py-4">Lab Component / Feature</th>
                    <th className="px-6 py-4 text-center">Zero Inception Plan</th>
                    <th className="px-6 py-4 text-center">Institute Membership</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 text-[14px]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-[#F4F9F6]/60 transition-colors">
                      <td className="px-6 py-3.5 font-semibold text-[#0B1220]">{row.feature}</td>
                      <td className="px-6 py-3.5 text-center">
                        {row.zeroInception ? (
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#ECFDF5] text-[#007A41]">
                            <Check size={16} />
                          </span>
                        ) : (
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-100 text-slate-400">
                            <X size={15} />
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-3.5 text-center">
                        {row.membership ? (
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#ECFDF5] text-[#007A41]">
                            <Check size={16} />
                          </span>
                        ) : (
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-100 text-slate-400">
                            <X size={15} />
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LAB BENEFITS & DUAL CTA */}
      <section className="w-full bg-white py-20 lg:py-24">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LAB_BENEFITS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-7 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#ECFDF5] text-[#007A41] flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-[18px] font-extrabold text-[#0B1220]">{item.title}</h3>
                  <p className="text-[14px] text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              );
            })}
          </div>

          <div className="rounded-3xl bg-[#0B1220] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-[740px]">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#14C870]">
                Institutional Partnerships
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-extrabold text-white">
                Equip a Permanent NXR Lab — Or Launch a Zero-CapEx School Tech Centre
              </h2>
              <p className="text-[15px] text-slate-300">
                Our engineering team prepares custom BoQs and campus walkthroughs for schools,
                polytechnics, and universities nationwide.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/nxr-lab-form"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A859] hover:bg-[#11B96A] text-white font-extrabold text-[14.5px] transition-colors"
              >
                <span>Request NXR Lab Setup</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/tech-centre"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-[14px] transition-colors"
              >
                <Layers size={15} />
                <span>Explore School Tech Centres</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </ModernPageLayout>
  );
}