import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
  Quote,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import HomeV2Header from '../components/homev2/HomeV2Header';
import HomeV2Hero from '../components/homev2/HomeV2Hero';
import HomeV2ServiceExplorer from '../components/homev2/HomeV2ServiceExplorer';
import HomeV2WrcArenas from '../components/homev2/HomeV2WrcArenas';
import HomeV2TechCentreTeaser from '../components/homev2/HomeV2TechCentreTeaser';
import HomeV2Footer from '../components/homev2/HomeV2Footer';
import PartnerLogoMarquee from '../components/homev2/PartnerLogoMarquee';
import NewsData from '../components/sections/home/NewsData';
import promoVideo from '../assets/images/section/nxrlab/competition.mp4';
import { usePublicSiteCms } from '../utils/siteCms';
import {
  HOME_FAQS,
  HOME_GALLERY,
  HOME_TESTIMONIALS,
  IMPACT_STATS,
  MEMBERSHIP_PLANS,
} from '../data/homeV2Data';

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frameId;
    const duration = 900;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString('en-NG')}
      {suffix}
    </span>
  );
}

export default function HomePreview() {
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);
  const cms = usePublicSiteCms();

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'TechnoXian Nigeria — Robotics, Coding, AI & School Tech Centres';

    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc ? metaDesc.getAttribute('content') : null;
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'TechnoXian Nigeria empowers learners aged 7+, schools, universities, and organizations with Co-Branded School Tech Centres, TX RoboClub, NXR Innovation Labs, and the World Robotics Championship.'
    );

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc !== null) {
        metaDesc.setAttribute('content', prevDesc);
      }
    };
  }, []);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  // Merge live admin CMS content seamlessly with built-in defaults
  const cmsEvents = (cms.events || []).map((e) => ({
    id: `cms-event-${e.id}`,
    image: e.imageUrl,
    date: e.date,
    location: e.location,
    title: e.title,
    description: e.description,
    linkUrl: e.linkUrl || '',
  }));

  const featuredNews =
    cmsEvents.length > 0 && !cms.settings?.includeDefaultEvents
      ? cmsEvents.slice(0, 6)
      : [...cmsEvents, ...NewsData].slice(0, Math.max(3, Math.min(6, cmsEvents.length + 3)));

  const liveStories =
    cms.stories && cms.stories.length > 0 ? cms.stories : HOME_TESTIMONIALS;

  const cmsHomeGallery = (cms.gallery || [])
    .filter((g) => g.placement === 'both' || g.placement === 'home')
    .map((g) => ({ src: g.imageUrl, alt: g.caption, id: `cms-gal-${g.id}` }));

  const liveGallery =
    cmsHomeGallery.length > 0 && !cms.settings?.includeDefaultGallery
      ? cmsHomeGallery
      : [...cmsHomeGallery, ...HOME_GALLERY];

  return (
    <div className="tx-home-v2 w-full min-h-screen bg-white text-[#0B1220] overflow-x-clip">
      <HomeV2Header />

      <main className="w-full">
        {/* 1. UNIQUE LIGHT-FIRST KINETIC SPLIT HERO + ROLE QUICK-LAUNCHER + MARQUEE */}
        <HomeV2Hero />

        {/* 2. INTERACTIVE FILTERABLE SERVICE EXPLORER BENTO GRID */}
        <HomeV2ServiceExplorer />

        {/* 3. CO-BRANDED SCHOOL TECH CENTRES LIVE REVENUE PREVIEW */}
        <HomeV2TechCentreTeaser />

        {/* 4. INTERACTIVE WORLD ROBOTICS CHAMPIONSHIP ARENAS */}
        <HomeV2WrcArenas />

        {/* 5. ANIMATED IMPACT METRICS + OFFICIAL INSTITUTIONAL PARTNERS */}
        <section className="w-full bg-white py-16 lg:py-20 border-b border-slate-200/80">
          <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {IMPACT_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 text-center"
                >
                  <p className="text-[34px] sm:text-[42px] font-extrabold text-[#00A859] leading-none tracking-[-0.03em]">
                    <AnimatedCounter value={stat.number} suffix={stat.suffix} />
                  </p>
                  <p className="text-[13.5px] font-bold text-slate-600 mt-2.5">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <PartnerLogoMarquee surface="white" cardBg="bg-[#F8FAFC]" />
          </div>
        </section>

        {/* 6. MODERN MEMBERSHIP & CLUB PLANS */}
        <section
          id="membership-plans"
          className="w-full bg-[#F8FAFC] py-20 lg:py-24 border-b border-slate-200/80"
        >
          <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-[700px]">
                <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41] mb-2.5">
                  Flexible Memberships
                </p>
                <h2 className="text-[32px] sm:text-[42px] font-extrabold text-[#0B1220]">
                  RoboClub &amp; Institutional Plans
                </h2>
              </div>
              <p className="text-[15px] text-slate-600 max-w-[440px] leading-relaxed">
                Start as an individual builder, form a 10+ student school RoboClub, or sponsor a
                corporate STEM team—all backed by our Learning Portal.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {MEMBERSHIP_PLANS.map((plan, idx) => (
                <motion.article
                  key={plan.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className={`rounded-3xl p-7 flex flex-col justify-between transition-shadow ${
                    plan.highlight
                      ? 'bg-[#0B1220] text-white shadow-xl border-2 border-[#00A859]'
                      : 'bg-white text-[#0B1220] border border-slate-200/90 shadow-xs hover:shadow-lg'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider whitespace-nowrap shrink-0 ${
                          plan.highlight
                            ? 'bg-[#00A859] text-white'
                            : 'bg-[#ECFDF5] text-[#007A41]'
                        }`}
                      >
                        {plan.badge}
                      </span>
                      <span
                        className={`text-[12px] font-semibold text-right ${
                          plan.highlight ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {plan.audience}
                      </span>
                    </div>

                    <h3
                      className={`text-[21px] font-extrabold mb-5 ${
                        plan.highlight ? 'text-white' : 'text-[#0B1220]'
                      }`}
                    >
                      {plan.name}
                    </h3>

                    <ul className="space-y-3 list-none mb-7">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className={`flex items-start gap-2.5 text-[13.5px] leading-snug ${
                            plan.highlight ? 'text-slate-200' : 'text-slate-700'
                          }`}
                        >
                          <CheckCircle2
                            size={16}
                            className={`shrink-0 mt-0.5 ${
                              plan.highlight ? 'text-[#14C870]' : 'text-[#00A859]'
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={plan.to}
                    className={`inline-flex items-center justify-center gap-2 w-full py-3 rounded-full font-extrabold text-[14px] transition-colors ${
                      plan.highlight
                        ? 'bg-[#00A859] hover:bg-[#11B96A] text-white'
                        : 'bg-[#0B1220] hover:bg-[#00A859] text-white'
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight size={15} />
                  </Link>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. COMMUNITY STORIES + LIVE COMPETITION HIGHLIGHT REEL */}
        <section id="community" className="w-full bg-white py-20 lg:py-24 border-b border-slate-200/80">
          <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
                  Stories From Our Community
                </p>
                <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220] leading-[1.12]">
                  Real Builders. Real Confidence. Real Impact.
                </h2>
                <p className="text-[15px] text-slate-600 leading-relaxed">
                  Watch highlights from TechnoXian robotics sessions and hear from parents,
                  coordinators, and alumni across Lagos and Abuja.
                </p>
                <div className="pt-2">
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white font-bold text-[14px] transition-colors"
                  >
                    <span>Join the Next Cohort</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>

              {/* Video Frame */}
              <div className="lg:col-span-7">
                <div className="relative rounded-3xl overflow-hidden bg-slate-950 border border-slate-200 shadow-lg aspect-video">
                  <video
                    ref={videoRef}
                    src={promoVideo}
                    poster={HOME_GALLERY[0].src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#0B1220]/75 backdrop-blur-md text-white text-[12px] font-bold">
                    TechnoXian Highlight Reel
                  </div>
                  <div className="absolute bottom-4 right-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause highlight video' : 'Play highlight video'}
                      className="w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center cursor-pointer"
                    >
                      {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                    </button>
                    <button
                      type="button"
                      onClick={toggleMute}
                      aria-label={isMuted ? 'Unmute highlight video' : 'Mute highlight video'}
                      className="w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center cursor-pointer"
                    >
                      {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 3-Column Testimonial Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              {liveStories.map((item, idx) => (
                <motion.article
                  key={item.id || `${item.author}-${idx}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="p-7 rounded-3xl bg-[#F8FAFC] border border-slate-200/90 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#ECFDF5] text-[#007A41] text-[11px] font-extrabold uppercase tracking-wider">
                        {item.category}
                      </span>
                      <Quote size={20} className="text-[#00A859]/40" />
                    </div>
                    <p className="text-[15.5px] font-semibold text-[#0B1220] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-4 border-t border-slate-200/80">
                    <p className="text-[14.5px] font-extrabold text-[#0B1220]">{item.author}</p>
                    <p className="text-[12.5px] text-slate-500 font-medium">{item.role}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. NEWS, EVENTS & INTERACTIVE LIGHTBOX GALLERY */}
        <section id="news-gallery" className="w-full bg-[#F8FAFC] py-20 lg:py-24 border-b border-slate-200/80">
          <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41] mb-2">
                    Events &amp; Updates
                  </p>
                  <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220]">
                    Championships, Awards &amp; Tech Seminars
                  </h2>
                </div>
                <Link
                  to="/robotics-competition"
                  className="inline-flex items-center gap-1.5 text-[14px] font-extrabold text-[#007A41] hover:text-[#00A859]"
                >
                  All WRC Events <ArrowRight size={15} />
                </Link>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {featuredNews.map((item, idx) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="rounded-3xl overflow-hidden bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow flex flex-col"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-[210px] object-cover block"
                    />
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center gap-3.5 text-[12px] font-semibold text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Calendar size={13} className="text-[#00A859]" />
                            {item.date}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={13} className="text-[#00A859]" />
                            {item.location}
                          </span>
                        </div>
                        <h3 className="text-[19px] font-extrabold text-[#0B1220]">{item.title}</h3>
                        <p className="text-[14px] text-slate-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      {item.linkUrl && (
                        <div className="pt-2">
                          {item.linkUrl.startsWith('/') ? (
                            <Link
                              to={item.linkUrl}
                              className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-[#007A41] hover:text-[#00A859]"
                            >
                              <span>Learn More</span>
                              <ArrowRight size={14} />
                            </Link>
                          ) : (
                            <a
                              href={item.linkUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[13px] font-extrabold text-[#007A41] hover:text-[#00A859]"
                            >
                              <span>Learn More</span>
                              <ArrowRight size={14} />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            {/* Interactive Gallery Grid */}
            <div>
              <div className="flex items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41] mb-1.5">
                    Inside TechnoXian
                  </p>
                  <h3 className="text-[26px] sm:text-[30px] font-extrabold text-[#0B1220]">
                    Gallery Snapshot
                  </h3>
                </div>
                <p className="hidden sm:block text-[13px] text-slate-500 font-medium">
                  Click any photo to expand
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {liveGallery.map((photo, idx) => (
                  <motion.button
                    key={photo.id || idx}
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setLightboxImg(photo)}
                    className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-200 border border-slate-200 cursor-pointer p-0 shadow-xs"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover block"
                    />
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 9. ANIMATED FAQ ACCORDION + DIRECT SUPPORT */}
        <section id="faqs" className="w-full bg-white py-20 lg:py-24">
          <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-[700px] mb-12">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41] mb-2.5">
                Frequently Asked Questions
              </p>
              <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220]">
                Answers Before You Start
              </h2>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8 space-y-3">
                {HOME_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-2xl bg-[#F8FAFC] border border-slate-200/90 overflow-hidden"
                    >
                      <button
                        id={`hv2-faq-btn-${idx}`}
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <span className="text-[16px] font-bold text-[#0B1220] leading-snug">
                          {faq.question}
                        </span>
                        <ChevronDown
                          size={20}
                          className={`text-[#00A859] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: 'easeInOut' }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 pb-5 pt-0 text-[14.5px] text-slate-600 leading-relaxed border-t border-slate-200/70">
                              <p className="pt-4">{faq.answer}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}

                <div className="pt-3">
                  <Link
                    to="/faqs"
                    className="inline-flex items-center gap-1.5 text-[14px] font-extrabold text-[#007A41] hover:text-[#00A859]"
                  >
                    View full FAQ directory <ArrowRight size={15} />
                  </Link>
                </div>
              </div>

              <aside className="lg:col-span-4 rounded-3xl bg-[#F2FBF6] border border-[#00A859]/30 p-8 space-y-5">
                <p className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
                  Direct Support Desk
                </p>
                <h3 className="text-[24px] font-extrabold text-[#0B1220] leading-snug">
                  Speak Directly With Our Abuja Team
                </h3>
                <p className="text-[14.5px] text-slate-600 leading-relaxed">
                  Questions about launching a School Tech Centre, joining a RoboClub, or accessing
                  the Learning Portal? Reach out directly.
                </p>

                <div className="space-y-3 pt-1 text-[14px]">
                  <a
                    href="tel:09160605054"
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200 hover:border-[#00A859] text-[#0B1220] transition-colors"
                  >
                    <Phone size={17} className="text-[#00A859] shrink-0" />
                    <span className="font-bold">0916 060 5054 / 0915 644 4478</span>
                  </a>
                  <a
                    href="mailto:info@technoxiannigeria.com"
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200 hover:border-[#00A859] text-[#0B1220] transition-colors"
                  >
                    <Mail size={17} className="text-[#00A859] shrink-0" />
                    <span className="font-bold break-all">info@technoxiannigeria.com</span>
                  </a>
                </div>

                <div className="pt-2 space-y-2.5">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white font-extrabold text-[14px] transition-colors"
                  >
                    <span>Send a Message</span>
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center w-full py-3 rounded-full bg-white border border-slate-300 hover:border-[#0B1220] text-[#0B1220] font-bold text-[13.5px] transition-colors"
                  >
                    Student / Staff Portal Sign In
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <HomeV2Footer />

      {/* Animated Gallery Lightbox */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxImg.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxImg(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-[1000px] w-full rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                aria-label="Close image preview"
                className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center cursor-pointer"
              >
                <X size={20} />
              </button>
              <img
                src={lightboxImg.src}
                alt={lightboxImg.alt}
                className="w-full max-h-[82vh] object-contain block"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
