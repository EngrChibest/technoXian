import techCentreImg from '../assets/images/section/tech-centre/tech-centre-hero.jpg';
import wrcImg from '../assets/images/section/home/home-roboclub.jpg';
import roboClubImg from '../assets/images/section/home/robo-club.jpg';
import nxrLabImg from '../assets/images/section/home/nxr-lab.jpg';
import corporateImg from '../assets/images/section/home/corporate.jpg';
import volunteerImg from '../assets/images/section/form/volunteer.jpg';

import roboSoccerImg from '../assets/images/section/robocup/robo-soccer.jpg';
import roboWarImg from '../assets/images/section/robocup/bots-combat.jpg';
import roboRaceImg from '../assets/images/section/robocup/robo-race.jpg';
import lineFollowerImg from '../assets/images/section/robocup/robo-line.jpg';
import waterRocketImg from '../assets/images/section/robocup/water-rocket.jpg';
import droneRacingImg from '../assets/images/section/robocup/drone-racing.jpg';

import ministryLogo from '../assets/images/section/home/Ministry.png';
import abiraLogo from '../assets/images/section/home/abira-logo.png';
import digitalLogo from '../assets/images/section/home/Digital.png';
import negdLogo from '../assets/images/section/home/NEGD.png';
import aicraLogo from '../assets/images/section/home/AICRA.png';

import g1 from '../assets/images/section/home/gallery/g1.jpg';
import g2 from '../assets/images/section/home/gallery/g2.jpg';
import g3 from '../assets/images/section/home/gallery/g3.jpg';
import g4 from '../assets/images/section/home/gallery/g4.jpg';
import g5 from '../assets/images/section/home/gallery/g5.jpg';
import g6 from '../assets/images/section/home/gallery/g6.jpg';

export const QUICK_ROLES = [
  {
    id: 'school',
    label: 'School Leader',
    blurb: 'Launch a zero-CapEx Co-Branded Tech Centre (25%–40% tiered share) or Franchise (15% royalty) starting with a Free 1-Day Demo Day.',
    primary: { label: 'Explore School Tech Centres', to: '/tech-centre' },
    secondary: { label: 'Book Walkthrough & Free Demo', to: '/tech-centre-form' },
  },
  {
    id: 'parent',
    label: 'Parent / Student',
    blurb: 'Enroll learners aged 7+ in Coding, Robotics, UI/UX, Web Dev, Data Analysis & AI.',
    primary: { label: 'Register for RoboClub', to: '/register' },
    secondary: { label: 'Sign In to Student Portal', to: '/login' },
  },
  {
    id: 'university',
    label: 'University / Polytechnic',
    blurb: 'Equip an AICRA-certified NXR Robotics, AI, IoT, UAV & 3D Printing Innovation Lab.',
    primary: { label: 'Explore NXR Lab', to: '/nxr-lab' },
    secondary: { label: 'Request Lab Setup', to: '/nxr-lab-form' },
  },
  {
    id: 'competitor',
    label: 'WRC Competitor',
    blurb: 'Build autonomous bots and compete across RoboSoccer, RoboWar, RoboRace & Drone Racing.',
    primary: { label: 'Explore WRC Arenas', to: '/robotics-competition' },
    secondary: { label: 'Register Team Interest', to: '/popup' },
  },
  {
    id: 'corporate',
    label: 'Corporate / Volunteer',
    blurb: 'Sponsor community STEM hubs, launch Corporate RoboClubs, or volunteer nationwide.',
    primary: { label: 'Corporate RoboClub', to: '/corporate-club' },
    secondary: { label: 'Join as Volunteer', to: '/volunteer' },
  },
];

export const SKILL_MARQUEE = [
  'Robotics & Automation',
  'Python & Scratch Coding',
  'Artificial Intelligence (AI)',
  'Product Design (UI/UX)',
  'Web Development & Roblox',
  'Data Analysis',
  'Embedded Systems & IoT',
  'Drone & UAV Engineering',
  '3D Printing & Fabrication',
  'World Robotics Championship',
];

export const SERVICE_FILTERS = [
  { id: 'all', label: 'All Services' },
  { id: 'schools', label: 'For Schools' },
  { id: 'learners', label: 'Students & Clubs' },
  { id: 'competitions', label: 'Competitions' },
  { id: 'labs', label: 'Labs & Corporate' },
];

