import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Cpu,
  Globe2,
  Laptop,
  Newspaper,
  Radio,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import ModernPageLayout from '../layouts/ModernPageLayout';
import heroImg from '../assets/images/section/robo-club/robo-club-hero.png';
import virtualImg from '../assets/images/section/robo-club/robo-club-1.png';
import hybridImg from '../assets/images/section/robo-club/robo-club-2.png';

const DELIVERY_MODES = [
  {
    id: 'virtual',
    tag: 'Virtual Learning',
    title: 'Live Interactive Online Sessions',
    summary:
      'Join live instructor-led online classes exploring robotics, coding, sensors, and engineering principles—complete with real-time Q&A, study notes, and Portal CBT modules.',
    points: [
      'Live interactive video sessions with experienced TechnoXian mentors',
      'Curated study materials, build guides, and Learning Portal access',
      'Flexible participation from anywhere in Nigeria—no school team required',
    ],
    image: virtualImg,
    imageAlt: 'Student learning robotics in a live virtual TechnoXian RoboClub session',
  },
  {
    id: 'hybrid',
    tag: 'Hybrid Learning · Teams of 10+',
    title: 'Virtual Mentorship + Weekly In-Person Coaching',
    summary:
      'Designed for school, estate, or community clubs of 10 or more learners. Combine continuous online mentorship with a dedicated physical instructor session every week.',
    points: [
      'Weekly in-person hands-on build session with a TechnoXian mentor',
      'Minimum 10 learners (Primary, Secondary, Tertiary, or community group)',
      'Direct preparation for District, National & World Robotics Championship',
    ],
    image: hybridImg,
    imageAlt: 'Students collaborating with an in-person robotics mentor during a Hybrid RoboClub session',
  },
];

const CLUB_BENEFITS = [
  {
    icon: Globe2,
    title: 'Official TX Club Identity',
    detail: 'Register your club name on the TechnoXian domain with official international standing.',
  },
  {
    icon: Users,
    title: 'Global Peer Network',
    detail: 'Connect with international RoboClub members across 60+ countries to exchange builds and ideas.',
  },
  {
    icon: Radio,
    title: 'Live Bot-Building Sessions',
    detail: 'Attend interactive online sessions throughout the year covering multiple robotics categories.',
  },
  {
    icon: Trophy,
    title: 'Championship Pathways',
    detail: 'Compete at District, National, and World Robotics Championship stages for awards and medals.',
  },
  {
    icon: Laptop,
    title: 'Free Tech Seminars',
    detail: 'Complimentary access to expert seminars on emerging robotics, AI, and automation trends.',
  },
  {
    icon: Newspaper,
    title: 'Innovation Spotlight',
    detail: 'Showcase student builds and engineering milestones on TechnoXian platforms and media.',
  },
  {
    icon: Award,
    title: 'International Club Ranking',
    detail: 'Earn global rankings—top-ranked RoboClubs unlock potential bot-building sponsorships.',
  },
  {
    icon: Sparkles,
    title: 'Verified Certificates',
    detail: 'Receive official membership and competition certificates backed by the Learning Portal.',
  },
];

const PRICING_GROUPS = {
  individuals: {
    label: 'For Individuals & Groups',
    subtitle: 'Ideal for individual learners aged 7+ or neighborhood clubs of 10+ builders.',
    plans: [
      {
        name: 'Virtual Model',
        badge: 'Flexible Monthly',
        price: '₦3,000',
        cadence: '/ Month',
        highlight: false,
        features: [
          'Connect with TechnoXian mentors live online',
          'Structured study materials & project notes provided',
          'Learning Portal access & online technical support',
          'Open to individual learners aged 7+ nationwide',
        ],
      },
      {
        name: 'Hybrid Model',
        badge: 'Most Popular · Teams 10+',
        price: '₦4,000',
        cadence: '/ Month',
        highlight: true,
        features: [
          'Weekly in-person coaching plus live online sessions',
          'Available for registered RoboClub teams (10+ members)',
          'Hands-on bot assembly, troubleshooting & WRC prep',
          'Dedicated mentor guidance & customer support',
        ],
      },
    ],
  },
  schools: {
    label: 'For Schools & Institutions',
    subtitle: 'Termly school club packages aligned smoothly to your academic calendar.',
    plans: [
      {
        name: 'School Virtual Model',
        badge: 'Per Term',
        price: '₦12,000',
        cadence: '/ Term',
        highlight: false,
        features: [
          'Live online mentorship for your school cohort',
          'Structured study materials & Portal assessments',
          'Official club listing & international ranking pathway',
          'Dedicated school onboarding & customer support',
        ],
      },
      {
        name: 'School Hybrid Model',
        badge: 'Recommended for Campuses',
        price: '₦15,000',
        cadence: '/ Term',
        highlight: true,
        features: [
          'Weekly in-person TechnoXian mentor on campus',
          'Built for school RoboClub teams of 10+ students',
          'Hands-on competition builds & live online backups',
          'Priority technical & competition preparation support',
        ],
      },
    ],
  },
};

