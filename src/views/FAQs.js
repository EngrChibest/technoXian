import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, HelpCircle, Mail, Phone, Search } from 'lucide-react';
import ModernPageLayout from '../layouts/ModernPageLayout';

const FAQ_CATEGORIES = [
  { id: 'all', label: 'All Topics' },
  { id: 'tech-centre', label: 'School Tech Centres' },
  { id: 'roboclub', label: 'RoboClub & Teams' },
  { id: 'labs', label: 'Labs & Courses' },
  { id: 'general', label: 'General & Volunteering' },
];

const FAQ_ITEMS = [
  {
    id: 'who-can-apply',
    category: 'general',
    question: 'Who can apply to be a part of TechnoXian Nigeria?',
    answer:
      'TechnoXian Nigeria serves learners aged 7+, parents, primary and secondary schools, polytechnics, universities, corporate organizations, and working professionals. We also equip dedicated robotics and AI laboratories for schools and communities.',
    cta: { label: 'Explore Services on Home', to: '/' },
  },
  {
    id: 'age-requirements',
    category: 'general',
    question: 'What is the minimum and maximum age of participation?',
    answer:
      'Learners can begin from age 7+ (upper primary onwards), and there is no upper age limit—our tracks span primary, secondary, tertiary, and professional certification pathways.',
  },
  {
    id: 'tc-hub-model',
    category: 'tech-centre',
    question: 'How does the Co-Branded School Tech Centre Hub Model work?',
    answer:
      'Under our recommended Hub Model (Zero Upfront Capital), your school provides dedicated classrooms or a hall, standard furniture, base power, lockable storage, and gate security. TechnoXian Nigeria brings robotics kits, backup laptops (BYOD), background-vetted instructors, our 6-track curriculum (Coding, Robotics, UI/UX, Web Dev, Data Analysis & AI for learners aged 7+), marketing, Learning Portal access, and cashless Paystack billing—with a performance-tiered revenue share detailed in our Partnership Proposal.',
    cta: { label: 'Request Partnership Proposal', to: '/tech-centre-form' },
  },
  {
    id: 'tc-hub-vs-franchise',
    category: 'tech-centre',
    question: 'What is the difference between the Hub Model and the Franchise Model for schools?',
    answer:
      'The Hub Model requires zero upfront capital—TechnoXian runs end-to-end campus delivery and shares recurring net tuition with your school on a performance-tiered schedule. The Franchise Model is built for schools that prefer full ownership, direct fee collection, and teaching with their own TechnoXian-trained staff under our curriculum license, Learning Portal, and annual quality audits.',
    cta: { label: 'Compare Both Models', to: '/tech-centre' },
  },
  {
    id: 'tc-safety-finance',
    category: 'tech-centre',
    question: 'How does TechnoXian ensure financial transparency and child safety at partner school centres?',
    answer:
      'Every TechnoXian Tech Centre operates a strict Zero-Cash Policy—all registrations flow via a dedicated Paystack link tagged with your school’s unique centre code, backed by itemized monthly statements and live read-only Portal oversight for school leadership. All instructors complete documented background and reference vetting, and weekend/holiday bootcamps enforce check-in/check-out registers with parent/guardian ID pickup verification.',
  },
  {
    id: 'no-school-team',
    category: 'roboclub',
    question: "What if my child's school doesn't have a team yet—how can they join RoboClub?",
    answer:
      'RoboClub is open to everyone regardless of school affiliation. Learners aged 7+ can join individually through live virtual sessions, attend weekend/holiday bootcamps at partner Tech Centres, or form a neighborhood, estate, or community RoboClub team of 10 or more learners.',
    cta: { label: 'Register for RoboClub', to: '/register' },
  },
  {
    id: 'membership-payment',
    category: 'roboclub',
    question: 'Is there a membership payment for RoboClub or NXR Labs?',
    answer:
      'Yes—TX RoboClub offers affordable monthly individual plans and termly school packages (Virtual or Hybrid). For institutions adopting our NXR Innovation Laboratory, we offer both Institute Membership and Zero Inception Cost plans tailored to your student count.',
    cta: { label: 'View RoboClub Plans', to: '/robotics-club' },
  },
  {
    id: 'team-minimum',
    category: 'roboclub',
    question: 'What is the minimum number of persons a RoboClub team should have?',
    answer:
      'A physical or Hybrid RoboClub team requires a minimum of 10 learners (with no upper limit). Individual learners can enroll anytime in our Virtual RoboClub track.',
  },
  {
    id: 'purpose-roboclub',
    category: 'roboclub',
    question: 'What is the purpose of TX RoboClub?',
    answer:
      'TX RoboClub engages learners on campus and online to build real autonomous robots, learn practical programming and engineering, and showcase their talent at national and international World Robotics Championship arenas.',
    cta: { label: 'Explore TX RoboClub', to: '/robotics-club' },
  },
  {
    id: 'course-club-required',
    category: 'labs',
    question: 'When I take a TechnoXian course, must I also join a RoboClub?',
    answer:
      'No—you can enroll directly in individual virtual courses, holiday bootcamps, or partner Tech Centre cohorts. Joining a registered RoboClub unlocks team-based Hybrid coaching, international club rankings, and direct WRC championship entry.',
  },
  {
    id: 'setup-lab',
    category: 'labs',
    question: 'What does it take to set up a TechnoXian NXR Innovation Lab in my school?',
    answer:
      'Setting up an NXR Lab is straightforward: review our Institute Membership and Zero Inception Cost deployment models, submit your campus profile, and our engineering team prepares a tailored layout, Bill of Quantities, and trainer schedule.',
    cta: { label: 'Explore NXR Labs', to: '/nxr-lab' },
  },
  {
    id: 'course-duration',
    category: 'labs',
    question: 'How long does it take to complete TechnoXian certification courses?',
    answer:
      'Timelines vary by track—short bootcamps run across holiday windows, while structured AICRA certification levels (O-Level, A-Level, and B-Level) run across a full academic year with progressive level certificates.',
  },
  {
    id: 'how-to-volunteer',
    category: 'general',
    question: 'How can I volunteer for TechnoXian Nigeria?',
    answer:
      'We welcome undergraduates, postgraduates, educators, and professionals to serve as referees, judges, robot inspectors, field advisors, and ambassadors across Africa’s largest robotics events.',
    cta: { label: 'View Volunteer Positions', to: '/volunteer' },
  },
];

