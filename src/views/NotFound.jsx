import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Home, Mail } from 'lucide-react';
import ModernPageLayout from '../layouts/ModernPageLayout';

export default function NotFound() {
  return (
    <ModernPageLayout
      title="Page Not Found | TechnoXian Nigeria"
      description="The page you requested could not be found. Explore TechnoXian Nigeria programmes, School Tech Centres, RoboClub, and WRC."
    >
      <section className="w-full bg-gradient-to-b from-[#F2FBF6] via-white to-white py-24 lg:py-32">
        <div className="max-w-[780px] mx-auto px-4 sm:px-6 text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-[#ECFDF5] text-[#007A41] flex items-center justify-center mx-auto">
            <Compass size={30} />
          </div>
          <p className="text-[12px] font-extrabold uppercase tracking-[0.18em] text-[#007A41]">
            404 · Route Not Found
          </p>
          <h1 className="text-[36px] sm:text-[48px] font-extrabold text-[#0B1220] leading-tight tracking-[-0.03em]">
            This arena doesn&apos;t exist yet.
          </h1>
          <p className="text-[16px] text-slate-600 leading-relaxed max-w-[540px] mx-auto">
            The link may have moved or been mistyped. Jump back to the homepage or explore our
            active robotics, coding, and school partnership programmes below.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white font-extrabold text-[14px] transition-colors shadow-sm"
            >
              <Home size={16} />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/tech-centre"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0B1220] font-bold text-[14px] transition-colors"
            >
              <span>School Tech Centres</span>
              <ArrowRight size={15} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-slate-300 hover:border-[#00A859] text-[#0B1220] font-bold text-[14px] transition-colors"
            >
              <Mail size={15} className="text-[#00A859]" />
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </ModernPageLayout>
  );
}
