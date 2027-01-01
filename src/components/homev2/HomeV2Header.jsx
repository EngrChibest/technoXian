import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Cpu,
  FlaskConical,
  HelpCircle,
  LayoutDashboard,
  LogIn,
  Menu,
  School,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import logo from '../../assets/images/nav-logo.png';
import { useAuth } from '../../context/AuthContext';
import { SERVICE_CATALOG } from '../../data/homeV2Data';

const SERVICE_ICONS = {
  'tech-centre': School,
  roboclub: Cpu,
  wrc: Trophy,
  'nxr-lab': FlaskConical,
  corporate: Building2,
  community: Users,
};

export default function HomeV2Header() {
  const { user, dashboardPath } = useAuth();
  const { pathname } = useLocation();
  const isActive = (path) => pathname === path;
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-[0_8px_32px_-12px_rgba(11,18,32,0.12)]'
          : 'bg-white/85 backdrop-blur-lg border-b border-slate-200/60'
      }`}
    >
      {/* Top Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[3px] w-full bg-[#00A859] origin-left absolute top-0 left-0 right-0"
      />

      <div className="w-full max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Brand Logo directly on crisp frosted white */}
        <Link
          to="/"
          id="hv2-brand-logo"
          className="inline-flex items-center gap-2.5 shrink-0"
          aria-label="TechnoXian Nigeria Home"
        >
          <img src={logo} alt="TechnoXian Nigeria" className="h-9 w-auto object-contain" />
        </Link>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {/* Interactive Services Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              id="hv2-services-trigger"
              type="button"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[14px] font-semibold transition-colors cursor-pointer ${
                servicesOpen
                  ? 'bg-[#ECFDF5] text-[#007A41]'
                  : 'text-slate-700 hover:text-[#0B1220] hover:bg-slate-100'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                size={15}
                className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  id="hv2-services-megamenu"
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="absolute left-0 top-[calc(100%+12px)] w-[680px] rounded-2xl bg-white border border-slate-200 shadow-[0_24px_60px_-18px_rgba(11,18,32,0.22)] overflow-hidden"
                >
                  <div className="p-4 grid grid-cols-2 gap-2.5">
                    {SERVICE_CATALOG.map((item) => {
                      const Icon = SERVICE_ICONS[item.id] || Cpu;
                      return (
                        <Link
                          key={item.id}
                          to={item.primaryCta.to}
                          onClick={() => setServicesOpen(false)}
                          className="group p-3.5 rounded-xl hover:bg-[#F4F9F6] border border-transparent hover:border-[#00A859]/25 transition-all flex items-start gap-3"
                        >
                          <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#007A41] group-hover:bg-[#00A859] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                            <Icon size={18} />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-[14px] font-bold text-[#0B1220] group-hover:text-[#007A41]">
                                {item.title}
                              </span>
                            </div>
                            <p className="text-[12.5px] text-slate-600 leading-snug mt-0.5 line-clamp-2">
                              {item.tagline}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="bg-[#0B1220] px-5 py-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-slate-300 text-[13px]">
                      <HelpCircle size={15} className="text-[#14C870] shrink-0" />
                      <span>Need help choosing a programme for your school or child?</span>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <Link
                        to="/faqs"
                        onClick={() => setServicesOpen(false)}
                        className="text-[13px] font-bold text-white hover:text-[#14C870]"
                      >
                        FAQs
                      </Link>
                      <Link
                        to="/contact"
                        onClick={() => setServicesOpen(false)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#00A859] hover:bg-[#11B96A] text-white text-[12.5px] font-bold transition-colors"
                      >
                        Contact Us <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/tech-centre"
            className={`px-3.5 py-2 rounded-full text-[14px] font-semibold transition-colors ${
              isActive('/tech-centre') || isActive('/school-tech-centres')
                ? 'bg-[#ECFDF5] text-[#007A41]'
                : 'text-slate-700 hover:text-[#0B1220] hover:bg-slate-100'
            }`}
          >
            School Tech Centres
          </Link>
          <Link
            to="/robotics-competition"
            className={`px-3.5 py-2 rounded-full text-[14px] font-semibold transition-colors ${
              isActive('/robotics-competition')
                ? 'bg-[#ECFDF5] text-[#007A41]'
                : 'text-slate-700 hover:text-[#0B1220] hover:bg-slate-100'
            }`}
          >
            WRC Arenas
          </Link>
          <Link
            to="/robotics-club"
            className={`px-3.5 py-2 rounded-full text-[14px] font-semibold transition-colors ${
              isActive('/robotics-club')
                ? 'bg-[#ECFDF5] text-[#007A41]'
                : 'text-slate-700 hover:text-[#0B1220] hover:bg-slate-100'
            }`}
          >
            RoboClub
          </Link>
          <Link
            to="/about"
            className={`px-3.5 py-2 rounded-full text-[14px] font-semibold transition-colors ${
              isActive('/about')
                ? 'bg-[#ECFDF5] text-[#007A41]'
                : 'text-slate-700 hover:text-[#0B1220] hover:bg-slate-100'
            }`}
          >
            About
          </Link>
          <Link
            to="/contact"
            className={`px-3.5 py-2 rounded-full text-[14px] font-semibold transition-colors ${
              isActive('/contact')
                ? 'bg-[#ECFDF5] text-[#007A41]'
                : 'text-slate-700 hover:text-[#0B1220] hover:bg-slate-100'
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Link
            id="hv2-portal-btn"
            to={user ? dashboardPath : '/login'}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-300 text-[#0B1220] hover:border-[#00A859] hover:text-[#007A41] hover:bg-[#ECFDF5]/60 text-[13.5px] font-bold transition-colors"
          >
            {user ? <LayoutDashboard size={15} /> : <LogIn size={15} />}
            <span>{user ? 'Dashboard' : 'Portal Sign In'}</span>
          </Link>
          <Link
            id="hv2-register-btn"
            to="/register"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white text-[13.5px] font-bold transition-colors shadow-[0_8px_20px_-8px_rgba(0,168,89,0.55)]"
          >
            <span>Get Started</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          id="hv2-mobile-toggle"
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-slate-100 text-[#0B1220] hover:bg-slate-200 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="lg:hidden bg-white border-t border-slate-200 overflow-hidden shadow-xl"
          >
            <div className="px-5 pt-4 pb-6 max-h-[calc(100vh-78px)] overflow-y-auto space-y-5">
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#007A41] px-2 pb-1">
                  All Services
                </p>
                {SERVICE_CATALOG.map((item) => (
                  <Link
                    key={item.id}
                    to={item.primaryCta.to}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-50 hover:bg-[#ECFDF5] text-[#0B1220]"
                  >
                    <span className="text-[14px] font-bold">{item.title}</span>
                    <span className="text-[11px] font-bold text-[#007A41]">{item.badge}</span>
                  </Link>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
                <Link
                  to="/robotics-competition"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-[14px] font-semibold text-slate-700 hover:bg-slate-100"
                >
                  WRC Arenas
                </Link>
                <Link
                  to="/robotics-club"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-[14px] font-semibold text-slate-700 hover:bg-slate-100"
                >
                  RoboClub
                </Link>
                <Link
                  to="/about"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-[14px] font-semibold text-slate-700 hover:bg-slate-100"
                >
                  About Us
                </Link>
                <Link
                  to="/faqs"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-[14px] font-semibold text-slate-700 hover:bg-slate-100"
                >
                  FAQs
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-[14px] font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Contact
                </Link>
                <Link
                  to="/volunteer"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-[14px] font-semibold text-slate-700 hover:bg-slate-100"
                >
                  Volunteer
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-200">
                <Link
                  to={user ? dashboardPath : '/login'}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-slate-300 text-[#0B1220] font-bold text-[14px]"
                >
                  {user ? <LayoutDashboard size={16} /> : <LogIn size={16} />}
                  {user ? 'Dashboard' : 'Portal Sign In'}
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#00A859] text-white font-bold text-[14px]"
                >
                  Get Started <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