export default function FAQs() {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  const visibleFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catOk = category === 'all' || item.category === category;
      const queryOk =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [category, query]);

  return (
    <ModernPageLayout
      title="Frequently Asked Questions | TechnoXian Nigeria"
      description="Find answers about TechnoXian Nigeria Co-Branded School Tech Centres, TX RoboClub, NXR Innovation Labs, WRC competitions, and volunteering."
    >
      {/* 1. CLEAN HELP CENTER HERO */}
      <section className="w-full bg-gradient-to-b from-[#F2FBF6] via-white to-white border-b border-slate-200/80 py-14 lg:py-20">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-[820px] space-y-5">
            <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
              Help Center &amp; FAQs
            </p>
            <h1 className="text-[36px] sm:text-[46px] lg:text-[52px] font-extrabold text-[#0B1220] leading-[1.08] tracking-[-0.03em]">
              Answers for Parents, Students,{' '}
              <span className="text-[#00A859]">Schools &amp; Partners.</span>
            </h1>
            <p className="text-[16px] text-slate-600 leading-relaxed max-w-[640px]">
              Search by keyword or filter by topic below to get clear details on our programmes,
              school partnerships, labs, and Portal access.
            </p>

            {/* Live Search Input */}
            <div className="relative max-w-[560px] pt-2">
              <Search
                size={18}
                className="text-slate-400 absolute left-5 top-[calc(50%+4px)] -translate-y-1/2 pointer-events-none"
              />
              <input
                id="faq-search-input"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions (e.g. School Tech Centre, RoboClub, age, NXR Lab)..."
                className="w-full pl-12 pr-5 py-4 rounded-full bg-white border border-slate-300 focus:border-[#00A859] text-[15px] text-[#0B1220] shadow-xs outline-none"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {FAQ_CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    id={`faq-cat-${cat.id}`}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-[13px] font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0B1220] text-white'
                        : 'bg-white border border-slate-200 text-slate-700 hover:border-[#00A859]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. ACCORDION LIST + DIRECT SUPPORT SIDEBAR */}
      <section className="w-full bg-white py-16 lg:py-20">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-3">
              {visibleFaqs.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border transition-colors ${
                      isOpen
                        ? 'bg-[#F4F9F6] border-[#00A859]/45'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-[16px] font-extrabold text-[#0B1220] leading-snug">
                        {item.question}
                      </span>
                      <ChevronDown
                        size={19}
                        className={`text-[#007A41] shrink-0 transition-transform duration-200 ${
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
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 space-y-3">
                            <p className="text-[14.5px] text-slate-600 leading-[1.72]">
                              {item.answer}
                            </p>
                            {item.cta && (
                              <Link
                                to={item.cta.to}
                                className="inline-flex items-center gap-1.5 text-[13.5px] font-extrabold text-[#007A41] hover:text-[#00A859]"
                              >
                                <span>{item.cta.label}</span>
                                <ArrowRight size={14} />
                              </Link>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {visibleFaqs.length === 0 && (
                <div className="p-10 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-center space-y-3">
                  <HelpCircle size={28} className="text-[#00A859] mx-auto" />
                  <p className="text-[15px] font-bold text-[#0B1220]">
                    No questions matched &ldquo;{query}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setCategory('all');
                    }}
                    className="px-4 py-2 rounded-full bg-[#0B1220] text-white text-[13px] font-bold cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4 lg:sticky lg:top-[96px] rounded-3xl bg-[#0B1220] text-white p-8 space-y-5 shadow-lg">
              <p className="text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-[#14C870]">
                Still Have Questions?
              </p>
              <h2 className="text-[24px] font-extrabold text-white leading-snug">
                Talk Directly With Our Abuja Team
              </h2>
              <p className="text-[14.5px] text-slate-300 leading-relaxed">
                Didn&apos;t see what you were looking for? Reach out to our support and school
                partnerships desk directly.
              </p>
              <div className="space-y-3 pt-1 text-[14px]">
                <a
                  href="tel:09160605054"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.06] border border-white/10 hover:border-[#14C870] text-white transition-colors"
                >
                  <Phone size={16} className="text-[#14C870] shrink-0" />
                  <span className="font-bold">0916 060 5054 · 0915 644 4478</span>
                </a>
                <a
                  href="mailto:info@technoxiannigeria.com"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.06] border border-white/10 hover:border-[#14C870] text-white transition-colors"
                >
                  <Mail size={16} className="text-[#14C870] shrink-0" />
                  <span className="font-bold break-all">info@technoxiannigeria.com</span>
                </a>
              </div>
              <div className="pt-2 space-y-2.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#00A859] hover:bg-[#11B96A] text-white font-extrabold text-[14px] transition-colors"
                >
                  <span>Send Us a Message</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  to="/tech-centre-form"
                  className="inline-flex items-center justify-center w-full py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-[13.5px] transition-colors"
                >
                  Request School Proposal
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </ModernPageLayout>
  );
}