import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, MapPin, Play, Sparkles, Trophy, X } from 'lucide-react';
import techCentreHeroImg from '../../assets/images/section/tech-centre/tech-centre-hero.jpg';
import { QUICK_ROLES, SKILL_MARQUEE } from '../../data/homeV2Data';

export default function HomeV2Hero() {
  const [selectedRole, setSelectedRole] = useState(QUICK_ROLES[0].id);
  const [videoOpen, setVideoOpen] = useState(false);

  const currentRole = QUICK_ROLES.find((r) => r.id === selectedRole) || QUICK_ROLES[0];

  return (
    <section className="relative w-full pt-[78px] bg-gradient-to-b from-[#F2FBF6] via-white to-white overflow-hidden">
      {/* Subtle organic radial ambiance (no grid overlays) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] w-[640px] h-[640px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(0,168,89,0.22) 0%, rgba(14,165,233,0.08) 55%, transparent 75%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Typography + Instant "I am a..." Role Quick-Launcher */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
              TechnoXian Nigeria · AICRA &amp; Abira Automation Partner
            </p>

            <h1 className="text-[38px] sm:text-[50px] xl:text-[58px] font-extrabold text-[#0B1220] leading-[1.08] tracking-[-0.03em]">
              Where Young Builders Master{' '}
              <span className="text-[#00A859]">Robotics, Coding &amp; AI.</span>
            </h1>

            <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.7] max-w-[590px]">
              From zero-CapEx Co-Branded School Tech Centres and TX RoboClubs to AICRA-certified
              NXR Laboratories and the World Robotics Championship—find the exact programme built
              for you in seconds.
            </p>

            {/* Interactive Quick-Access Role Launcher */}
            <div className="rounded-2xl bg-white border border-slate-200/90 shadow-[0_14px_40px_-20px_rgba(11,18,32,0.16)] p-4 sm:p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                <span className="text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-slate-500">
                  Quick Access · I am a:
                </span>
                <a
                  href="#services"
                  className="text-[12.5px] font-bold text-[#007A41] hover:text-[#00A859] whitespace-nowrap"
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
                      className={`relative px-3.5 py-2 rounded-full text-[13px] font-bold transition-colors cursor-pointer ${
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
              <div className="pt-2 border-t border-slate-100 min-h-[104px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentRole.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-3.5"
                  >
                    <p className="text-[14px] text-slate-700 font-medium leading-relaxed">
                      {currentRole.blurb}
                    </p>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <Link
                        id={`hv2-role-primary-${currentRole.id}`}
                        to={currentRole.primary.to}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white font-bold text-[13.5px] transition-colors shadow-sm"
                      >
                        <span>{currentRole.primary.label}</span>
                        <ArrowRight size={15} />
                      </Link>
                      <Link
                        id={`hv2-role-secondary-${currentRole.id}`}
                        to={currentRole.secondary.to}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0B1220] font-bold text-[13.5px] transition-colors"
                      >
                        {currentRole.secondary.label}
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Kinetic Multi-Layer Robotics Visual Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-[0_28px_70px_-24px_rgba(11,18,32,0.25)] bg-[#0B1220]">
              <img
                src={techCentreHeroImg}
                alt="Nigerian students collaborating on robotics and coding inside a TechnoXian School Tech Centre"
                className="w-full h-[360px] sm:h-[460px] lg:h-[520px] object-cover block"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,18,32,0.08) 0%, rgba(11,18,32,0.18) 55%, rgba(11,18,32,0.78) 100%)',
                }}
              />

              {/* Top-Right Floating Partner Badge */}
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.45 }}
                className="absolute top-4 right-4 sm:top-5 sm:right-5 bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3.5 shadow-lg border border-white max-w-[285px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#ECFDF5] text-[#007A41] flex items-center justify-center shrink-0">
                    <MapPin size={17} />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#007A41] leading-none">
                      Flagship Tech Centre
                    </p>
                    <p className="text-[13.5px] font-extrabold text-[#0B1220] leading-normal">
                      Jaypecstar Academy, Lugbe
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Bottom Bar inside Stage: Watch Film + WRC Reach */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  id="hv2-hero-play-video"
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/95 hover:bg-white text-[#0B1220] shadow-lg transition-transform hover:scale-[1.02] cursor-pointer self-start"
                >
                  <span className="w-9 h-9 rounded-full bg-[#00A859] text-white flex items-center justify-center shrink-0">
                    <Play size={15} className="fill-current ml-0.5" />
                  </span>
                  <div className="text-left pr-1">
                    <p className="text-[13px] font-extrabold leading-tight">Watch WRC Film</p>
                    <p className="text-[11.5px] text-slate-600 leading-tight">
                      Global robotics in action
                    </p>
                  </div>
                </button>

                <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#0B1220]/85 backdrop-blur-md border border-white/15 text-white self-start sm:self-auto">
                  <Trophy size={16} className="text-[#14C870] shrink-0" />
                  <span className="text-[12.5px] font-bold">7,000+ Teams · 60+ Countries</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Infinite Smooth Tech-Track Marquee */}
      <div className="w-full bg-[#0B1220] border-y border-white/10 py-3.5 overflow-hidden">
        <div className="tx-marquee-track">
          {[...SKILL_MARQUEE, ...SKILL_MARQUEE].map((skill, idx) => (
            <div
              key={`${skill}-${idx}`}
              className="inline-flex items-center gap-3 px-6 text-[13px] font-bold uppercase tracking-[0.12em] text-slate-200 whitespace-nowrap"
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
