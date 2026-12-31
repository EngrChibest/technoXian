import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import logo from '../../assets/images/nav-logo.png';
import { EMAIL_REGEX, submitFormToDatabase } from '../../utils/formApi';

export default function HomeV2Footer() {
  const [formData, setFormData] = useState({ fullName: '', email: '' });
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const currentYear = new Date().getFullYear();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });

    if (!formData.fullName.trim()) {
      setStatus({ type: 'error', message: 'Please enter your name.' });
      return;
    }
    if (!formData.email.trim() || !EMAIL_REGEX.test(formData.email.trim())) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setSubmitting(true);
    const result = await submitFormToDatabase('newsletter', formData, honeypot);
    setSubmitting(false);

    if (result.ok) {
      setFormData({ fullName: '', email: '' });
      setStatus({
        type: 'success',
        message: result.message || 'Thank you for subscribing to TechnoXian updates!',
      });
    } else {
      setStatus({
        type: 'error',
        message: result.message || 'Unable to subscribe right now. Please try again.',
      });
    }
  };

  return (
    <footer className="w-full bg-[#0B1220] text-white border-t border-white/10">
      {/* Full-Width Call-to-Action Strip */}
      <div className="w-full border-b border-white/10 bg-[#0F1A2E]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="max-w-[700px] space-y-2.5"
          >
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#14C870]">
              Get Started With TechnoXian Nigeria
            </p>
            <h2 className="text-[28px] sm:text-[36px] font-extrabold text-white leading-tight">
              Launch Robotics, Coding &amp; AI at Your School or Enroll Your Child Today.
            </h2>
          </motion.div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              id="hv2-footer-partner-cta"
              to="/tech-centre-form"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A859] hover:bg-[#11B96A] text-white font-extrabold text-[14px] transition-colors shadow-sm"
            >
              <span>Partner Your School</span>
              <ArrowRight size={16} />
            </Link>
            <Link
              id="hv2-footer-register-cta"
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-100 text-[#0B1220] font-extrabold text-[14px] transition-colors"
            >
              <span>Register Student / Club</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 pb-10">
        <div className="grid lg:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Brand + Live Newsletter */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/home-v2" className="inline-flex items-center bg-white px-3.5 py-2 rounded-xl">
              <img src={logo} alt="TechnoXian Nigeria" className="h-7 w-auto object-contain" />
            </Link>
            <p className="text-[14.5px] text-slate-300 leading-relaxed max-w-[440px]">
              TechnoXian Nigeria connects schools, families, universities, and corporate partners
              with world-class Robotics, Coding, AI, UI/UX, IoT, and international championship
              pathways.
            </p>

            <form onSubmit={handleSubscribe} noValidate className="space-y-2.5 max-w-[460px] pt-1">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#14C870]">
                Newsletter · Bootcamps &amp; WRC Alerts
              </p>

              <div className="sr-only" aria-hidden="true">
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5">
                <input
                  id="hv2-newsletter-name"
                  type="text"
                  placeholder="Your Name"
                  value={formData.fullName}
                  onChange={(e) => setFormData((p) => ({ ...p, fullName: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.07] border border-white/15 text-white placeholder:text-slate-400 text-[13.5px] outline-none focus:border-[#14C870]"
                />
                <input
                  id="hv2-newsletter-email"
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.07] border border-white/15 text-white placeholder:text-slate-400 text-[13.5px] outline-none focus:border-[#14C870]"
                />
              </div>

              <button
                id="hv2-newsletter-submit"
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#00A859] hover:bg-[#11B96A] disabled:opacity-60 text-white font-bold text-[13.5px] transition-colors cursor-pointer"
              >
                <Send size={14} />
                <span>{submitting ? 'Subscribing...' : 'Subscribe'}</span>
              </button>

              {status.message && (
                <p
                  role="status"
                  className={`text-[13px] font-semibold flex items-center gap-1.5 ${
                    status.type === 'success' ? 'text-[#14C870]' : 'text-red-300'
                  }`}
                >
                  {status.type === 'success' && <CheckCircle2 size={15} />}
                  <span>{status.message}</span>
                </p>
              )}
            </form>
          </div>

          {/* 3 Organized Link Columns */}
          <div className="lg:col-span-7 grid sm:grid-cols-3 gap-8">
            <div>
              <h3 className="text-[12.5px] font-extrabold uppercase tracking-[0.14em] text-[#14C870] mb-4">
                Services
              </h3>
              <ul className="space-y-2.5 text-[14px] list-none">
                {[
                  { label: 'School Tech Centres', to: '/tech-centre' },
                  { label: 'TX RoboClub', to: '/robotics-club' },
                  { label: 'NXR Innovation Lab', to: '/nxr-lab' },
                  { label: 'World Robotics Championship', to: '/robotics-competition' },
                  { label: 'Corporate RoboClub', to: '/corporate-club' },
                  { label: 'Techno-Entrepreneurship', to: '/enterpreneurship' },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[12.5px] font-extrabold uppercase tracking-[0.14em] text-[#14C870] mb-4">
                Quick Access
              </h3>
              <ul className="space-y-2.5 text-[14px] list-none">
                {[
                  { label: 'Learning Portal Sign In', to: '/login' },
                  { label: 'Partner Your School Form', to: '/tech-centre-form' },
                  { label: 'Student / Club Registration', to: '/register' },
                  { label: 'Volunteer Application', to: '/volunteer' },
                  { label: 'About TechnoXian', to: '/about' },
                  { label: 'FAQs', to: '/faqs' },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-[12.5px] font-extrabold uppercase tracking-[0.14em] text-[#14C870] mb-4">
                Contact
              </h3>
              <ul className="space-y-3 text-[14px] text-slate-300 list-none">
                <li className="flex items-start gap-2.5">
                  <MapPin size={16} className="text-[#14C870] shrink-0 mt-1" />
                  <a
                    href="https://goo.gl/maps/GBFMVqU6aRVPsMNe9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-300 hover:text-white"
                  >
                    Abuja, Nigeria
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail size={16} className="text-[#14C870] shrink-0 mt-1" />
                  <a
                    href="mailto:info@technoxiannigeria.ng"
                    className="text-slate-300 hover:text-white break-all"
                  >
                    info@technoxiannigeria.ng
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone size={16} className="text-[#14C870] shrink-0 mt-1" />
                  <div className="space-y-0.5">
                    <a href="tel:09160605054" className="block text-slate-300 hover:text-white">
                      0916 060 5054
                    </a>
                    <a href="tel:09156444478" className="block text-slate-300 hover:text-white">
                      0915 644 4478
                    </a>
                  </div>
                </li>
              </ul>

              <div className="mt-5 pt-4 border-t border-white/10">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#14C870] hover:text-white"
                >
                  Send a Message &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-slate-400">
          <p>&copy; {currentYear} TechnoXian Nigeria. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/" className="text-slate-400 hover:text-white">
              Legacy Home
            </Link>
            <Link to="/faqs" className="text-slate-400 hover:text-white">
              FAQs
            </Link>
            <Link to="/contact" className="text-slate-400 hover:text-white">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
