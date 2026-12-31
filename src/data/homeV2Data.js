import techCentreImg from '../assets/images/section/tech-centre/tech-centre-hero.jpg';
import wrcImg from '../assets/images/section/home/home-roboclub.jpg';
import roboClubImg from '../assets/images/section/home/robo-club.jpg';
import nxrLabImg from '../assets/images/section/home/nxr-lab.jpg';
import corporateImg from '../assets/images/section/home/corporate.jpg';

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

export const MEGA_MENU_SERVICES = [
  {
    title: 'School Tech Centres',
    tag: 'New Model',
    description: 'Zero-CapEx Hub (75/25 share) & Franchise campus centres for ages 7–17.',
    to: '/tech-centre',
    iconKey: 'school',
  },
  {
    title: 'TX RoboClub',
    tag: 'Ages 7–17+',
    description: 'After-school, weekend & virtual hands-on robotics, coding & AI clubs.',
    to: '/robotics-club',
    iconKey: 'club',
  },
  {
    title: 'NXR Innovation Lab',
    tag: 'AICRA Certified',
    description: 'Turnkey Robotics, AI, IoT, UAV & 3D Printing laboratories for campuses.',
    to: '/nxr-lab',
    iconKey: 'lab',
  },
  {
    title: 'World Robotics Championship',
    tag: 'Global Stage',
    description: 'Compete in RoboSoccer, RoboWar, RoboRace, Line Follower & Water Rocket.',
    to: '/robotics-competition',
    iconKey: 'wrc',
  },
  {
    title: 'Corporate RoboClub',
    tag: 'Organizations',
    description: 'CSR STEM sponsorships, corporate teams & institutional innovation hubs.',
    to: '/corporate-club',
    iconKey: 'corporate',
  },
  {
    title: 'Techno-Entrepreneurship & Volunteers',
    tag: 'Community',
    description: 'Youth innovation pitching, mentorship & volunteer opportunities nationwide.',
    to: '/enterpreneurship',
    iconKey: 'community',
  },
];

export const HERO_METRICS = [
  { value: '7,000+', label: 'Global WRC Teams Across 60+ Countries' },
  { value: '₦0 CapEx', label: 'Turnkey Hub Model for Partner Schools' },
  { value: 'Ages 7–17+', label: 'Primary, Secondary, Tertiary & Pro Tracks' },
  { value: '10+ Tracks', label: 'Robotics, Coding, AI, UI/UX, IoT & UAV' },
];