export const SERVICE_CATALOG = [
  {
    id: 'tech-centre',
    categories: ['schools', 'learners'],
    featured: true,
    badge: 'Zero-CapEx Model',
    title: 'Co-Branded School Tech Centres',
    tagline: 'Your school brings the space; TechnoXian brings the business.',
    description:
      'Turn underutilized classrooms into a recurring, zero-CapEx revenue stream with after-school clubs, Saturday bootcamps, and holiday camps for learners aged 7+.',
    highlights: [
      'Hub Model: ₦0 Upfront · 75/25 → 70/30 → 60/40',
      'Franchise Model: ₦1M Setup · 15% Royalty',
      'Free 1-Day Campus Demo + Paystack Split',
    ],
    image: techCentreImg,
    primaryCta: { label: 'Explore Tech Centres', to: '/tech-centre' },
    secondaryCta: { label: 'Book Walkthrough', to: '/tech-centre-form' },
  },
  {
    id: 'roboclub',
    categories: ['learners', 'schools'],
    badge: 'Ages 7+',
    title: 'TechnoXian RoboClub',
    tagline: 'Hands-on campus, community & virtual robotics clubs.',
    description:
      'Build real autonomous robots with globally benchmarked curricula, live virtual mentorship, Learning Portal CBT assessments, and verified certificates.',
    highlights: ['Campus & Neighborhood Clubs (10+)', 'Live Virtual & In-Person Training', 'LMS Portal & Official Certificates'],
    image: roboClubImg,
    primaryCta: { label: 'Explore RoboClub', to: '/robotics-club' },
    secondaryCta: { label: 'Register Now', to: '/register' },
  },
  {
    id: 'wrc',
    categories: ['competitions', 'learners'],
    badge: 'Global Stage',
    title: 'World Robotics Championship',
    tagline: '7,000+ teams across 60+ countries competing in 10 challenges.',
    description:
      'Take your school or club from Nigerian national qualifiers straight to the world’s largest robotics championship arena.',
    highlights: ['RoboSoccer, RoboWar & RoboRace', 'Line Follower, Water Rocket & Drones', 'International Ranking & Awards'],
    image: wrcImg,
    primaryCta: { label: 'Explore WRC Events', to: '/robotics-competition' },
    secondaryCta: { label: 'Register Interest', to: '/popup' },
  },
  {
    id: 'nxr-lab',
    categories: ['schools', 'labs'],
    badge: 'AICRA Certified',
    title: 'NXR Innovation Laboratory',
    tagline: 'Turnkey Robotics, AI, IoT, UAV & 3D Printing labs.',
    description:
      'Powered by Abira Automation, we equip secondary schools, polytechnics, and universities with full engineering bays and Train-The-Trainer certification.',
    highlights: ['6 Specialized Lab Sections', 'Zero Inception & Membership Options', 'Faculty Train-The-Trainer (TTT)'],
    image: nxrLabImg,
    primaryCta: { label: 'Explore NXR Lab', to: '/nxr-lab' },
    secondaryCta: { label: 'Request Lab Setup', to: '/nxr-lab-form' },
  },
  {
    id: 'corporate',
    categories: ['labs', 'competitions'],
    badge: 'Organizations & CSR',
    title: 'Corporate RoboClub',
    tagline: 'High-impact corporate STEM sponsorships & innovation teams.',
    description:
      'Partner with TechnoXian Nigeria to sponsor school cohorts, field corporate robotics teams, and drive measurable community STEM impact.',
    highlights: ['Dedicated Liaison & Team Captain', 'Full Competition & Brand Visibility', 'Transparent Paystack Reporting'],
    image: corporateImg,
    primaryCta: { label: 'Corporate Club', to: '/corporate-club' },
    secondaryCta: { label: 'Register Organization', to: '/corporate-form' },
  },
  {
    id: 'community',
    categories: ['learners', 'labs'],
    badge: 'Mentorship & Ventures',
    title: 'Techno-Entrepreneurship & Volunteers',
    tagline: 'From youth prototypes to real ventures and community coaching.',
    description:
      'Support young builders pitching tech ventures or volunteer your engineering and organizing skills at TechnoXian competitions across Nigeria.',
    highlights: ['Youth Innovation & Startup Pitching', 'National Robotics Event Volunteering', 'Mentor & Judge Opportunities'],
    image: volunteerImg,
    primaryCta: { label: 'Techno-Entrepreneurship', to: '/enterpreneurship' },
    secondaryCta: { label: 'Become a Volunteer', to: '/volunteer' },
  },
];

