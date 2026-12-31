import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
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
import { MEGA_MENU_SERVICES } from '../../data/homeV2Data';

const ICON_MAP = {
  school: School,
  club: Cpu,
  lab: FlaskConical,
  wrc: Trophy,
  corporate: Building2,
  community: Users,
};

export default function HomeV2Header() {
  const { user, dashboardPath } = useAuth();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e) => {
      if (megaRef.current && !megaRef.current.contains(e.target)) {
        setMegaOpen(false);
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
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-[#042F24]/95 backdrop-blur-md border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.22)]'
          : 'bg-[#042F24]/80 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-[80px] flex items-center justify-between gap-4">
        {/* Left: Brand */}
        <Link
          to="/home-v2"
          id="hv2-brand-logo"
          className="inline-flex items-center gap-3 shrink-0 group"
          aria-label="TechnoXian Nigeria Home"
        >
          <span className="inline-flex items-center bg-white px-3 py-1.5 rounded-xl shadow-sm">
            <img src={logo} alt="TechnoXian Nigeria" className="h-7 w-auto object-contain" />
          </span>
          <span className="hidden xl:inline-flex items-center px-2.5 py-1 rounded-full bg-[#F5B731]/15 border border-[#F5B731]/30 text-[#F5B731] text-[11px] font-bold tracking-wide uppercase">
            Nigeria
          </span>
        </Link>

        {/* Center: Primary Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {/* Interactive Services Mega-Menu */}
          <div className="relative" ref={megaRef}>
            <button
              id="hv2-services-trigger"
              type="button"
              aria-expanded={megaOpen}
              onClick={() => setMegaOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[14px] font-semibold transition-colors cursor-pointer ${
                megaOpen
                  ? 'bg-white/15 text-white'
                  : 'text-white/85 hover:text-white hover:bg-white/10'
              }`}
            >
              <span>Our Services</span>
              <ChevronDown
                size={15}
                className={`transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {megaOpen && (
              <div
                id="hv2-services-megamenu"
                className="absolute left-0 top-[calc(100%+14px)] w-[660px] rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_24px_60px_-16px_rgba(4,47,36,0.38)] overflow-hidden"
              >
                <div className="p-5 grid grid-cols-2 gap-3">
                  {MEGA_MENU_SERVICES.map((item) => {
                    const Icon = ICON_MAP[item.iconKey] || Cpu;
                    return (
                      <Link
                        key={item.title}
                        to={item.to}
                        onClick={() => setMegaOpen(false)}
                        className="group p-3.5 rounded-xl hover:bg-[#F7F5EE] border border-transparent hover:border-[#E2E8F0] transition-colors flex items-start gap-3"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#007A41] group-hover:bg-[#00A859] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                          <Icon size={18} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[14px] font-bold text-[#0F172A] group-hover:text-[#007A41]">
                              {item.title}
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#F5B731]/20 text-[#855800] text-[10px] font-bold uppercase tracking-wide">
                              {item.tag}
                            </span>
                          </div>
                          <p className="text-[12.5px] text-[#475569] leading-snug mt-1">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                {/* Dark bottom strip CTA */}
                <div className="bg-[#042F24] px-5 py-3.5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-white/90 text-[13px]">
                    <HelpCircle size={16} className="text-[#F5B731] shrink-0" />
                    <span>Not sure which programme fits your school or child?</span>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <Link
                      to="/faqs"
                      onClick={() => setMegaOpen(false)}
                      className="text-[13px] font-bold text-[#F5B731] hover:text-white"
                    >
                      FAQs
                    </Link>
                    <Link
                      to="/contact"
                      onClick={() => setMegaOpen(false)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#00A859] hover:bg-[#11B96A] text-white text-[12.5px] font-bold transition-colors"
                    >
                      Talk to Us <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="#find-your-path"
            className="px-3.5 py-2 rounded-full text-[14px] font-semibold text-white/85 hover:text-white hover:bg-white/10 transition-colors"
          >
            Find Your Path
          </a>
          <Link
            to="/tech-centre"
            className="px-3.5 py-2 rounded-full text-[14px] font-semibold text-white/85 hover:text-white hover:bg-white/10 transition-colors"
          >
            School Tech Centres
          </Link>
          <a
            href="#membership-plans"
            className="px-3.5 py-2 rounded-full text-[14px] font-semibold text-white/85 hover:text-white hover:bg-white/10 transition-colors"
          >
            Plans
          </a>
          <Link
            to="/about"
            className="px-3.5 py-2 rounded-full text-[14px] font-semibold text-white/85 hover:text-white hover:bg-white/10 transition-colors"
          >
            About Us
          </Link>
          <Link
            to="/contact"
            className="px-3.5 py-2 rounded-full text-[14px] font-semibold text-white/85 hover:text-white hover:bg-white/10 transition-colors"
          >
            Contact
          </Link>
        </nav>

        {/* Right: High-Contrast Actions */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Link
            id="hv2-portal-btn"
            to={user ? dashboardPath : '/login'}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/25 text-white hover:bg-white/10 text-[13.5px] font-bold transition-colors"
          >
            {user ? <LayoutDashboard size={15} /> : <LogIn size={15} />}
            <span>{user ? 'Dashboard' : 'Portal Sign In'}</span>
          </Link>
          <Link
            id="hv2-register-btn"
            to="/register"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#F5B731] text-[#042F24] text-[13.5px] font-extrabold transition-colors shadow-sm"
          >
            <span>Get Started</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          id="hv2-mobile-toggle"
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#042F24] border-t border-white/10 px-5 pt-4 pb-6 max-h-[calc(100vh-80px)] overflow-y-auto space-y-5">
          <div className="space-y-1.5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F5B731] px-2 pb-1">
              Our Services
            </p>
            {MEGA_MENU_SERVICES.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/10 text-white"
              >
                <span className="text-[14px] font-semibold">{item.title}</span>
                <span className="text-[11px] font-bold text-[#F5B731]">{item.tag}</span>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
            <a
              href="#find-your-path"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl text-[14px] font-semibold text-white/90 hover:bg-white/10"
            >
              Find Your Path
            </a>
            <a
              href="#membership-plans"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl text-[14px] font-semibold text-white/90 hover:bg-white/10"
            >
              Plans
            </a>
            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl text-[14px] font-semibold text-white/90 hover:bg-white/10"
            >
              About Us
            </Link>
            <Link
              to="/faqs"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl text-[14px] font-semibold text-white/90 hover:bg-white/10"
            >
              FAQs
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl text-[14px] font-semibold text-white/90 hover:bg-white/10"
            >
              Contact Us
            </Link>
            <Link
              to="/volunteer"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl text-[14px] font-semibold text-white/90 hover:bg-white/10"
            >
              Volunteer
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-2.5 pt-2 border-t border-white/10">
            <Link
              to={user ? dashboardPath : '/login'}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-white/25 text-white font-bold text-[14px]"
            >
              {user ? <LayoutDashboard size={16} /> : <LogIn size={16} />}
              {user ? 'Dashboard' : 'Portal Sign In'}
            </Link>
            <Link
              to="/register"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#F5B731] text-[#042F24] font-extrabold text-[14px]"
            >
              Get Started <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