export const AUDIENCE_PATHWAYS = [
  {
    id: 'schools',
    tabLabel: 'For Schools (Tech Centres)',
    eyebrow: 'Proprietors, Principals & School Boards',
    headline: 'Activate Unused Classrooms into a Co-Branded Tech Centre',
    summary:
      'Your school brings the space; TechnoXian brings the hardware kits, vetted instructors, curriculum, marketing, and 100% cashless Paystack operations.',
    image: techCentreImg,
    primaryCta: { label: 'Explore Tech Centre Models', to: '/tech-centre' },
    secondaryCta: { label: 'Book 20-Min Walkthrough', to: '/tech-centre-form' },
    challenges: [
      'High cost of setting up robotics labs and hiring vetted STEM teachers',
      'Underutilized classrooms after school, on Saturdays, and during holidays',
      'Parents demanding Coding, Robotics, UI/UX, and AI on campus',
      'Need for transparent, zero-cash revenue tracking and child safeguarding',
    ],
    deliverables: [
      'Hub Model (₦0 Upfront): 75% TechnoXian / 25% Host School gross revenue share',
      'Franchise Model: ₦1,000,000 setup + 20% royalty & ₦3,000/student/term portal',
      'Robotics kits, BYOD + 5 backup laptops, co-branded banners & LMS portal',
      'Proven flagship model: TechnoXian Tech Centre @ Jaypecstar Academy, FHA, Lugbe',
    ],
    quickLinks: [
      { label: 'Revenue Calculator', to: '/tech-centre#revenue-calculator' },
      { label: 'Apply to Partner', to: '/tech-centre-form' },
    ],
  },
  {
    id: 'parents',
    tabLabel: 'Parents & Students',
    eyebrow: 'Learners Aged 7–17 & Families',
    headline: 'Hands-On Coding, Robotics, AI & Design That Builds Real Portfolios',
    summary:
      'Enroll your child in structured after-school clubs, Saturday bootcamps, holiday camps, or live virtual RoboClub sessions with monthly portal assessments.',
    image: roboClubImg,
    primaryCta: { label: 'Register for RoboClub', to: '/register' },
    secondaryCta: { label: 'Explore TX RoboClub', to: '/robotics-club' },
    challenges: [
      'Passive screen time instead of structured creative building',
      'Finding vetted, safe in-person and virtual tech instructors in Nigeria',
      'Lack of clear progression from Scratch and Roblox to Python, Robotics & AI',
      'Wanting recognized certificates and international competition exposure',
    ],
    deliverables: [
      '6 future-ready tracks: Coding, Robotics, UI/UX (Figma), Web Dev, Data & AI',
      'Dedicated Student Portal with lessons, CBT quizzes, grades & certificates',
      'Access to District, National & World Robotics Championship stages',
      'Strict child safeguarding & guardian ID pickup verification at partner centres',
    ],
    quickLinks: [
      { label: 'Student Portal Sign In', to: '/login' },
      { label: 'Register Now', to: '/register' },
    ],
  },
  {
    id: 'institutions',
    tabLabel: 'Universities & NXR Labs',
    eyebrow: 'High Schools, Polytechnics & Universities',
    headline: 'Build an AICRA-Certified Next Generation Robotics (NXR) Lab',
    summary:
      'Representing Abira Automation in Nigeria, we design, equip, and certify turnkey robotics, AI, embedded systems, UAV, and 3D printing laboratories.',
    image: nxrLabImg,
    primaryCta: { label: 'Explore NXR Laboratory', to: '/nxr-lab' },
    secondaryCta: { label: 'Request Lab Setup', to: '/nxr-lab-form' },
    challenges: [
      'Sourcing authentic robotics, IoT, UAV & 3D printing lab equipment in Nigeria',
      'Lack of project-based curriculum aligned to international benchmarks',
      'Training internal faculty to run sustainable hands-on engineering labs',
      'Connecting campus labs to global championships and certifications',
    ],
    deliverables: [
      '6 specialized sections: Instrumentation, Mechanical, Robotics, Software, UAV & 3D Printing',
      'Zero Inception & Institute Membership lab deployment options',
      'Train-The-Trainer (TTT) faculty upskilling & competition-focused projects',
      'AICRA-certified Robotics & AI Lab Center recognition',
    ],
    quickLinks: [
      { label: 'Compare Lab Options', to: '/nxr-lab' },
      { label: 'Submit Lab Inquiry', to: '/nxr-lab-form' },
    ],
  },
  {
    id: 'wrc',
    tabLabel: 'WRC Competitions',
    eyebrow: 'Teams, Mentors & Robotics Builders',
    headline: 'Compete on the World’s Largest Robotics Championship Stage',
    summary:
      'Represent your school, club, or community across 10 high-adrenaline robotics challenges—from Nigerian qualifiers in Abuja to the global finale.',
    image: wrcImg,
    primaryCta: { label: 'Explore WRC Challenges', to: '/robotics-competition' },
    secondaryCta: { label: 'Register Competition Interest', to: '/popup' },
    challenges: [
      'Limited real-world arenas for young Nigerian builders to test autonomous bots',
      'Need for structured preparation and live bot-building mentorship',
      'Understanding competition rules across RoboSoccer, RoboWar & Drone Racing',
      'Gaining international ranking, awards, and government-recognized certificates',
    ],
    deliverables: [
      'Compete in RoboSoccer, RoboWar, RoboRace, Line Follower, Water Rocket & Innovation',
      'Live virtual & campus coaching sessions to build competition-ready bots',
      'International RoboClub ranking and global team networking across 60+ countries',
      'Official competition certificates, medals, and international award pathways',
    ],
    quickLinks: [
      { label: 'View Challenge Categories', to: '/robotics-competition' },
      { label: 'Form a 10+ Member Club', to: '/register' },
    ],
  },
  {
    id: 'corporate',
    tabLabel: 'Corporates & Volunteers',
    eyebrow: 'CSR Leaders, Sponsors & STEM Mentors',
    headline: 'Sponsor STEM Impact, Launch a Corporate Club, or Volunteer',
    summary:
      'Partner with TechnoXian Nigeria to sponsor underserved school hubs, launch employee/community RoboClubs, or volunteer at national robotics events.',
    image: corporateImg,
    primaryCta: { label: 'Corporate RoboClub', to: '/corporate-club' },
    secondaryCta: { label: 'Join as Volunteer', to: '/volunteer' },
    challenges: [
      'Delivering measurable, transparent STEM CSR impact in local communities',
      'Engaging technical professionals in high-impact youth mentorship',
      'Connecting innovation sponsorships to national and global visibility',
      'Supporting youth techno-entrepreneurship from prototype to pitch',
    ],
    deliverables: [
      'Turnkey Corporate RoboClub registration with liaison & team captain structure',
      'Sponsor co-branded school tech cohorts with Paystack-verified reporting',
      'Volunteer roles across robotics judging, event operations & student coaching',
      'Techno-Entrepreneurship innovation showcase & startup mentorship',
    ],
    quickLinks: [
      { label: 'Corporate Registration Form', to: '/corporate-form' },
      { label: 'Volunteer Application', to: '/volunteer-form' },
    ],
  },
];

