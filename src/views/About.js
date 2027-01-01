import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Building2,
  Cpu,
  Globe2,
  GraduationCap,
  MapPin,
  ShieldCheck,
  X,
} from 'lucide-react';
import ModernPageLayout from '../layouts/ModernPageLayout';
import aboutHeroImg from '../assets/images/section/about/about-hero.png';
import problemImg from '../assets/images/section/about/problem.png';
import summaryImg from '../assets/images/section/about/summary.jpg';
import { INSTITUTIONAL_PARTNERS } from '../data/homeV2Data';

import g1 from '../assets/images/section/about/gallery/g1.jpg';
import g2 from '../assets/images/section/about/gallery/g2.jpg';
import g3 from '../assets/images/section/about/gallery/g3.jpg';
import g4 from '../assets/images/section/about/gallery/g4.jpg';
import g5 from '../assets/images/section/about/gallery/g5.jpg';
import g6 from '../assets/images/section/about/gallery/g6.jpg';
import g7 from '../assets/images/section/about/gallery/g7.jpg';
import g8 from '../assets/images/section/about/gallery/g8.jpg';
import g9 from '../assets/images/section/about/gallery/g9.jpg';

const ABOUT_GALLERY = [
  { src: g1, alt: 'TechnoXian Nigeria robotics exhibition showcase' },
  { src: g2, alt: 'Students assembling autonomous robotics projects' },
  { src: g3, alt: 'Hands-on mentorship in a TechnoXian training lab' },
  { src: g4, alt: 'Competition arena robot testing and inspection' },
  { src: g5, alt: 'Young innovators collaborating on engineering challenges' },
  { src: g6, alt: 'TechnoXian Nigeria STEM leadership showcase' },
  { src: g7, alt: 'Robotics championship arena match in progress' },
  { src: g8, alt: 'Participants celebrating awards at TechnoXian' },
  { src: g9, alt: 'Educators and learners inside a TechnoXian lab' },
];

const CORE_DISCIPLINES = [
  'Robotics & Automation',
  'Artificial Intelligence & ML',
  'Internet of Things (IoT)',
  'Embedded Systems',
  'Virtual & Augmented Reality',
  '3D Printing & Fabrication',
  'UAV & Drone Systems',
  'Cyber Security & Data Science',
];

const INSTITUTIONAL_PILLARS = [
  {
    icon: Globe2,
    title: 'Global Platform, Local Operations',
    detail:
      'Headquartered in New Delhi with full Nigerian operations anchored in Abuja, connecting learners aged 7+ to 60+ countries.',
  },
  {
    icon: Cpu,
    title: 'Official Abira Automation Partner',
    detail:
      'Representing Abira Automation in Nigeria to equip schools, polytechnics, and universities with turnkey NXR laboratories.',
  },
  {
    icon: GraduationCap,
    title: 'Primary to Professional Curricula',
    detail:
      'Structured hands-on learning tracks spanning primary schools, secondary colleges, universities, and corporate upskilling.',
  },
  {
    icon: ShieldCheck,
    title: 'AICRA-Backed Standards & Portal',
    detail:
      'Globally benchmarked certification pathways supported by our cashless Learning Management Portal and vetted mentors.',
  },
];

