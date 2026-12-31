import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, School, X } from 'lucide-react';
import techCentreHeroImg from '../../assets/images/section/tech-centre/tech-centre-hero.jpg';
import { HERO_METRICS } from '../../data/homeV2Data';

export default function HomeV2Hero() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section className="relative w-full min-h-[calc(100vh-0px)] pt-[80px] bg-[#042F24] text-white flex flex-col justify-between overflow-hidden">
      {/* Full-bleed editorial background image with directional deep-forest scrim */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={techCentreHeroImg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(4,47,36,0.97) 0%, rgba(4,47,36,0.92) 52%, rgba(4,47,36,0.78) 100%)',
          }}
        />
      </div>

      {/* Top Full-Width Micro-Bar */}
      <div className="relative z-10 w-full border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-3.5 flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-bold uppercase tracking-[0.14em]">
          <span className="text-[#F5B731]">
            TechnoXian Nigeria · AICRA &amp; Abira Automation Partner
          </span>
          <span className="text-white/80">Abuja · Lagos · Nationwide Campus Hubs</span>
        </div>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24 flex-1 flex flex-col justify-center">
        <div className="max-w-[1040px]">
          <h1 className="text-[40px] sm:text-[54px] lg:text-[66px] font-extrabold text-white leading-[1.06] tracking-[-0.03em]">
            Building Africa’s Next Generation of Robotics, Coding &amp; AI Innovators.
          </h1>
        </div>

        {/* Asymmetric Lower Split: Action Cluster Left / Value Proposition Right */}
        <div className="mt-10 lg:mt-14 pt-8 border-t border-white/15 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <a
                id="hv2-hero-find-service"
                href="#find-your-path"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#F5B731] hover:bg-[#fbca5b] text-[#042F24] font-extrabold text-[15px] transition-colors shadow-md"
              >
                <span>Find Your Programme</span>
                <ArrowRight size={17} />
              </a>

              <Link
                id="hv2-hero-partner-school"
                to="/tech-centre"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#00A859] hover:bg-[#11B96A] text-white font-bold text-[15px] transition-colors"
              >
                <School size={17} />
                <span>Partner Your School</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-1 text-[14px]">
              <button
                id="hv2-hero-play-video"
                type="button"
                onClick={() => setVideoOpen(true)}
                className="inline-flex items-center gap-2.5 text-left text-white/95 hover:text-[#F5B731] font-semibold transition-colors cursor-pointer"
              >
                <span className="w-9 h-9 rounded-full bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                  <Play size={14} className="fill-current ml-0.5" />
                </span>
                <span className="underline underline-offset-4 decoration-white/40">
                  Watch World Robotics Championship Film
                </span>
              </button>

              <Link
                to="/login"
                className="text-white/85 hover:text-white font-semibold underline underline-offset-4 decoration-white/35"
              >
                Already enrolled? Portal Sign In &rarr;
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3.5 text-[15.5px] sm:text-[16.5px] text-white/95 leading-[1.7] max-w-[600px]">
            <p>
              TechnoXian Nigeria connects <strong className="text-white">primary, secondary, and tertiary learners</strong> with hands-on instruction in Robotics, Coding, Product Design (UI/UX), Web Development, Data Analysis, AI, IoT, UAV, and 3D Printing.
            </p>
            <p className="text-white/90 text-[15px]">
              Whether you are a school launching a zero-CapEx co-branded Tech Centre, a parent enrolling a young builder aged 7–17, or a university deploying an AICRA-certified NXR Lab—everything starts in one place.
            </p>
          </div>
        </div>
      </div>

      {/* Pinned 4-Column Metric Trust Strip */}
      <div className="relative z-10 w-full border-t border-white/15 bg-[#03231B]/80 backdrop-blur-sm">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
            {HERO_METRICS.map((metric) => (
              <div key={metric.value} className="py-5 sm:py-6 lg:px-7 first:lg:pl-0 last:lg:pr-0">
                <p className="text-[26px] sm:text-[32px] font-extrabold text-[#F5B731] tracking-[-0.02em] leading-none">
                  {metric.value}
                </p>
                <p className="text-[13px] text-white/75 mt-2 font-medium leading-snug">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* WRC Film Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="TechnoXian World Robotics Championship Film"
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div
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
          </div>
        </div>
      )}
    </section>
  );
}
