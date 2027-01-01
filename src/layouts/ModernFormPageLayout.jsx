import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Mail, Phone } from 'lucide-react';
import ModernPageLayout from './ModernPageLayout';

/**
 * Harmonized split layout for all public TechnoXian registration & inquiry forms.
 */
export default function ModernFormPageLayout({
  title,
  description,
  eyebrow,
  heading,
  lead,
  backTo,
  backLabel,
  image,
  imageAlt,
  stepsHeading = 'What Happens Next?',
  steps = [],
  children,
}) {
  return (
    <ModernPageLayout title={title} description={description}>
      <section className="w-full bg-gradient-to-b from-[#F2FBF6] via-[#F8FAFC] to-white py-12 lg:py-16 border-b border-slate-200/80">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link
              to={backTo}
              className="inline-flex items-center gap-2 text-[13.5px] font-bold text-[#007A41] hover:text-[#00A859] transition-colors"
            >
              <ArrowLeft size={16} />
              <span>{backLabel}</span>
            </Link>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Context Sidebar (5 Cols) */}
            <motion.aside
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-5 lg:sticky lg:top-[96px] space-y-6"
            >
              <div className="rounded-3xl overflow-hidden border border-slate-200/90 bg-white shadow-[0_18px_48px_-24px_rgba(11,18,32,0.16)]">
                {image && (
                  <div className="relative h-[240px] sm:h-[270px] bg-[#0B1220] overflow-hidden">
                    <img
                      src={image}
                      alt={imageAlt || heading}
                      className="w-full h-full object-cover block"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/65 via-transparent to-transparent"
                    />
                    {eyebrow && (
                      <p className="absolute bottom-4 left-5 right-5 text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-[#14C870]">
                        {eyebrow}
                      </p>
                    )}
                  </div>
                )}

                <div className="p-6 sm:p-8 space-y-5">
                  <div className="space-y-2.5">
                    {!image && eyebrow && (
                      <p className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
                        {eyebrow}
                      </p>
                    )}
                    <h2 className="text-[24px] sm:text-[26px] font-extrabold text-[#0B1220] leading-tight">
                      {heading}
                    </h2>
                    {lead && (
                      <p className="text-[14.5px] text-slate-600 leading-relaxed">{lead}</p>
                    )}
                  </div>

                  {steps.length > 0 && (
                    <div className="pt-4 border-t border-slate-200/80 space-y-3">
                      <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#007A41]">
                        {stepsHeading}
                      </p>
                      <ul className="space-y-2.5 list-none">
                        {steps.map((step) => (
                          <li
                            key={step}
                            className="flex items-start gap-2.5 text-[13.5px] text-slate-600 leading-relaxed"
                          >
                            <CheckCircle2
                              size={16}
                              className="text-[#00A859] shrink-0 mt-0.5"
                            />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-4 border-t border-slate-200/80 space-y-2 text-[13.5px] text-slate-700">
                    <p className="font-extrabold text-[#0B1220]">Need direct assistance?</p>
                    <a
                      href="tel:09160605054"
                      className="flex items-center gap-2.5 text-slate-700 hover:text-[#007A41] transition-colors"
                    >
                      <Phone size={15} className="text-[#00A859] shrink-0" />
                      <span className="font-semibold">0916 060 5054 · 0915 644 4478</span>
                    </a>
                    <a
                      href="mailto:info@technoxiannigeria.com"
                      className="flex items-center gap-2.5 text-slate-700 hover:text-[#007A41] transition-colors"
                    >
                      <Mail size={15} className="text-[#00A859] shrink-0" />
                      <span className="font-semibold break-all">info@technoxiannigeria.com</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.aside>

            {/* Right Form Area (7 Cols) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-7"
            >
              {children}
            </motion.div>
          </div>
        </div>
      </section>
    </ModernPageLayout>
  );
}
