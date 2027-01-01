import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Flag, Globe2, Sparkles, Trophy } from 'lucide-react';
import ModernPageLayout from '../layouts/ModernPageLayout';
import contestHeroImg from '../assets/images/section/robocup/hero-img.png';
import wrcChallenges from '../components/sections/robocup/Data';

const ARENA_CATEGORIES = [
  { id: 'all', label: 'All 10 Challenges' },
  { id: 'combat-speed', label: 'Combat & Speed', ids: [1, 2, 3] },
  { id: 'autonomous-aerial', label: 'Autonomous & Aerial', ids: [4, 5, 6, 7, 8] },
  { id: 'innovation', label: 'Innovation & Venture', ids: [9, 10] },
];

export default function RobotCompetition() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleChallenges =
    activeCategory === 'all'
      ? wrcChallenges
      : wrcChallenges.filter((item) => {
          const cat = ARENA_CATEGORIES.find((c) => c.id === activeCategory);
          return cat?.ids?.includes(item.id);
        });

  return (
    <ModernPageLayout
      title="World Robotics Championship (WRC) | TechnoXian Nigeria"
      description="Compete in the TechnoXian World Robotics Championship across 10 arenas including RoboSoccer, RoboWar, RoboRace, Fastest Line Follower, Water Rocket, Maze Solver, RC Craft, and Drone Racing."
    >
      {/* 1. BOLD DARK CHAMPIONSHIP HERO (UNIQUE STADIUM ENERGY) */}
      <section className="relative w-full bg-[#0B1220] text-white overflow-hidden border-b border-white/10 py-14 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[-8%] w-[620px] h-[620px] rounded-full opacity-35 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(0,168,89,0.45) 0%, rgba(11,18,32,0) 70%)',
          }}
        />

        <div className="relative z-10 max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-[#14C870]">
                World Robotics Championship · Global Arena
              </p>
              <h1 className="text-[38px] sm:text-[48px] lg:text-[56px] font-extrabold text-white leading-[1.06] tracking-[-0.03em]">
                Compete on the World&apos;s Largest{' '}
                <span className="text-[#14C870]">Robotics Stage.</span>
              </h1>
              <p className="text-[16px] sm:text-[17px] text-slate-300 leading-[1.68] max-w-[610px]">
                TechnoXian WRC brings together over <strong>7,000 teams from 60+ countries</strong>{' '}
                across 10 thrilling engineering arenas—from tactical RoboSoccer and armoured
                RoboBots Combat to autonomous Maze Solvers and FPV Drone Racing.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  id="wrc-hero-register"
                  to="/popup"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A859] hover:bg-[#11B96A] text-white font-extrabold text-[14.5px] transition-colors shadow-lg"
                >
                  <span>Register Team Interest</span>
                  <ArrowRight size={17} />
                </Link>
                <a
                  href="#wrc-challenges"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-[14.5px] transition-colors"
                >
                  Explore All 10 Arenas
                </a>
              </div>

              <div className="grid grid-cols-3 gap-5 pt-5 border-t border-white/10 max-w-[520px]">
                <div>
                  <p className="text-[26px] font-extrabold text-[#14C870]">7,000+</p>
                  <p className="text-[12.5px] text-slate-400 font-semibold">Global Teams</p>
                </div>
                <div>
                  <p className="text-[26px] font-extrabold text-white">60+</p>
                  <p className="text-[12.5px] text-slate-400 font-semibold">Countries</p>
                </div>
                <div>
                  <p className="text-[26px] font-extrabold text-white">10</p>
                  <p className="text-[12.5px] text-slate-400 font-semibold">Official Arenas</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-slate-900">
                <img
                  src={contestHeroImg}
                  alt="TechnoXian World Robotics Championship competition arena"
                  fetchPriority="high"
                  className="w-full h-[320px] sm:h-[440px] object-cover block"
                />
                <div className="bg-white/[0.06] backdrop-blur-md px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
                  <div className="flex items-center gap-2 text-[13.5px] text-slate-200 font-semibold">
                    <Trophy size={16} className="text-[#14C870] shrink-0" />
                    <span>Nigerian National Qualifiers → International Finals</span>
                  </div>
                  <Link
                    to="/robotics-club"
                    className="text-[13px] font-extrabold text-[#14C870] hover:text-white transition-colors"
                  >
                    Train via RoboClub &rarr;
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. FILTERABLE 10-ARENA DIRECTORY */}
      <section id="wrc-challenges" className="w-full bg-white py-20 lg:py-24 border-b border-slate-200/80">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[700px]">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41] mb-2.5">
                Official Competition Tracks
              </p>
              <h2 className="text-[32px] sm:text-[42px] font-extrabold text-[#0B1220]">
                Ten Engineering Challenges. One Global Podium.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter WRC challenges by category"
              className="flex flex-wrap gap-2"
            >
              {ARENA_CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    id={`wrc-filter-${cat.id}`}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2.5 rounded-full text-[13px] font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0B1220] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid md:grid-cols-2 xl:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {visibleChallenges.map((challenge) => (
                <motion.article
                  key={challenge.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className="rounded-3xl overflow-hidden bg-[#F8FAFC] border border-slate-200/90 hover:border-[#00A859]/50 hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-[230px] overflow-hidden bg-[#0B1220]">
                      <img
                        src={challenge.img}
                        alt={challenge.title}
                        className="w-full h-full object-cover hover:scale-[1.04] transition-transform duration-500 block"
                      />
                      <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0B1220]/85 backdrop-blur-sm text-[#14C870] text-[11px] font-extrabold uppercase tracking-wider">
                        Arena {String(challenge.id).padStart(2, '0')} · {challenge.tag}
                      </span>
                    </div>

                    <div className="p-6 sm:p-7 space-y-3">
                      <h3 className="text-[20px] font-extrabold text-[#0B1220] leading-snug">
                        {challenge.title}
                      </h3>
                      <p className="text-[14px] text-slate-600 leading-relaxed">
                        {challenge.body}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2 flex flex-wrap items-center gap-3">
                    {challenge.links ? (
                      <a
                        href={challenge.links}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-slate-300 hover:border-[#00A859] text-[#0B1220] hover:text-[#007A41] text-[13px] font-bold transition-colors"
                      >
                        <span>Official Rules</span>
                        <ExternalLink size={13} />
                      </a>
                    ) : (
                      <Link
                        to={challenge.status || '/enterpreneurship'}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-slate-300 hover:border-[#00A859] text-[#0B1220] hover:text-[#007A41] text-[13px] font-bold transition-colors"
                      >
                        <span>Explore Track</span>
                        <ArrowRight size={14} />
                      </Link>
                    )}

                    <Link
                      to="/popup"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white text-[13px] font-bold transition-colors"
                    >
                      <span>Register Team</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 3. HOW TEAMS QUALIFY BAND */}
      <section className="w-full bg-[#F4F9F6] py-16 lg:py-20">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-[#0B1220] text-white p-8 sm:p-12 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#14C870]">
                Ready to Enter the Arena?
              </p>
              <h2 className="text-[28px] sm:text-[36px] font-extrabold text-white">
                Form a School, University, or Independent Team Today
              </h2>
              <p className="text-[15px] text-slate-300 leading-relaxed max-w-[680px]">
                Register your team&apos;s interest for upcoming TechnoXian Nigeria national rounds,
                receive official arena rulebooks, or join TX RoboClub for guided build mentorship.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                to="/popup"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#00A859] hover:bg-[#11B96A] text-white font-extrabold text-[14.5px] transition-colors"
              >
                <Flag size={16} />
                <span>Register for WRC</span>
              </Link>
              <Link
                to="/volunteer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-[14px] transition-colors"
              >
                <Globe2 size={16} />
                <span>Volunteer at WRC Events</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </ModernPageLayout>
  );
}