export const WRC_ARENAS = [
  {
    id: 'robosoccer',
    name: 'RoboSoccer',
    category: 'Team Strategy & Control',
    summary: 'Custom-built wired or wireless robots face off in fast-paced tactical football matches requiring agility, torque, and ball control.',
    image: roboSoccerImg,
  },
  {
    id: 'robowar',
    name: 'RoboWar (Bots Combat)',
    category: 'Mechanical Engineering',
    summary: 'High-durability combat bots engineered for armored resilience, mechanical actuation, and strategic arena dominance.',
    image: roboWarImg,
  },
  {
    id: 'roborace',
    name: 'RoboRace',
    category: 'Speed & Chassis Design',
    summary: 'All-terrain speed machines navigating ramps, tight corners, and obstacles against the clock in knockout heats.',
    image: roboRaceImg,
  },
  {
    id: 'linefollower',
    name: 'Fastest Line Follower',
    category: 'Autonomous Sensors & PID',
    summary: 'Fully autonomous sensor-driven robots programmed to trace complex high-speed tracks with zero human intervention.',
    image: lineFollowerImg,
  },
  {
    id: 'waterrocket',
    name: 'Water Rocket',
    category: 'Aerodynamics & Physics',
    summary: 'Precision-crafted pressurized rockets testing fin geometry, trajectory stability, and maximum flight distance.',
    image: waterRocketImg,
  },
  {
    id: 'droneracing',
    name: 'Drone Racing',
    category: 'UAV & Flight Control',
    summary: 'High-agility quadcopters weaving through aerial gates, combining flight tuning with split-second pilot precision.',
    image: droneRacingImg,
  },
];

export const IMPACT_STATS = [
  { number: 7000, suffix: '+', label: 'Global WRC Teams' },
  { number: 60, suffix: '+', label: 'Participating Countries' },
  { number: 10, suffix: '+', label: 'Robotics & AI Tracks' },
  { number: 100, suffix: '%', label: 'Cashless Paystack Transparency' },
];

export const MEMBERSHIP_PLANS = [
  {
    name: 'Basic Plan',
    audience: 'Individual Learners',
    badge: 'Starter',
    to: '/robotics-club',
    cta: 'Register Basic',
    features: [
      'Learning Portal Login Access',
      'Live Virtual Bot-Building Sessions',
      'Free Visitor Pass to Competitions',
      'Online Technical Support',
      'Official Government-Recognized Certificates',
    ],
  },
  {
    name: 'Premium Plan',
    audience: 'Dedicated Builders',
    badge: 'Popular',
    to: '/robotics-club',
    cta: 'Register Premium',
    features: [
      'Learning Portal Login Access',
      'Free Membership Kit (T-Shirt & TX Gifts)',
      'Free Visitor Pass to All Competitions',
      'Priority Online Technical Support',
      'Membership & Competition Certificates',
    ],
  },
  {
    name: 'Institutional Club',
    audience: 'Schools & Colleges (10+)',
    badge: 'Best for Schools',
    highlight: true,
    to: '/robotics-club',
    cta: 'Launch School Club',
    features: [
      'Portal Access + Live Virtual Training',
      'RoboClub Member Interaction Platform',
      'District, Regional & International Competitions',
      'Official International RoboClub Ranking',
      'Online Tech Support & Official Certificates',
    ],
  },
  {
    name: 'Corporate Club',
    audience: 'Organizations & CSR',
    badge: 'All-Inclusive',
    to: '/corporate-club',
    cta: 'Register Corporate',
    features: [
      'Full Portal, Virtual Training & Member Platform',
      'Free Membership Kit (T-Shirt & TX Brand Gifts)',
      'District, Regional & International Competition Entry',
      'International Ranking & Free Visitor Passes',
      'Dedicated Support & Official Certificates',
    ],
  },
];