export default function RoboClub() {
  const [audience, setAudience] = useState('individuals');
  const activePricing = PRICING_GROUPS[audience];

  return (
    <ModernPageLayout
      title="TX RoboClub — Hands-On Student & School Robotics Clubs | TechnoXian Nigeria"
      description="Join TechnoXian RoboClub in Nigeria. Virtual and Hybrid robotics clubs for learners aged 7+, schools, and neighborhood teams preparing for the World Robotics Championship."
    >
      {/* 1. SPLIT BUILDER HERO */}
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
                TechnoXian RoboClub · Ages 7+
              </p>
              <h1 className="text-[38px] sm:text-[48px] lg:text-[56px] font-extrabold text-[#0B1220] leading-[1.06] tracking-[-0.03em]">
                Build Real Robots.{' '}
                <span className="text-[#00A859]">Learn &amp; Compete Together.</span>
              </h1>
              <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.68] max-w-[610px]">
                Join a vibrant community of curious, creative young builders aged <strong>7+</strong>.
                Building a robot is more than assembling parts—explore the engineering, programming,
                and problem-solving behind real autonomous machines.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  id="rc-hero-register"
                  to="/register"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white font-extrabold text-[14.5px] shadow-sm transition-colors"
                >
                  <span>Register for RoboClub</span>
                  <ArrowRight size={17} />
                </Link>
                <a
                  href="#membership-plans"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0B1220] font-bold text-[14.5px] transition-colors"
                >
                  View Membership Plans
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-5 border-t border-slate-200/80 max-w-[520px]">
                <div>
                  <p className="text-[22px] font-extrabold text-[#0B1220]">7+</p>
                  <p className="text-[12.5px] font-medium text-slate-500">All Skill Stages</p>
                </div>
                <div>
                  <p className="text-[22px] font-extrabold text-[#007A41]">10+</p>
                  <p className="text-[12.5px] font-medium text-slate-500">Min. Team for Hybrid</p>
                </div>
                <div>
                  <p className="text-[22px] font-extrabold text-[#0B1220]">60+</p>
                  <p className="text-[12.5px] font-medium text-slate-500">Global Club Network</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-[0_28px_70px_-24px_rgba(11,18,32,0.22)] bg-[#0B1220]">
                <img
                  src={heroImg}
                  alt="TechnoXian RoboClub students designing and programming robotics projects"
                  fetchPriority="high"
                  className="w-full h-[320px] sm:h-[440px] object-cover block"
                />
                <div className="bg-[#0B1220] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-[13.5px] font-semibold">
                    <Cpu size={17} className="text-[#14C870] shrink-0" />
                    <span>Campus Clubs · Estate Teams · Live Virtual Cohorts</span>
                  </div>
                  <Link
                    to="/login"
                    className="text-[13px] font-extrabold text-[#14C870] hover:text-white transition-colors"
                  >
                    Student Portal &rarr;
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. VIRTUAL VS HYBRID DELIVERY MODELS */}
      <section className="w-full bg-white py-20 lg:py-24 border-b border-slate-200/80">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[700px]">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41] mb-2.5">
                Two Flexible Ways to Learn
              </p>
              <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220] leading-tight">
                Choose Virtual Live Mentorship or Hybrid In-Person Coaching
              </h2>
            </div>
            <p className="text-[15px] text-slate-600 max-w-[460px] leading-relaxed">
              Whether your child is learning from home or your school wants a weekly physical
              robotics club, both models include full Learning Portal access.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {DELIVERY_MODES.map((mode, idx) => (
              <motion.article
                key={mode.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-3xl overflow-hidden bg-[#F8FAFC] border border-slate-200/90 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="h-[260px] sm:h-[300px] overflow-hidden bg-slate-900">
                    <img
                      src={mode.image}
                      alt={mode.imageAlt}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500 block"
                    />
                  </div>
                  <div className="p-7 sm:p-9 space-y-4">
                    <p className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
                      {mode.tag}
                    </p>
                    <h3 className="text-[24px] sm:text-[26px] font-extrabold text-[#0B1220]">
                      {mode.title}
                    </h3>
                    <p className="text-[15px] text-slate-600 leading-relaxed">{mode.summary}</p>
                    <ul className="space-y-2.5 pt-2 list-none">
                      {mode.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2.5 text-[14px] text-slate-700"
                        >
                          <CheckCircle2 size={16} className="text-[#00A859] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="px-7 sm:px-9 pb-7 sm:pb-9">
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0B1220] hover:bg-[#00A859] text-white font-bold text-[13.5px] transition-colors"
                  >
                    <span>Enroll in {mode.id === 'virtual' ? 'Virtual' : 'Hybrid'} Club</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. MEMBER BENEFITS GRID */}
      <section className="w-full bg-[#F4F9F6] py-20 lg:py-24 border-b border-slate-200/80">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-[720px]">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41] mb-2.5">
              Why Join TX RoboClub
            </p>
            <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220]">
              Built for Curiosity, Collaboration &amp; Global Recognition
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CLUB_BENEFITS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.38, delay: idx * 0.04 }}
                  className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-[#00A859]/40 transition-colors space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#ECFDF5] text-[#007A41] flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-[17px] font-extrabold text-[#0B1220]">{item.title}</h3>
                  <p className="text-[13.5px] text-slate-600 leading-relaxed">{item.detail}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE INDIVIDUAL VS SCHOOL PLANS */}
      <section id="membership-plans" className="w-full bg-white py-20 lg:py-24">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[680px]">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41] mb-2.5">
                Transparent Plans
              </p>
              <h2 className="text-[32px] sm:text-[42px] font-extrabold text-[#0B1220]">
                Pick the RoboClub Plan Built for You
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Toggle Individual or School RoboClub plans"
              className="inline-flex p-1.5 rounded-full bg-slate-100 border border-slate-200 self-start"
            >
              {[
                { id: 'individuals', label: 'For Individuals' },
                { id: 'schools', label: 'For Schools' },
              ].map((tab) => {
                const active = audience === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`rc-plan-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setAudience(tab.id)}
                    className={`relative px-5 py-2.5 rounded-full text-[13.5px] font-bold transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-slate-600 hover:text-[#0B1220]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="rc-plan-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#00A859]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={audience}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="space-y-6"
            >
              <p className="text-[15px] text-slate-600">{activePricing.subtitle}</p>
              <div className="grid md:grid-cols-2 gap-7 max-w-[1060px]">
                {activePricing.plans.map((plan) => (
                  <div
                    key={plan.name}
                    className={`rounded-3xl p-8 sm:p-9 flex flex-col justify-between space-y-7 ${
                      plan.highlight
                        ? 'bg-[#0B1220] text-white shadow-xl border-2 border-[#00A859]'
                        : 'bg-[#F8FAFC] text-[#0B1220] border border-slate-200/90'
                    }`}
                  >
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider ${
                            plan.highlight
                              ? 'bg-[#00A859] text-white'
                              : 'bg-[#ECFDF5] text-[#007A41]'
                          }`}
                        >
                          {plan.badge}
                        </span>
                      </div>

                      <div>
                        <h3
                          className={`text-[22px] font-extrabold ${
                            plan.highlight ? 'text-white' : 'text-[#0B1220]'
                          }`}
                        >
                          {plan.name}
                        </h3>
                        <p className="mt-3 flex items-baseline gap-1.5">
                          <span
                            className={`text-[40px] font-extrabold tracking-[-0.03em] ${
                              plan.highlight ? 'text-[#14C870]' : 'text-[#0B1220]'
                            }`}
                          >
                            {plan.price}
                          </span>
                          <span
                            className={`text-[14px] font-semibold ${
                              plan.highlight ? 'text-slate-300' : 'text-slate-500'
                            }`}
                          >
                            {plan.cadence}
                          </span>
                        </p>
                      </div>

                      <ul className="space-y-3 list-none pt-2 border-t border-current/10">
                        {plan.features.map((feat) => (
                          <li
                            key={feat}
                            className={`flex items-start gap-2.5 text-[14px] leading-snug ${
                              plan.highlight ? 'text-slate-200' : 'text-slate-700'
                            }`}
                          >
                            <CheckCircle2
                              size={16}
                              className="text-[#00A859] shrink-0 mt-0.5"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to="/register"
                      className={`inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full font-extrabold text-[14.5px] transition-colors ${
                        plan.highlight
                          ? 'bg-[#00A859] hover:bg-[#11B96A] text-white'
                          : 'bg-[#0B1220] hover:bg-[#00A859] text-white'
                      }`}
                    >
                      <span>Get Started</span>
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Cross-link to Co-Branded School Tech Centres */}
          <div className="rounded-3xl bg-[#F4F9F6] border border-[#00A859]/25 p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-[740px]">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#007A41]">
                Running a School?
              </p>
              <h3 className="text-[22px] font-extrabold text-[#0B1220]">
                Want a Full Co-Branded Tech Centre on Your Campus Instead?
              </h3>
              <p className="text-[14.5px] text-slate-600">
                Activate unused classrooms after school, on Saturdays, and during holidays with zero
                upfront capital under our Turnkey Hub Model or School Franchise Model.
              </p>
            </div>
            <Link
              to="/tech-centre"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white font-extrabold text-[14px] whitespace-nowrap transition-colors self-start md:self-center"
            >
              <span>Explore School Tech Centres</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </ModernPageLayout>
  );
}