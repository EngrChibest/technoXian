import React, { useState } from 'react';
import { Link } from 'react-router-dom';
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
    <div className="w-full bg-[#042F24] text-white">
      {/* Pre-Footer Conversion Banner */}
      <div className="w-full bg-white pt-4">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 -mb-16 relative z-20">
          <div className="rounded-3xl bg-[#00A859] text-white p-8 sm:p-12 lg:p-14 shadow-[0_24px_60px_-20px_rgba(4,47,36,0.45)] flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-[700px] space-y-3">
              <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-[#ECFDF5]">
                Ready to Start?
              </p>
              <h2 className="text-[28px] sm:text-[38px] font-extrabold text-white leading-tight">
                Bring Hands-On Robotics, Coding &amp; AI to Your School or Family Today.
              </h2>
              <p className="text-[15.5px] text-white/90 leading-relaxed">
                Launch a zero-CapEx Co-Branded School Tech Centre, enroll a student in TX RoboClub,
                or prepare your campus team for the World Robotics Championship.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <Link
                id="hv2-prefooter-school-cta"
                to="/tech-centre-form"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#042F24] hover:bg-[#063B2C] text-white font-extrabold text-[14.5px] transition-colors shadow-sm"
              >
                <span>Partner Your School</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                id="hv2-prefooter-student-cta"
                to="/register"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#F7F5EE] text-[#042F24] font-extrabold text-[14.5px] transition-colors"
              >
                <span>Register as Learner / Club</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Full-Width Footer */}
      <footer className="w-full bg-[#042F24] pt-28 pb-12 border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 pb-12 border-b border-white/10">
            {/* Left: Brand + Inline Newsletter */}
            <div className="lg:col-span-5 space-y-5">
              <Link to="/home-v2" className="inline-flex items-center bg-white px-3.5 py-2 rounded-xl">
                <img src={logo} alt="TechnoXian Nigeria" className="h-7 w-auto object-contain" />
              </Link>
              <p className="text-[14.5px] text-white/75 leading-relaxed max-w-[440px]">
                TechnoXian Nigeria is a global technology education platform building robotics,
                coding, AI, and engineering excellence across primary, secondary, tertiary, and
                corporate communities in Nigeria.
              </p>

              {/* Live Newsletter Form */}
              <form onSubmit={handleSubscribe} noValidate className="space-y-2.5 max-w-[460px] pt-1">
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#F5B731]">
                  Subscribe for Competition &amp; Bootcamp Updates
                </p>

                {/* Spam trap */}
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
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder:text-white/50 text-[13.5px] outline-none focus:border-[#F5B731]"
                  />
                  <input
                    id="hv2-newsletter-email"
                    type="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder:text-white/50 text-[13.5px] outline-none focus:border-[#F5B731]"
                  />
                </div>

                <button
                  id="hv2-newsletter-submit"
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#F5B731] hover:bg-[#fbca5b] disabled:opacity-60 text-[#042F24] font-extrabold text-[13.5px] transition-colors cursor-pointer"
                >
                  <Send size={14} />
                  <span>{submitting ? 'Subscribing...' : 'Subscribe'}</span>
                </button>

                {status.message && (
                  <p
                    role="status"
                    className={`text-[13px] font-semibold flex items-center gap-1.5 ${
                      status.type === 'success' ? 'text-[#34D399]' : 'text-[#FCA5A5]'
                    }`}
                  >
                    {status.type === 'success' && <CheckCircle2 size={15} />}
                    <span>{status.message}</span>
                  </p>
                )}
              </form>
            </div>

            {/* Right: 3 Structured Directory Columns */}
            <div className="lg:col-span-7 grid sm:grid-cols-3 gap-8">
              <div>
                <h3 className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#F5B731] mb-4">
                  Our Services
                </h3>
                <ul className="space-y-2.5 text-[14px] list-none">
                  {[
                    { label: 'School Tech Centres', to: '/tech-centre' },
                    { label: 'TX RoboClub', to: '/robotics-club' },
                    { label: 'NXR Innovation Lab', to: '/nxr-lab' },
                    { label: 'TechnoXian WRC', to: '/robotics-competition' },
                    { label: 'Corporate RoboClub', to: '/corporate-club' },
                    { label: 'Techno-Entrepreneurship', to: '/enterpreneurship' },
                  ].map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        className="text-white/75 hover:text-white transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#F5B731] mb-4">
                  Quick Access
                </h3>
                <ul className="space-y-2.5 text-[14px] list-none">
                  {[
                    { label: 'Learning Portal Sign In', to: '/login' },
                    { label: 'Partner Your School Form', to: '/tech-centre-form' },
                    { label: 'Student / Club Registration', to: '/register' },
                    { label: 'Volunteer With Us', to: '/volunteer' },
                    { label: 'About TechnoXian', to: '/about' },
                    { label: 'FAQs', to: '/faqs' },
                  ].map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        className="text-white/75 hover:text-white transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#F5B731] mb-4">
                  Contact Us
                </h3>
                <ul className="space-y-3 text-[14px] text-white/80 list-none">
                  <li className="flex items-start gap-2.5">
                    <MapPin size={16} className="text-[#34D399] shrink-0 mt-1" />
                    <a
                      href="https://goo.gl/maps/GBFMVqU6aRVPsMNe9"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/80 hover:text-white"
                    >
                      Abuja, Nigeria
                    </a>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Mail size={16} className="text-[#34D399] shrink-0 mt-1" />
                    <a
                      href="mailto:info@technoxiannigeria.ng"
                      className="text-white/80 hover:text-white break-all"
                    >
                      info@technoxiannigeria.ng
                    </a>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Phone size={16} className="text-[#34D399] shrink-0 mt-1" />
                    <div className="space-y-0.5">
                      <a href="tel:09160605054" className="block text-white/80 hover:text-white">
                        0916 060 5054
                      </a>
                      <a href="tel:09156444478" className="block text-white/80 hover:text-white">
                        0915 644 4478
                      </a>
                    </div>
                  </li>
                </ul>

                <div className="mt-5 pt-4 border-t border-white/10">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#F5B731] hover:text-white"
                  >
                    Send a Direct Message &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-white/60">
            <p>&copy; {currentYear} TechnoXian Nigeria. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-5">
              <Link to="/" className="text-white/60 hover:text-white">
                Current Home (Legacy)
              </Link>
              <Link to="/faqs" className="text-white/60 hover:text-white">
                FAQs
              </Link>
              <Link to="/contact" className="text-white/60 hover:text-white">
                Support
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