export default function About() {
  const [lightboxImg, setLightboxImg] = useState(null);

  return (
    <ModernPageLayout
      title="About TechnoXian Nigeria — Global Robotics, AI & STEM Education"
      description="Learn about TechnoXian Nigeria—our mission to bridge Africa's youth tech skills gap through School Tech Centres, RoboClubs, AICRA-certified NXR Labs, and Abira Automation."
    >
      {/* 1. EDITORIAL ABOUT HERO */}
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
                About TechnoXian Nigeria
              </p>
              <h1 className="text-[36px] sm:text-[46px] lg:text-[54px] font-extrabold text-[#0B1220] leading-[1.06] tracking-[-0.03em]">
                Empowering Nigeria&apos;s Next Generation of{' '}
                <span className="text-[#00A859]">Builders &amp; Engineers.</span>
              </h1>
              <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.7] max-w-[630px]">
                TechnoXian is a global technology education platform headquartered in New Delhi,
                India with active operations across Nigeria—delivering hands-on curricula for
                learners aged <strong>7+</strong> across primary, secondary, tertiary, and
                professional certification programmes.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {CORE_DISCIPLINES.map((item) => (
                  <span
                    key={item}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[12.5px] font-bold text-[#0B1220]"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/tech-centre"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white font-extrabold text-[14.5px] transition-colors shadow-sm"
                >
                  <span>Partner Your School</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0B1220] font-bold text-[14.5px] transition-colors"
                >
                  <span>Contact Our Abuja Team</span>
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
                  src={aboutHeroImg}
                  alt="TechnoXian Nigeria STEM education and robotics showcase"
                  fetchPriority="high"
                  className="w-full h-[320px] sm:h-[440px] object-cover block"
                />
                <div className="bg-[#0B1220] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[13.5px] font-semibold">
                    <MapPin size={16} className="text-[#14C870] shrink-0" />
                    <span>Abuja Operations · Nationwide School &amp; Campus Reach</span>
                  </div>
                  <span className="text-[12.5px] font-bold text-[#14C870]">
                    AICRA &amp; Abira Partner
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. THE PROBLEM WE SOLVE + ABIRA AUTOMATION MISSION */}
      <section className="w-full bg-white py-20 lg:py-24 border-b border-slate-200/80">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Problem Statement */}
          <div className="grid lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
                <img
                  src={problemImg}
                  alt="Bridging the practical technology skills gap for Nigerian youth"
                  className="w-full h-[320px] sm:h-[400px] object-cover block"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
                Why We Exist
              </p>
              <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220] leading-tight">
                Closing Africa&apos;s Practical Technology Skills Gap
              </h2>
              <p className="text-[15.5px] text-slate-600 leading-[1.74]">
                Too many young people graduating from secondary schools and tertiary institutions
                lack the practical engineering and digital skills needed to secure modern jobs,
                launch ventures, or solve real societal problems.
              </p>
              <p className="text-[15.5px] text-slate-600 leading-[1.74]">
                According to the World Economic Forum, the majority of future jobs for African youth
                are technology-driven—yet millions of talented Nigerian learners lack access to the
                information, hardware, mentors, and global competitive platforms required to unlock
                that potential. TechnoXian Nigeria exists to change that at scale.
              </p>
            </div>
          </div>

          {/* Abira Automation & NXR Mission */}
          <div className="grid lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 space-y-5">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
                We&apos;re Here Because of You
              </p>
              <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220] leading-tight">
                Let&apos;s Build Robots &amp; Innovation Labs Together
              </h2>
              <p className="text-[15.5px] text-slate-600 leading-[1.74]">
                TechnoXian Nigeria officially represents <strong>Abira Automation</strong>—one of
                the largest producers and distributors of technology education equipment—helping
                high schools, polytechnics, universities, and organizations establish full NXR
                laboratories for electrical, instrumentation, robotics, mechanical, UAV, IoT, and 3D
                printing education at competitive institutional pricing.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/nxr-lab"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#0B1220] hover:bg-[#00A859] text-white font-bold text-[14px] transition-colors"
                >
                  <span>Explore NXR Laboratories</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/robotics-club"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-300 hover:border-[#00A859] text-[#0B1220] font-bold text-[14px] transition-colors"
                >
                  <span>Explore TX RoboClub</span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
                <img
                  src={summaryImg}
                  alt="TechnoXian Nigeria students and mentors building robotics systems"
                  className="w-full h-[320px] sm:h-[400px] object-cover block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUR INSTITUTIONAL PILLARS + OFFICIAL PARTNERS */}
      <section className="w-full bg-[#F4F9F6] py-20 lg:py-24 border-b border-slate-200/80">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-[740px]">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41] mb-2.5">
              Our Foundation
            </p>
            <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220]">
              Built on Global Accreditation &amp; Practical Execution
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INSTITUTIONAL_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-7 rounded-2xl bg-white border border-slate-200/90 space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#ECFDF5] text-[#007A41] flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-[18px] font-extrabold text-[#0B1220]">{pillar.title}</h3>
                  <p className="text-[14px] text-slate-600 leading-relaxed">{pillar.detail}</p>
                </div>
              );
            })}
          </div>

          <div className="pt-8 border-t border-slate-200/80">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-slate-500 text-center mb-7">
              Recognized &amp; Supported by Global Technology Partners
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 items-center">
              {INSTITUTIONAL_PARTNERS.map((partner) => (
                <div
                  key={partner.name}
                  className="h-[84px] px-5 rounded-2xl bg-white border border-slate-200/90 flex items-center justify-center"
                >
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-[52px] max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 9-PHOTO COMMUNITY GALLERY */}
      <section className="w-full bg-white py-20 lg:py-24">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41] mb-2">
                In Action Across Communities
              </p>
              <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220]">
                Highlights From Our Labs &amp; Competitions
              </h2>
            </div>
            <p className="text-[14px] text-slate-500 font-semibold">
              Click any photo to view full size
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ABOUT_GALLERY.map((photo, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setLightboxImg(photo)}
                className="group relative rounded-2xl overflow-hidden border border-slate-200 bg-[#0B1220] h-[250px] sm:h-[270px] cursor-pointer text-left"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 block"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-[13px] font-bold text-white">{photo.alt}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[1000px] w-full rounded-3xl overflow-hidden bg-[#0B1220] border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                aria-label="Close photo preview"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center cursor-pointer"
              >
                <X size={20} />
              </button>
              <img
                src={lightboxImg.src}
                alt={lightboxImg.alt}
                className="w-full max-h-[78vh] object-contain bg-black block"
              />
              <p className="px-6 py-4 text-[14px] font-semibold text-slate-200">
                {lightboxImg.alt}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ModernPageLayout>
  );
}