import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Trophy } from 'lucide-react';
import { WRC_ARENAS } from '../../data/homeV2Data';

export default function HomeV2WrcArenas() {
  const [activeId, setActiveId] = useState(WRC_ARENAS[0].id);
  const current = WRC_ARENAS.find((a) => a.id === activeId) || WRC_ARENAS[0];

  return (
    <section id="wrc-arenas" className="w-full bg-[#0B1220] text-white py-20 lg:py-24 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-[740px]">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#14C870] mb-2.5">
              World Robotics Championship · Live Arenas
            </p>
            <h2 className="text-[32px] sm:text-[42px] font-extrabold text-white leading-[1.1]">
              Built to Compete on the Global Robotics Stage
            </h2>
          </div>
          <Link
            to="/robotics-competition"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-[#00A859] text-white font-bold text-[14px] transition-colors self-start lg:self-auto"
          >
            <Trophy size={16} />
            <span>View All WRC Categories</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Arena Selector List */}
          <div
            role="tablist"
            aria-label="Select a World Robotics Championship arena"
            className="lg:col-span-5 flex flex-col gap-2.5"
          >
            {WRC_ARENAS.map((arena, index) => {
              const selected = arena.id === current.id;
              return (
                <button
                  key={arena.id}
                  id={`hv2-arena-btn-${arena.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(arena.id)}
                  className={`relative w-full text-left px-5 py-4 rounded-2xl border transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                    selected
                      ? 'border-[#00A859] bg-white/[0.08] text-white'
                      : 'border-white/10 bg-white/[0.02] text-slate-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="hv2-arena-indicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full bg-[#14C870]"
                    />
                  )}
                  <div className="flex items-center gap-4">
                    <span
                      className={`text-[13px] font-extrabold font-mono ${
                        selected ? 'text-[#14C870]' : 'text-slate-500'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <div>
                      <p className="text-[16px] font-extrabold leading-tight">{arena.name}</p>
                      <p className="text-[12.5px] text-slate-400 mt-0.5">{arena.category}</p>
                    </div>
                  </div>
                  <ArrowRight
                    size={16}
                    className={`shrink-0 transition-transform ${
                      selected ? 'text-[#14C870] translate-x-0.5' : 'text-slate-500'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Animated Crossfading Arena Stage */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[400px] sm:min-h-[460px] rounded-3xl overflow-hidden border border-white/15 bg-slate-900 shadow-2xl flex flex-col justify-end">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="absolute inset-0"
                >
                  <img
                    src={current.image}
                    alt={current.name}
                    className="w-full h-full object-cover block"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(11,18,32,0.12) 0%, rgba(11,18,32,0.45) 50%, rgba(11,18,32,0.94) 100%)',
                    }}
                  />
                </motion.div>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`text-${current.id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="relative z-10 p-7 sm:p-9 space-y-4"
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-[#00A859] text-white text-[11.5px] font-extrabold uppercase tracking-wider">
                    {current.category}
                  </span>
                  <h3 className="text-[28px] sm:text-[34px] font-extrabold text-white leading-tight">
                    {current.name}
                  </h3>
                  <p className="text-[15px] text-slate-200 leading-relaxed max-w-[600px]">
                    {current.summary}
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/robotics-competition"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#14C870] text-[#0B1220] hover:text-white font-extrabold text-[13.5px] transition-colors"
                    >
                      <span>Explore Challenge Rules</span>
                      <ArrowRight size={15} />
                    </Link>
                    <Link
                      to="/popup"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-white font-bold text-[13.5px] transition-colors"
                    >
                      Register Team Interest
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
