import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles, Trophy, X } from 'lucide-react';
import techCentreHeroImg from '../../assets/images/section/tech-centre/tech-centre-hero.jpg';
import { QUICK_ROLES, SKILL_MARQUEE } from '../../data/homeV2Data';

export default function HomeV2Hero() {
  const [selectedRole, setSelectedRole] = useState(QUICK_ROLES[0].id);
  const [videoOpen, setVideoOpen] = useState(false);

  const currentRole = QUICK_ROLES.find((r) => r.id === selectedRole) || QUICK_ROLES[0];

  return (
    <section className="relative w-full pt-[72px] lg:h-screen lg:min-h-[620px] lg:max-h-[960px] flex flex-col justify-between bg-gradient-to-b from-[#F2FBF6] via-white to-white overflow-hidden">
      {/* Subtle organic radial ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[640px] h-[640px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(0,168,89,0.22) 0%, rgba(14,165,233,0.08) 55%, transparent 75%)',
        }}
      />

      {/* Main Split Hero Content — vertically centered inside remaining viewport height */}
      <div className="relative z-10 flex-1 min-h-0 flex items-center w-full max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-3">
        <div className="w-full grid lg:grid-cols-12 gap-7 lg:gap-9 xl:gap-12 items-center">
          {/* LEFT: Typography + Instant "I am a..." Role Quick-Launcher */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-3.5 xl:space-y-4"
          >
            <p className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
              TechnoXian Nigeria · AICRA &amp; Abira Automation Partner
            </p>

            <h1 className="text-[34px] sm:text-[42px] lg:text-[clamp(36px,3.6vw,54px)] font-extrabold text-[#0B1220] leading-[1.06] tracking-[-0.03em]">
              Where Young Builders Master{' '}
              <span className="text-[#00A859]">Robotics, Coding &amp; AI.</span>
            </h1>

            <p className="text-[14.5px] xl:text-[16px] text-slate-600 leading-[1.6] max-w-[610px]">
              From zero-CapEx Co-Branded School Tech Centres and TX RoboClubs for learners aged{' '}
              <strong className="text-[#0B1220]">7+</strong> to AICRA-certified NXR Laboratories and
              the World Robotics Championship—find the exact programme built for you in seconds.
            </p>

            {/* Interactive Quick-Access Role Launcher */}
            <div className="rounded-2xl bg-white border border-slate-200/90 shadow-[0_14px_40px_-20px_rgba(11,18,32,0.16)] p-3.5 sm:p-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
                  Quick Access · I am a:
                </span>
                <a
                  href="#services"
                  className="text-[12px] font-bold text-[#007A41] hover:text-[#00A859] whitespace-nowrap"
                >
                  Browse all 6 services &darr;
                </a>
              </div>

              {/* Sliding layoutId Role Pills */}
              <div
                role="tablist"
                aria-label="Choose your role for instant programme access"
                className="flex flex-wrap gap-1.5"
              >
                {QUICK_ROLES.map((role) => {
                  const active = role.id === currentRole.id;
                  return (
                    <button
                      key={role.id}
                      id={`hv2-role-tab-${role.id}`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedRole(role.id)}
                      className={`relative px-3 py-1.5 rounded-full text-[12.5px] font-bold transition-colors cursor-pointer ${
                        active ? 'text-white' : 'text-slate-600 hover:text-[#0B1220] bg-slate-100/80'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hv2-role-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#0B1220]"
                        />
                      )}
                      <span className="relative z-10">{role.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Crossfading Tailored Action Bar */}
              <div className="pt-2 border-t border-slate-100 min-h-[76px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentRole.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-2.5"
                  >
                    <p className="text-[13.5px] text-slate-700 font-medium leading-snug">
                      {currentRole.blurb}
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        id={`hv2-role-primary-${currentRole.id}`}
                        to={currentRole.primary.to}
                        className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white font-bold text-[13px] transition-colors shadow-sm"
                      >
                        <span>{currentRole.primary.label}</span>
                        <ArrowRight size={14} />
                      </Link>
                      <Link
                        id={`hv2-role-secondary-${currentRole.id}`}
                        to={currentRole.secondary.to}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0B1220] font-bold text-[13px] transition-colors"
                      >
                        {currentRole.secondary.label}
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Clean Kinetic Robotics Visual Stage (viewport-proportioned on desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-[0_28px_70px_-24px_rgba(11,18,32,0.25)] bg-[#0B1220]">
              <img
                src={techCentreHeroImg}
                alt="Students collaborating on robotics and coding inside a TechnoXian Tech Centre"
                fetchPriority="high"
                className="w-full h-[280px] sm:h-[360px] lg:h-[clamp(330px,54vh,500px)] object-cover block"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,18,32,0.06) 0%, rgba(11,18,32,0.16) 58%, rgba(11,18,32,0.78) 100%)',
                }}
              />

              {/* Bottom Bar inside Stage: Watch Film + WRC Reach */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  id="hv2-hero-play-video"
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/95 hover:bg-white text-[#0B1220] shadow-lg transition-transform hover:scale-[1.02] cursor-pointer self-start"
                >
                  <span className="w-8 h-8 rounded-full bg-[#00A859] text-white flex items-center justify-center shrink-0">
                    <Play size={14} className="fill-current ml-0.5" />
                  </span>
                  <div className="text-left pr-1">
                    <p className="text-[12.5px] font-extrabold leading-tight">Watch WRC Film</p>
                    <p className="text-[11px] text-slate-600 leading-tight">
                      Global robotics in action
                    </p>
                  </div>
                </button>

                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#0B1220]/85 backdrop-blur-md border border-white/15 text-white self-start sm:self-auto">
                  <Trophy size={15} className="text-[#14C870] shrink-0" />
                  <span className="text-[12px] font-bold">7,000+ Teams · 60+ Countries</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Pinned Scrolling Courses Marquee — anchored to bottom edge of desktop 100vh viewport */}
      <div className="relative z-10 shrink-0 w-full bg-[#0B1220] border-t border-white/10 py-3 overflow-hidden">
        <div className="tx-marquee-track">
          {[...SKILL_MARQUEE, ...SKILL_MARQUEE].map((skill, idx) => (
            <div
              key={`${skill}-${idx}`}
              className="inline-flex items-center gap-3 px-6 text-[12.5px] font-bold uppercase tracking-[0.12em] text-slate-200 whitespace-nowrap"
            >
              <Sparkles size={13} className="text-[#14C870] shrink-0" />
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Animated WRC Film Modal */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="TechnoXian World Robotics Championship Film"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setVideoOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-[960px] rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close video"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center cursor-pointer"
              >
                <X size={20} />
              </button>
              <div className="aspect-video w-full">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/_DKgvOZQH_Q?autoplay=1"
                  title="The Exciting Journey Of TechnoXian World Robotics Championship"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