export const HOME_TESTIMONIALS = [
  {
    quote:
      'Joining TechnoXian RoboClub helped my son build his first autonomous line-following robot and compete with confidence on a national stage.',
    author: 'Mrs. Adebayo',
    role: 'Parent · Lagos',
    category: 'TX RoboClub',
  },
  {
    quote:
      'The hands-on NXR Lab mentorship, structured curriculum, and portal CBT assessments elevated our entire STEM programme and prepared our school team for WRC.',
    author: 'Engr. Ibrahim',
    role: 'STEM Coordinator · Abuja',
    category: 'School Partnership',
  },
  {
    quote:
      'From zero coding experience to building real IoT and robotics projects in 8 weeks—the instructors make complex engineering practical and exciting.',
    author: 'Chidinma O.',
    role: 'RoboClub Alumni · Nigeria',
    category: 'Student Outcome',
  },
];

export const INSTITUTIONAL_PARTNERS = [
  { name: 'Ministry of Electronics & IT', logo: ministryLogo },
  { name: 'Abira Automation', logo: abiraLogo },
  { name: 'Digital India', logo: digitalLogo },
  { name: 'National e-Governance Division', logo: negdLogo },
  { name: 'AICRA', logo: aicraLogo },
];

export const HOME_GALLERY = [
  { src: g1, alt: 'TechnoXian Nigeria robotics competition showcase' },
  { src: g2, alt: 'Students collaborating on robotics kits' },
  { src: g3, alt: 'Robotics arena demonstration and bot testing' },
  { src: g4, alt: 'TechnoXian Nigeria innovation workshop' },
  { src: g5, alt: 'Award recognition at TechnoXian robotics event' },
  { src: g6, alt: 'Hands-on student engineering session' },
];

export const HOME_FAQS = [
  {
    question: 'How does the Co-Branded School Tech Centre Hub Model work?',
    answer:
      'Your school provides 1–3 classrooms or a hall (minimum 25-student capacity), base power, furniture, lockable storage, and gate security. TechnoXian Nigeria provides robotics kits, 5 backup laptops (BYOD), vetted instructors with substitute SLA, 6-track curriculum for learners aged 7+, marketing, portal access, and cashless Paystack billing. Net collectible tuition uses a performance-tiered gross split: 75/25 (15–34 students), 70/30 (35–59 students), and 60/40 (60+ students)—with zero CapEx.',
  },
  {
    question: 'What is the difference between the Hub Model and Franchise Model?',
    answer:
      'The Hub Model requires ₦0 upfront capital—TechnoXian runs end-to-end operations and pays your school 25% to 40% of net collectible tuition (₦4.20M–₦5.04M/year at 40 students, up to ₦8.40M–₦10.08M/year at 60 students). The Franchise Model carries a ₦1,000,000 one-time setup & licensing fee (6-track syllabus license, co-branding kit, LMS setup, and training for up to 3 teachers; hardware kits quoted separately); the school collects 100% of fees and remits a 15% royalty plus ₦3,000/student/term for mandatory active Portal seats and certification.',
  },
  {
    question: 'Who can join TechnoXian Nigeria and what are the age requirements?',
    answer:
      'We welcome learners aged 7+ across primary school, secondary school, tertiary institutions, and working professionals. Our School Tech Centres, TX RoboClub, NXR Labs, and WRC offer structured tracks for every stage.',
  },
  {
    question: 'Can my child join RoboClub if their school does not yet have a team?',
    answer:
      'Yes! Learners aged 7+ can join individually via our virtual sessions, attend weekend/holiday bootcamps at partner Tech Centres nationwide, or form a neighborhood/estate RoboClub team of 10 or more learners.',
  },
  {
    question: 'How do you handle child safety and financial transparency at school centres?',
    answer:
      'All TechnoXian instructors pass background and reference checks, weekend/holiday bootcamps enforce check-in/check-out registers with parent/guardian ID pickup verification, and external learners complete online Parental Indemnity Waivers & Emergency Medical Contacts. Financially, we enforce a strict Zero-Cash Policy via dedicated Paystack centre codes (e.g., TECH-SCHOOL-01) with Paystack Split Payments (or a 5-business-day settlement guarantee) plus a live read-only Proprietor Portal dashboard.',
  },
  {
    question: 'How do students and staff access the Learning Management Portal?',
    answer:
      'Click "Portal Sign In" in the top navigation bar (or visit /login) to access course modules, weekly timetables, attendance registers, timed CBT quizzes, grades, and verified certificates.',
  },
];
