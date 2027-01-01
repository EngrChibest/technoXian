import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  FlaskConical,
  LogIn,
  Mail,
  MapPin,
  Phone,
  School,
  Send,
} from 'lucide-react';
import ModernPageLayout from '../layouts/ModernPageLayout';
import { EMAIL_REGEX, submitFormToDatabase } from '../utils/formApi';

const INITIAL_STATE = { fullName: '', email: '', subject: '', message: '' };

const QUICK_ROUTES = [
  {
    icon: School,
    title: 'Partner Your School',
    detail: 'Request a Co-Branded Tech Centre proposal & walkthrough.',
    to: '/tech-centre-form',
  },
  {
    icon: FlaskConical,
    title: 'NXR Lab Inquiry',
    detail: 'Equip a secondary school, polytechnic, or university lab.',
    to: '/nxr-lab-form',
  },
  {
    icon: Building2,
    title: 'Corporate RoboClub',
    detail: 'Register an employee robotics team or CSR sponsorship.',
    to: '/corporate-form',
  },
  {
    icon: LogIn,
    title: 'Learning Portal Help',
    detail: 'Sign in to student courses, timetables, CBT & certificates.',
    to: '/login',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (values) => {
    const next = {};
    if (!values.fullName.trim()) {
      next.fullName = 'Full Name is required.';
    } else if (values.fullName.trim().length > 150) {
      next.fullName = 'Full Name cannot exceed 150 characters.';
    } else if (!isNaN(values.fullName.trim())) {
      next.fullName = 'Please enter a valid name.';
    }
    if (!values.email.trim()) {
      next.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) {
      next.subject = 'Subject is required.';
    }
    if (!values.message.trim()) {
      next.message = 'Message is required.';
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus({ type: 'error', message: 'Please correct the highlighted fields below.' });
      return;
    }

    setSubmitting(true);
    const result = await submitFormToDatabase('contact', formData, honeypot);
    setSubmitting(false);

    if (result.ok) {
      setFormData(INITIAL_STATE);
      setErrors({});
      setStatus({
        type: 'success',
        message: result.message || 'Thank you! Your message has been sent to our Abuja team.',
      });
    } else {
      if (result.errors && Object.keys(result.errors).length > 0) {
        setErrors(result.errors);
      }
      setStatus({
        type: 'error',
        message: result.message || 'Unable to submit your message right now. Please try again.',
      });
    }
  };

  return (
    <ModernPageLayout
      title="Contact Us | TechnoXian Nigeria"
      description="Contact TechnoXian Nigeria in Abuja for School Tech Centre partnerships, TX RoboClub enrollment, NXR Innovation Labs, and World Robotics Championship inquiries."
    >
      <section className="w-full bg-gradient-to-b from-[#F2FBF6] via-white to-white py-14 lg:py-20 border-b border-slate-200/80">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-[760px] space-y-4">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
              Contact TechnoXian Nigeria
            </p>
            <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-extrabold text-[#0B1220] leading-[1.08] tracking-[-0.03em]">
              Let&apos;s Talk About Your{' '}
              <span className="text-[#00A859]">School, Child, or Team.</span>
            </h1>
            <p className="text-[16px] text-slate-600 leading-relaxed max-w-[620px]">
              Have a question about launching a School Tech Centre, joining TX RoboClub, setting up
              an NXR Lab, or registering for WRC? Send us a message or reach our Abuja office
              directly.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left 5 Cols: Office Details + Direct Shortcuts */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 space-y-6"
            >
              <div className="rounded-3xl bg-[#0B1220] text-white p-7 sm:p-9 space-y-6 shadow-lg">
                <div>
                  <p className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-[#14C870]">
                    Abuja Support &amp; Partnerships Desk
                  </p>
                  <h2 className="text-[24px] font-extrabold text-white mt-1.5">
                    Direct Contact Details
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4 text-[14.5px]">
                  <a
                    href="https://goo.gl/maps/GBFMVqU6aRVPsMNe9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.06] border border-white/10 hover:border-[#14C870] transition-colors"
                  >
                    <MapPin size={19} className="text-[#14C870] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11.5px] font-bold uppercase tracking-wider text-slate-400">
                        Office Address
                      </p>
                      <p className="font-bold text-white mt-0.5">Abuja, Nigeria</p>
                    </div>
                  </a>

                  <a
                    href="mailto:info@technoxiannigeria.com"
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.06] border border-white/10 hover:border-[#14C870] transition-colors"
                  >
                    <Mail size={19} className="text-[#14C870] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-[11.5px] font-bold uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      <p className="font-bold text-white mt-0.5 break-all">
                        info@technoxiannigeria.com
                      </p>
                    </div>
                  </a>

                  <a
                    href="tel:09160605054"
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.06] border border-white/10 hover:border-[#14C870] transition-colors"
                  >
                    <Phone size={19} className="text-[#14C870] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11.5px] font-bold uppercase tracking-wider text-slate-400">
                        Phone &amp; WhatsApp
                      </p>
                      <p className="font-bold text-white mt-0.5">0916 060 5054 · 0915 644 4478</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/[0.06] border border-white/10">
                    <Clock size={19} className="text-[#14C870] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[11.5px] font-bold uppercase tracking-wider text-slate-400">
                        Opening Hours
                      </p>
                      <p className="font-bold text-white mt-0.5">Monday – Friday: 9:00 AM – 5:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Routing Cards */}
              <div className="grid sm:grid-cols-2 gap-3.5">
                {QUICK_ROUTES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.title}
                      to={item.to}
                      className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-[#00A859] transition-all space-y-2 shadow-xs"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#ECFDF5] text-[#007A41] group-hover:bg-[#00A859] group-hover:text-white flex items-center justify-center transition-colors">
                        <Icon size={17} />
                      </div>
                      <p className="text-[14.5px] font-extrabold text-[#0B1220] group-hover:text-[#007A41] flex items-center gap-1">
                        <span>{item.title}</span>
                        <ArrowRight size={13} />
                      </p>
                      <p className="text-[12.5px] text-slate-600 leading-snug">{item.detail}</p>
                    </Link>
                  );
                })}
              </div>
            </motion.div>

            {/* Right 7 Cols: Modern Direct Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-7 rounded-3xl bg-white border border-slate-200/90 p-7 sm:p-10 shadow-[0_18px_48px_-24px_rgba(11,18,32,0.14)]"
            >
              <div className="space-y-1.5 mb-7">
                <h2 className="text-[26px] font-extrabold text-[#0B1220]">Drop Us a Line</h2>
                <p className="text-[14.5px] text-slate-600">
                  Fill out the form below and our team will respond promptly.
                </p>
              </div>

              {status.message && (
                <div
                  role="status"
                  className={`mb-6 p-4 rounded-2xl border flex items-start gap-3 text-[14px] font-semibold ${
                    status.type === 'success'
                      ? 'bg-[#ECFDF5] border-[#00A859]/35 text-[#007A41]'
                      : 'bg-red-50 border-red-200 text-red-700'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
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

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-[13px] font-bold text-[#0B1220] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={`w-full px-4 py-3.5 rounded-xl bg-[#F8FAFC] border text-[14.5px] text-[#0B1220] outline-none transition-colors ${
                        errors.fullName
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-slate-200 focus:border-[#00A859] focus:bg-white'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-[12px] font-semibold text-red-600 mt-1">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] font-bold text-[#0B1220] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3.5 rounded-xl bg-[#F8FAFC] border text-[14.5px] text-[#0B1220] outline-none transition-colors ${
                        errors.email
                          ? 'border-red-400 focus:border-red-500'
                          : 'border-slate-200 focus:border-[#00A859] focus:bg-white'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[12px] font-semibold text-red-600 mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[13px] font-bold text-[#0B1220] mb-1.5"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. School Tech Centre Partnership, RoboClub Registration, WRC Inquiry"
                    className={`w-full px-4 py-3.5 rounded-xl bg-[#F8FAFC] border text-[14.5px] text-[#0B1220] outline-none transition-colors ${
                      errors.subject
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-200 focus:border-[#00A859] focus:bg-white'
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-[12px] font-semibold text-red-600 mt-1">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-bold text-[#0B1220] mb-1.5"
                  >
                    Your Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your school, student, or inquiry..."
                    className={`w-full px-4 py-3.5 rounded-xl bg-[#F8FAFC] border text-[14.5px] text-[#0B1220] outline-none transition-colors resize-y ${
                      errors.message
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-slate-200 focus:border-[#00A859] focus:bg-white'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[12px] font-semibold text-red-600 mt-1">{errors.message}</p>
                  )}
                </div>

                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#00A859] hover:bg-[#007A41] disabled:opacity-60 text-white font-extrabold text-[15px] transition-colors shadow-sm cursor-pointer"
                >
                  <Send size={16} />
                  <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </ModernPageLayout>
  );
}