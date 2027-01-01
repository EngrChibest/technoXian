import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  HeartHandshake,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import ModernPageLayout from '../layouts/ModernPageLayout';
import volunteerHeroImg from '../assets/images/section/volunteer/volunteer-hero.png';
import rawRoles from '../components/sections/volunteer/RoleData';

const CLEAN_ROLES = rawRoles.map((item, idx) => {
  const cleanTitle = item.title.replace(/\s*[–-]\s*$/, '').trim();
  const isKey = cleanTitle.toLowerCase().includes('key volunteer');
  let category = 'event';
  if (isKey) {
    category = 'key';
  } else if (/field|referee|scorer|inspector|safety|spare parts/i.test(cleanTitle)) {
    category = 'arena';
  }
  return {
    id: idx + 1,
    title: cleanTitle,
    body: item.body.trim(),
    isKey,
    category,
  };
});

const ROLE_FILTERS = [
  { id: 'all', label: `All Positions (${CLEAN_ROLES.length})` },
  { id: 'key', label: 'Key Leadership Roles' },
  { id: 'arena', label: 'Arena, Field & Judging' },
  { id: 'event', label: 'Event & Guest Experience' },
];

export default function Volunteer() {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filteredRoles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CLEAN_ROLES.filter((role) => {
      const matchesCat = filter === 'all' || role.category === filter;
      const matchesQuery =
        !q ||
        role.title.toLowerCase().includes(q) ||
        role.body.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [filter, query]);

  return (
    <ModernPageLayout
      title="Volunteer With TechnoXian Nigeria — Lead Robotics & STEM Events"
      description="Join TechnoXian Nigeria as a volunteer referee, judge, robot inspector, field advisor, or event ambassador at Africa's premier robotics championships."
    >
      {/* 1. COMMUNITY IMPACT HERO */}
      <section className="w-full bg-gradient-to-b from-[#F2FBF6] via-white to-white border-b border-slate-200/80 py-14 lg:py-20">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41]">
                TechnoXian Nigeria · Volunteer Community
              </p>
              <h1 className="text-[36px] sm:text-[46px] lg:text-[54px] font-extrabold text-[#0B1220] leading-[1.06] tracking-[-0.03em]">
                Help Power Africa&apos;s Largest{' '}
                <span className="text-[#00A859]">Robotics Championships.</span>
              </h1>
              <p className="text-[16px] sm:text-[17px] text-slate-600 leading-[1.68] max-w-[620px]">
                TechnoXian volunteers make a lasting difference in the lives of young builders—
                leading by example across arena operations, robot inspection, judging, safety, and
                community outreach. Roles are matched to your skills and experience.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  id="vol-hero-apply"
                  to="/volunteer-form"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A859] hover:bg-[#007A41] text-white font-extrabold text-[14.5px] shadow-sm transition-colors"
                >
                  <span>Apply to Volunteer</span>
                  <ArrowRight size={17} />
                </Link>
                <a
                  href="#volunteer-roles"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0B1220] font-bold text-[14.5px] transition-colors"
                >
                  Browse {CLEAN_ROLES.length} Official Roles
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-6"
            >
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-[0_28px_70px_-24px_rgba(11,18,32,0.22)] bg-[#0B1220]">
                <img
                  src={volunteerHeroImg}
                  alt="TechnoXian volunteers coordinating robotics teams and arenas"
                  fetchPriority="high"
                  className="w-full h-[320px] sm:h-[430px] object-cover block"
                />
                <div className="bg-[#0B1220] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-[13.5px] font-semibold">
                    <HeartHandshake size={16} className="text-[#14C870] shrink-0" />
                    <span>Open to Undergraduates, Postgraduates, Educators &amp; Professionals</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ELIGIBILITY, DUTIES & ARENA SKILLS */}
      <section className="w-full bg-white py-20 lg:py-24 border-b border-slate-200/80">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-7">
            <div className="p-8 rounded-3xl bg-[#F8FAFC] border border-slate-200/90 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#ECFDF5] text-[#007A41] flex items-center justify-center">
                <Users size={20} />
              </div>
              <h2 className="text-[22px] font-extrabold text-[#0B1220]">Who Can Apply</h2>
              <p className="text-[14.5px] text-slate-600 leading-relaxed">
                People from all walks of life passionate about science, engineering, and youth
                citizenship:
              </p>
              <ul className="space-y-2.5 list-none text-[14px] text-slate-700">
                {[
                  'Undergraduate & Postgraduate Students',
                  'School Teachers, Lecturers & Professors',
                  'Engineers, Tech & Corporate Professionals',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-[#00A859] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-[#F8FAFC] border border-slate-200/90 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#ECFDF5] text-[#007A41] flex items-center justify-center">
                <ClipboardCheck size={20} />
              </div>
              <h2 className="text-[22px] font-extrabold text-[#0B1220]">Duties &amp; Obligations</h2>
              <ul className="space-y-2.5 list-none text-[14px] text-slate-700">
                {[
                  'Support pre-event coordination and live venue match operations.',
                  'Connect with faculty and teacher networks to share WRC updates.',
                  'Inspire student communities on campus and social media to participate.',
                  'Champion enthusiasm, fairness, and teamwork across all arenas.',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-[#00A859] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-[#F8FAFC] border border-slate-200/90 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#ECFDF5] text-[#007A41] flex items-center justify-center">
                <ShieldCheck size={20} />
              </div>
              <h2 className="text-[22px] font-extrabold text-[#0B1220]">Core Venue Skills</h2>
              <ul className="space-y-2.5 list-none text-[14px] text-slate-700">
                {[
                  'Arena setup, match pacing & supporting the Arena In-Charge.',
                  'Robot compliance inspection & pit-to-field check-in areas.',
                  'Participating team staging, queuing & scheduling support.',
                  'Smooth registration desk, entry gate & spectator flow management.',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 size={16} className="text-[#00A859] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE SEARCHABLE ROLE DIRECTORY */}
      <section id="volunteer-roles" className="w-full bg-[#F4F9F6] py-20 lg:py-24">
        <div className="max-w-[1640px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-[680px]">
              <p className="text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#007A41] mb-2">
                Official Role Directory
              </p>
              <h2 className="text-[32px] sm:text-[40px] font-extrabold text-[#0B1220]">
                Available Volunteer Positions
              </h2>
            </div>

            <div className="relative w-full lg:w-[340px]">
              <Search
                size={16}
                className="text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                id="vol-role-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search roles (e.g. Referee, Judge, Field)..."
                className="w-full pl-11 pr-4 py-3 rounded-full bg-white border border-slate-200 focus:border-[#00A859] text-[14px] text-[#0B1220] outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {ROLE_FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  id={`vol-filter-${f.id}`}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-2 rounded-full text-[13px] font-bold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B1220] text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-[#00A859]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredRoles.map((role) => (
              <div
                key={role.id}
                className="p-6 rounded-2xl bg-white border border-slate-200/90 hover:border-[#00A859]/45 transition-colors flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[16.5px] font-extrabold text-[#0B1220] leading-snug">
                      {role.title}
                    </h3>
                    {role.isKey && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#007A41] text-[11px] font-extrabold shrink-0">
                        <Award size={11} /> Key
                      </span>
                    )}
                  </div>
                  <p className="text-[13.5px] text-slate-600 leading-relaxed">{role.body}</p>
                </div>
              </div>
            ))}
          </div>

          {filteredRoles.length === 0 && (
            <div className="p-10 rounded-2xl bg-white border border-slate-200 text-center text-slate-600">
              No volunteer positions matched &ldquo;{query}&rdquo;. Try clearing your search.
            </div>
          )}

          {/* Bottom Apply Card */}
          <div className="pt-4">
            <div className="rounded-3xl bg-[#0B1220] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <h3 className="text-[24px] sm:text-[28px] font-extrabold text-white">
                  Ready to Join the TechnoXian Nigeria Volunteer Team?
                </h3>
                <p className="text-[15px] text-slate-300">
                  Submit your application and our Volunteer Coordinator will match you with upcoming
                  events and training briefings.
                </p>
              </div>
              <Link
                to="/volunteer-form"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#00A859] hover:bg-[#11B96A] text-white font-extrabold text-[14.5px] whitespace-nowrap transition-colors self-start md:self-center"
              >
                <span>Apply Now</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </ModernPageLayout>
  );
}