export const SERVICE_PILLARS = [
  {
    number: '01',
    badge: 'Flagship Partnership',
    title: 'Co-Branded School Tech Centres',
    summary:
      'Turn underutilized school classrooms into a recurring, zero-CapEx revenue stream while delivering Coding, Robotics, UI/UX, Web Dev, Data Analysis, and AI for ages 7–17.',
    highlights: [
      'Hub Model (₦0 Upfront · 75/25 Split)',
      'Franchise Model (₦1M Setup · 20% Royalty)',
      '100% Cashless Paystack Controls',
      'Flagship: Jaypecstar Academy, Lugbe',
    ],
    image: techCentreImg,
    ctaLabel: 'Explore School Tech Centres',
    to: '/tech-centre',
    secondaryLabel: 'Book Walkthrough',
    secondaryTo: '/tech-centre-form',
  },
  {
    number: '02',
    badge: 'Global Arena',
    title: 'TX World Robotics Championship (WRC)',
    summary:
      'Join 7,000+ teams across 60+ countries competing in 10 engineering categories—connecting Nigerian robotics talent to national qualifiers and international championships.',
    highlights: [
      'RoboSoccer, RoboWar & RoboRace',
      'Fastest Line Follower & Water Rocket',
      'Drone Racing & Innovation Contests',
      'International Ranking & Awards',
    ],
    image: wrcImg,
    ctaLabel: 'Explore WRC Events',
    to: '/robotics-competition',
    secondaryLabel: 'Register Team',
    secondaryTo: '/popup',
  },
  {
    number: '03',
    badge: 'Student Community',
    title: 'TechnoXian RoboClub',
    summary:
      'Engage students in schools, estates, and communities (10+ members) with year-round hands-on robotics builds, live virtual coaching, CBT quizzes, and verified certificates.',
    highlights: [
      'Primary, Secondary & Tertiary Tracks',
      'Live Virtual & In-Person Sessions',
      'Learning Management Portal Access',
      'Free Membership Kits & Branded Gear',
    ],
    image: roboClubImg,
    ctaLabel: 'Explore TX RoboClub',
    to: '/robotics-club',
    secondaryLabel: 'Join RoboClub',
    secondaryTo: '/register',
  },
  {
    number: '04',
    badge: 'AICRA & Abira Automation',
    title: 'Next Generation Robotics Lab (NXR)',
    summary:
      'Full-scale Robotics & Artificial Intelligence Innovation Labs built for secondary schools, polytechnics, and universities with authentic Abira Automation hardware.',
    highlights: [
      'Instrumentation & Mechanical Bays',
      'Robotics, AI & Software Workstations',
      'UAV & 3D Printing Fabrication',
      'Train-The-Trainer (TTT) Certification',
    ],
    image: nxrLabImg,
    ctaLabel: 'Explore NXR Lab',
    to: '/nxr-lab',
    secondaryLabel: 'Request Lab Inquiry',
    secondaryTo: '/nxr-lab-form',
  },
  {
    number: '05',
    badge: 'CSR & Ecosystem',
    title: 'Corporate RoboClub & Techno-Entrepreneurship',
    summary:
      'Empower organizations to champion STEM education, sponsor regional robotics clubs, and mentor young innovators turning technical prototypes into viable ventures.',
    highlights: [
      'Institutional & Corporate Teams',
      'Youth Pitch & Startup Mentorship',
      'Nationwide Volunteer Network',
      'Co-Branded STEM CSR Impact',
    ],
    image: corporateImg,
    ctaLabel: 'Explore Corporate Club',
    to: '/corporate-club',
    secondaryLabel: 'Register Organization',
    secondaryTo: '/corporate-form',
  },
];

