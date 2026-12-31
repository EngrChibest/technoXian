import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  Pause,
  Phone,
  Play,
  ShieldCheck,
  Volume2,
  VolumeX,
  Wallet,
  X,
} from 'lucide-react';
import HomeV2Header from '../components/homev2/HomeV2Header';
import HomeV2Hero from '../components/homev2/HomeV2Hero';
import HomeV2PathwayFinder from '../components/homev2/HomeV2PathwayFinder';
import HomeV2Services from '../components/homev2/HomeV2Services';
import HomeV2Footer from '../components/homev2/HomeV2Footer';
import NewsData from '../components/sections/home/NewsData';
import promoVideo from '../assets/images/section/nxrlab/competition.mp4';
import { PARTNER_TECH_CENTRES } from '../data/techCentreData';
import {
  HOME_FAQS,
  HOME_GALLERY,
  HOME_TESTIMONIALS,
  INSTITUTIONAL_PARTNERS,
  MEMBERSHIP_PLANS,
  ONBOARDING_STEPS,
} from '../data/homeV2Data';

export default function HomePreview() {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [lightboxImg, setLightboxImg] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);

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
      'TechnoXian Nigeria empowers learners aged 7–17+, schools, universities, and organizations with Co-Branded School Tech Centres, TX RoboClub, NXR Innovation Labs, and the World Robotics Championship.'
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

  const prevTestimonial = () =>
    setTestimonialIdx((i) => (i - 1 + HOME_TESTIMONIALS.length) % HOME_TESTIMONIALS.length);
  const nextTestimonial = () =>
    setTestimonialIdx((i) => (i + 1) % HOME_TESTIMONIALS.length);

  const activeTestimonial = HOME_TESTIMONIALS[testimonialIdx];
  const featuredNews = NewsData.slice(0, 3);

  return (
    <div className="tx-home-v2 w-full min-h-screen bg-white text-[#0F172A] overflow-x-clip">
      <HomeV2Header />

      <main className="w-full">
        {/* 1. FULL-WIDTH HERO + 4-METRIC TRUST BAR */}
        <HomeV2Hero />

        {/* 2. INTERACTIVE "FIND WHAT YOU NEED" AUDIENCE PATHWAYS */}
        <HomeV2PathwayFinder />

        {/* 3. FIVE CORE SERVICES — NUMBERED FULL-WIDTH SHOWCASE */}
        <HomeV2Services />

        {/* 4. HOW IT WORKS + SCHOOL TECH CENTRE & JAYPECSTAR SPOTLIGHT */}
        <section className="w-full bg-white py-20 lg:py-24 border-b border-[#E2E8F0]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
            {/* 4-Step Delivery Process */}
            <div>
              <div className="max-w-[740px] mb-10">
                <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-[#007A41] mb-3">
                  Simple, Transparent Onboarding
                </p>
                <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#042F24]">
                  From First Inquiry to Active Classes in Four Clear Steps
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {ONBOARDING_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[30px] font-extrabold text-[#00A859] leading-none block mb-4">
                        {item.step}
                      </span>
                      <h3 className="text-[18px] font-extrabold text-[#0F172A] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-[14px] text-[#475569] leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Co-Branded School Tech Centre Highlight Box */}
            <div className="rounded-3xl bg-[#042F24] text-white p-8 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-[#F5B731]">
                  Spotlight · Co-Branded School Tech Centres
                </p>
                <h3 className="text-[28px] sm:text-[36px] font-extrabold text-white leading-tight">
                  Your School Brings the Space. TechnoXian Brings the Business.
                </h3>
                <p className="text-[15.5px] text-white/80 leading-relaxed">
                  Turn underutilized classrooms after school, on Saturdays, and during holidays into
                  a recurring revenue stream—with zero capital outlay on our Hub Model or full
                  ownership on our Franchise Model.
                </p>

                <div className="grid sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-5 rounded-2xl bg-white/[0.08] border border-white/15">
                    <div className="flex items-center gap-2 text-[#F5B731] font-bold text-[12px] uppercase tracking-wider mb-1.5">
                      <Wallet size={15} />
                      <span>Hub Model (Recommended)</span>
                    </div>
                    <p className="text-[22px] font-extrabold text-white">₦0 Upfront · 75/25 Split</p>
                    <p className="text-[13px] text-white/75 mt-1.5 leading-relaxed">
                      Over <strong>₦4.2M/year</strong> passive school income at 40 students.
                      TechnoXian funds instructors, kits, marketing &amp; Paystack ops.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-white/[0.08] border border-white/15">
                    <div className="flex items-center gap-2 text-[#34D399] font-bold text-[12px] uppercase tracking-wider mb-1.5">
                      <ShieldCheck size={15} />
                      <span>Franchise Model</span>
                    </div>
                    <p className="text-[22px] font-extrabold text-white">₦1M Setup · 20% Royalty</p>
                    <p className="text-[13px] text-white/75 mt-1.5 leading-relaxed">
                      Collect 100% of fees with trained school staff + ₦3,000/student/term for
                      portal access, exams &amp; certification.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    id="hv2-tc-spotlight-explore"
                    to="/tech-centre"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F5B731] hover:bg-[#fbca5b] text-[#042F24] font-extrabold text-[14px] transition-colors"
                  >
                    <span>Explore Models &amp; Revenue Calculator</span>
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    id="hv2-tc-spotlight-apply"
                    to="/tech-centre-form"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-[14px] transition-colors"
                  >
                    Book 20-Min Walkthrough
                  </Link>
                </div>
              </div>

              {/* Right: Flagship Partner Card (Jaypecstar Academy) */}
              <div className="lg:col-span-5">
                {PARTNER_TECH_CENTRES.map((centre) => (
                  <div
                    key={centre.centreCode}
                    className="rounded-2xl bg-white text-[#0F172A] p-7 space-y-4 shadow-xl"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#007A41] text-[12px] font-bold">
                        <Building2 size={14} />
                        Flagship Partner Centre
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-[#042F24] text-white text-[11px] font-bold">
                        {centre.centreCode}
                      </span>
                    </div>

                    <h4 className="text-[22px] font-extrabold text-[#042F24] leading-snug">
                      {centre.designation}
                    </h4>

                    <p className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#475569]">
                      <MapPin size={15} className="text-[#00A859]" />
                      <span>{centre.location}</span>
                    </p>

                    <p className="text-[14px] text-[#475569] leading-relaxed">
                      {centre.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {centre.programs.map((prog) => (
                        <span
                          key={prog}
                          className="px-3 py-1 rounded-full bg-[#F7F5EE] border border-[#E5E0D0] text-[12px] font-semibold text-[#334155]"
                        >
                          {prog}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-[#E2E8F0]">
                      <Link
                        to="/tech-centre-form"
                        className="inline-flex items-center gap-1.5 text-[14px] font-extrabold text-[#007A41] hover:text-[#00A859]"
                      >
                        Make your school our next flagship centre &rarr;
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. MEMBERSHIP & CLUB PLANS */}
        <section id="membership-plans" className="w-full bg-[#F8FAFC] py-20 lg:py-24 border-b border-[#E2E8F0]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div className="max-w-[700px]">
                <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-[#007A41] mb-3">
                  Choose the Freedom You Need
                </p>
                <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#042F24]">
                  RoboClub &amp; Membership Plans
                </h2>
              </div>
              <p className="text-[15px] text-[#475569] max-w-[440px] leading-relaxed">
                Whether joining as an individual student, a 10+ member institutional RoboClub, or a
                corporate sponsor, every plan includes official portal access and certification.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {MEMBERSHIP_PLANS.map((plan) => (
                <article
                  key={plan.name}
                  className={`rounded-2xl p-7 flex flex-col justify-between transition-shadow ${
                    plan.highlight
                      ? 'bg-[#042F24] text-white shadow-xl border-2 border-[#00A859]'
                      : 'bg-white text-[#0F172A] border border-[#E2E8F0] shadow-xs hover:shadow-md'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider whitespace-nowrap shrink-0 ${
                          plan.highlight
                            ? 'bg-[#F5B731] text-[#042F24]'
                            : 'bg-[#ECFDF5] text-[#007A41]'
                        }`}
                      >
                        {plan.badge}
                      </span>
                      <span
                        className={`text-[12px] font-semibold text-right ${
                          plan.highlight ? 'text-white/80' : 'text-[#64748B]'
                        }`}
                      >
                        {plan.audience}
                      </span>
                    </div>

                    <h3
                      className={`text-[21px] font-extrabold mb-5 ${
                        plan.highlight ? 'text-white' : 'text-[#042F24]'
                      }`}
                    >
                      {plan.name}
                    </h3>

                    <ul className="space-y-3 list-none mb-7">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className={`flex items-start gap-2.5 text-[13.5px] leading-snug ${
                            plan.highlight ? 'text-white/90' : 'text-[#334155]'
                          }`}
                        >
                          <CheckCircle2
                            size={16}
                            className={`shrink-0 mt-0.5 ${
                              plan.highlight ? 'text-[#34D399]' : 'text-[#00A859]'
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
                        ? 'bg-[#F5B731] hover:bg-[#fbca5b] text-[#042F24]'
                        : 'bg-[#042F24] hover:bg-[#00A859] text-white'
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight size={15} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. VIDEO SHOWCASE, TESTIMONIALS CAROUSEL & OFFICIAL PARTNERS */}
        <section id="community" className="w-full bg-[#F7F5EE] py-20 lg:py-24 border-b border-[#E5E0D0]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
            {/* Video + Testimonials Split */}
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Live Competition Video Frame */}
              <div className="lg:col-span-6">
                <div className="relative rounded-2xl overflow-hidden bg-black border border-[#DCD6C4] shadow-lg aspect-video">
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
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/65 backdrop-blur-sm text-white text-[12px] font-bold">
                    TechnoXian Competition Highlights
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

              {/* Rotating Pull-Quote Testimonials (01 / 03) */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-[#007A41]">
                    Trusted by Parents, Schools &amp; Alumni
                  </p>
                  <span className="text-[13px] font-extrabold text-[#042F24]">
                    0{testimonialIdx + 1} / 0{HOME_TESTIMONIALS.length}
                  </span>
                </div>

                <div className="p-8 rounded-2xl bg-white border border-[#E5E0D0] shadow-xs space-y-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#ECFDF5] text-[#007A41] text-[11.5px] font-bold uppercase tracking-wide">
                    {activeTestimonial.category}
                  </span>

                  <blockquote className="text-[20px] sm:text-[23px] font-bold text-[#042F24] leading-[1.45]">
                    &ldquo;{activeTestimonial.quote}&rdquo;
                  </blockquote>

                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#EFECE2]">
                    <div>
                      <p className="text-[15px] font-extrabold text-[#0F172A]">
                        {activeTestimonial.author}
                      </p>
                      <p className="text-[13px] text-[#64748B]">{activeTestimonial.role}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        id="hv2-testimonial-prev"
                        type="button"
                        onClick={prevTestimonial}
                        aria-label="Previous testimonial"
                        className="w-10 h-10 rounded-full border border-[#CBD5E1] hover:border-[#042F24] hover:bg-[#042F24] hover:text-white text-[#042F24] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ArrowLeft size={16} />
                      </button>
                      <button
                        id="hv2-testimonial-next"
                        type="button"
                        onClick={nextTestimonial}
                        aria-label="Next testimonial"
                        className="w-10 h-10 rounded-full bg-[#042F24] hover:bg-[#00A859] text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Institutional Partners Logo Strip */}
            <div className="pt-10 border-t border-[#E5E0D0]">
              <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-[#64748B] text-center mb-7">
                Global Ecosystem &amp; Institutional Partners
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center">
                {INSTITUTIONAL_PARTNERS.map((partner) => (
                  <div
                    key={partner.name}
                    className="h-[84px] px-5 rounded-xl bg-white border border-[#E5E0D0] flex items-center justify-center"
                  >
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-h-[54px] max-w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. NEWS & UPDATES + INTERACTIVE GALLERY */}
        <section id="news-gallery" className="w-full bg-white py-20 lg:py-24 border-b border-[#E2E8F0]">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
            {/* Editorial News Bento */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-[#007A41] mb-2">
                    Events &amp; Highlights
                  </p>
                  <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#042F24]">
                    News, Championships &amp; Seminars
                  </h2>
                </div>
                <Link
                  to="/robotics-competition"
                  className="inline-flex items-center gap-1.5 text-[14.5px] font-bold text-[#007A41] hover:text-[#00A859]"
                >
                  Explore All WRC Events <ArrowRight size={16} />
                </Link>
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                {/* Large Feature Card Left */}
                {featuredNews[0] && (
                  <article className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] flex flex-col">
                    <img
                      src={featuredNews[0].image}
                      alt={featuredNews[0].title}
                      className="w-full h-[280px] sm:h-[320px] object-cover block"
                    />
                    <div className="p-7 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-4 text-[12.5px] font-semibold text-[#64748B]">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar size={14} className="text-[#00A859]" />
                            {featuredNews[0].date}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin size={14} className="text-[#00A859]" />
                            {featuredNews[0].location}
                          </span>
                        </div>
                        <h3 className="text-[22px] font-extrabold text-[#042F24]">
                          {featuredNews[0].title}
                        </h3>
                        <p className="text-[14.5px] text-[#475569] leading-relaxed">
                          {featuredNews[0].description}
                        </p>
                      </div>
                      <Link
                        to="/robotics-competition"
                        className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#007A41] hover:text-[#00A859]"
                      >
                        Learn more about WRC <ArrowRight size={15} />
                      </Link>
                    </div>
                  </article>
                )}

                {/* 2 Stacked Landscape Cards Right */}
                <div className="lg:col-span-6 flex flex-col gap-6">
                  {featuredNews.slice(1, 3).map((item) => (
                    <article
                      key={item.id}
                      className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] grid sm:grid-cols-12 flex-1"
                    >
                      <div className="sm:col-span-5">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-[200px] sm:h-full object-cover block"
                        />
                      </div>
                      <div className="sm:col-span-7 p-6 flex flex-col justify-center space-y-2.5">
                        <div className="flex flex-wrap items-center gap-3 text-[12px] font-semibold text-[#64748B]">
                          <span className="inline-flex items-center gap-1">
                            <Calendar size={13} className="text-[#00A859]" />
                            {item.date}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin size={13} className="text-[#00A859]" />
                            {item.location}
                          </span>
                        </div>
                        <h3 className="text-[19px] font-extrabold text-[#042F24]">{item.title}</h3>
                        <p className="text-[13.5px] text-[#475569] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            {/* Full-Width Photo Mosaic Gallery */}
            <div>
              <div className="flex items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-[#007A41] mb-1.5">
                    Inside TechnoXian Nigeria
                  </p>
                  <h3 className="text-[26px] sm:text-[30px] font-extrabold text-[#042F24]">
                    Community &amp; Championship Gallery
                  </h3>
                </div>
                <p className="hidden sm:block text-[13px] text-[#64748B]">
                  Click any photo to view full size
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {HOME_GALLERY.map((photo, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setLightboxImg(photo)}
                    className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-[#F1F5F9] border border-[#E2E8F0] cursor-pointer p-0"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 block"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. INTERACTIVE FAQ ACCORDION + DIRECT SUPPORT CARD */}
        <section id="faqs" className="w-full bg-white py-20 lg:py-24">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-[720px] mb-12">
              <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-[#007A41] mb-3">
                Frequently Asked Questions
              </p>
              <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#042F24]">
                Quick Answers for Parents, Schools &amp; Teams
              </h2>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* 2/3 Accordion */}
              <div className="lg:col-span-8 space-y-3">
                {HOME_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-2xl bg-[#F4F8F6] border border-[#DCEAE3] overflow-hidden"
                    >
                      <button
                        id={`hv2-faq-btn-${idx}`}
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <span className="text-[16px] font-bold text-[#042F24] leading-snug">
                          {faq.question}
                        </span>
                        <ChevronDown
                          size={20}
                          className={`text-[#007A41] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-5 pt-0 text-[14.5px] text-[#334155] leading-relaxed border-t border-[#DCEAE3]/60">
                          <p className="pt-4">{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}

                <div className="pt-3">
                  <Link
                    to="/faqs"
                    className="inline-flex items-center gap-1.5 text-[14.5px] font-bold text-[#007A41] hover:text-[#00A859]"
                  >
                    Read all FAQs <ArrowRight size={15} />
                  </Link>
                </div>
              </div>

              {/* 1/3 Direct Support Card */}
              <aside className="lg:col-span-4 rounded-2xl bg-[#042F24] text-white p-8 space-y-5">
                <p className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-[#F5B731]">
                  Direct Support Desk
                </p>
                <h3 className="text-[24px] font-extrabold text-white leading-snug">
                  Need Help Choosing the Right Programme?
                </h3>
                <p className="text-[14.5px] text-white/80 leading-relaxed">
                  Reach our Abuja partnerships and admissions team directly for school walkthroughs,
                  club registrations, or NXR Lab inquiries.
                </p>

                <div className="space-y-3 pt-2 text-[14px]">
                  <a
                    href="tel:09160605054"
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white transition-colors"
                  >
                    <Phone size={18} className="text-[#F5B731] shrink-0" />
                    <span className="font-semibold">0916 060 5054 / 0915 644 4478</span>
                  </a>
                  <a
                    href="mailto:info@technoxiannigeria.ng"
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white transition-colors"
                  >
                    <Mail size={18} className="text-[#F5B731] shrink-0" />
                    <span className="font-semibold break-all">info@technoxiannigeria.ng</span>
                  </a>
                </div>

                <div className="pt-2 space-y-2.5">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#F5B731] hover:bg-[#fbca5b] text-[#042F24] font-extrabold text-[14px] transition-colors"
                  >
                    <span>Send Us a Message</span>
                    <ArrowRight size={15} />
                  </Link>
                  <Link
                    to="/login"
                    className="inline-flex items-center justify-center w-full py-3 rounded-full border border-white/25 hover:bg-white/10 text-white font-bold text-[13.5px] transition-colors"
                  >
                    Go to Student / Staff Portal
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      {/* 9. PRE-FOOTER CTA + FULL-WIDTH FOOTER WITH LIVE NEWSLETTER */}
      <HomeV2Footer />

      {/* Gallery Lightbox Modal */}
      {lightboxImg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImg.alt}
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <div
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
          </div>
        </div>
      )}
    </div>
  );
}