export const ONBOARDING_STEPS = [
  {
    step: '01',
    title: 'Choose Your Pathway',
    detail:
      'Pick the right entry point: School Tech Centre partnership, TX RoboClub enrollment, NXR Lab setup, or WRC competition team.',
  },
  {
    step: '02',
    title: 'Quick Consultation or Signup',
    detail:
      'Book a 20-minute campus facility walkthrough for schools or complete your online registration form in under 3 minutes.',
  },
  {
    step: '03',
    title: 'Deploy Kits, Portal & Schedule',
    detail:
      'Receive Learning Portal credentials, robotics kits, co-branding materials, vetted instructors, and cashless Paystack centre setup.',
  },
  {
    step: '04',
    title: 'Learn, Assess & Compete',
    detail:
      'Run hands-on classes, track monthly CBT assessments and attendance, earn certificates, and compete on national and global stages.',
  },
];

export const MEMBERSHIP_PLANS = [
  {
    name: 'Basic Membership',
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
    name: 'Premium Membership',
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
    name: 'RoboClub (Institution)',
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
    name: 'RoboClub (Corporate)',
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
      'Your school provides 1–3 classrooms or a hall (minimum 25-student capacity), base power, furniture, lockable storage, and gate security. TechnoXian Nigeria provides robotics kits, 5 backup laptops (BYOD), vetted instructors, curriculum (Coding, Robotics, UI/UX, Web Dev, Data Analysis & AI for ages 7–17), marketing, portal access, and 100% cashless Paystack billing. Net collectible revenue is split 75% TechnoXian / 25% Host School with zero CapEx.',
  },
  {
    question: 'What is the difference between the Hub Model and Franchise Model?',
    answer:
      'The Hub Model requires ₦0 upfront capital—TechnoXian runs end-to-end operations and pays your school 25% of net collectible gross revenue (over ₦4.2M/year at 40 students). The Franchise Model carries a ₦1,000,000 one-time fee (setup, curriculum licensing, teacher training); the school collects 100% of fees with its own staff and remits a 20% royalty plus ₦3,000/student/term for portal access, exams, and certification.',
  },
  {
    question: 'Who can join TechnoXian Nigeria and what are the age requirements?',
    answer:
      'We serve learners from upper primary (age 7+) through secondary school, tertiary institutions, and working professionals. Our School Tech Centres focus specifically on ages 7–17, while TX RoboClub, NXR Labs, and WRC welcome secondary, university, and corporate teams.',
  },
  {
    question: 'Can my child join RoboClub if their school does not yet have a team?',
    answer:
      'Yes! Learners can join individually via our virtual sessions, attend weekend/holiday bootcamps at partner Tech Centres (such as Jaypecstar Academy, FHA, Lugbe), or form a neighborhood/estate RoboClub team of 10 or more learners.',
  },
  {
    question: 'How do you handle child safety and financial transparency at school centres?',
    answer:
      'All TechnoXian instructors pass background and reference checks prior to deployment, and weekend/holiday bootcamps enforce check-in/check-out registers with parent/guardian ID verification at pickup. Financially, we enforce a strict Zero-Cash Policy: every fee is paid via a dedicated Paystack link tagged with the school’s unique centre code (e.g., TECH-JAYPECSTAR-01).',
  },
  {
    question: 'How do students and staff access the Learning Management Portal?',
    answer:
      'Click "Portal Sign In" in the top navigation bar (or visit /login) to access course modules, weekly timetables, attendance registers, timed CBT quizzes, grades, and verified certificates.',
  },
];
