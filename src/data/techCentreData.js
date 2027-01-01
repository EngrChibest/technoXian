/**
 * Structured content and financial projection helpers for
 * TechnoXian Nigeria Co-Branded School Tech Centres (Proposal v2.0).
 */

export const CURRICULUM_TRACKS = [
  {
    title: 'Coding & Programming',
    tools: 'Scratch & Python',
    summary: 'Logical thinking, algorithms, and real-world software builds tailored to learners aged 7+.',
  },
  {
    title: 'Robotics & Automation',
    tools: 'Sensors, Microcontrollers & Bots',
    summary: 'Hands-on robotics kits and engineering challenges preparing learners for international stages.',
  },
  {
    title: 'Product Design (UI/UX)',
    tools: 'Figma & Wireframing',
    summary: 'Human-centred design, interface prototyping, and digital product thinking.',
  },
  {
    title: 'Web & Game Development',
    tools: 'HTML/CSS/JS & Roblox',
    summary: 'Interactive websites and structured game worlds that turn screen time into builder time.',
  },
  {
    title: 'Data Analysis',
    tools: 'Spreadsheets, Charts & Insights',
    summary: 'Collecting, cleaning, and visualizing data to answer practical everyday questions.',
  },
  {
    title: 'Artificial Intelligence (AI)',
    tools: 'Applied AI Literacy & Projects',
    summary: 'Foundational machine learning concepts, responsible AI use, and intelligent mini-projects.',
  },
];

export const REVENUE_STREAMS = [
  {
    title: 'After-School Tech Club',
    schedule: '2 Days / Week · 2:00 PM – 5:00 PM',
    description: 'Transforms quiet afternoon classrooms into vibrant hands-on coding and robotics sessions.',
  },
  {
    title: 'Weekend Tech Bootcamps',
    schedule: 'Saturdays · 10:00 AM – 2:00 PM',
    description: 'High-impact Saturday cohorts bringing neighborhood families onto campus while growing enrolment.',
  },
  {
    title: 'Holiday Tech Bootcamps',
    schedule: 'Agreed School Vacation Windows',
    description: 'Intensive holiday innovation camps aligned to your academic calendar.',
  },
  {
    title: 'In-School Tech Club',
    schedule: 'Optional Timetable Integration',
    description: 'Curriculum-aligned club integration anchored to active Learning Portal seats.',
  },
];

export const HUB_HOST_PROVIDES = [
  {
    heading: 'Dedicated Space',
    detail:
      '1–3 classrooms or a hall (minimum 25-student capacity per space), available 2 weekdays/week (2:00 PM – 5:00 PM), Saturdays (10:00 AM – 2:00 PM), plus agreed holiday bootcamp windows—aligned so sessions never clash with exams or PTA days.',
  },
  {
    heading: 'Base Infrastructure & Storage',
    detail:
      'Base campus power supply, 25 chairs and tables per active room, and one lockable cabinet or storage room where TechnoXian hardware is stored on-site.',
  },
  {
    heading: 'Campus Security & Access',
    detail:
      'Standard gate security and controlled campus access during scheduled after-school, weekend, and holiday hours.',
  },
  {
    heading: 'Parent & Community Endorsement',
    detail:
      'Endorsement to share programme updates with enrolled parents and permission to host vetted community learners on weekends and holidays.',
  },
];

export const HUB_TX_PROVIDES = [
  {
    heading: 'Hardware, Kits & Co-Branding',
    detail:
      'Robotics kits, microcontrollers, extension boxes, and co-branded backdrops/banners. Operates on BYOD + 5 TechnoXian backup laptops per cohort (optional full fleet available via addendum).',
  },
  {
    heading: 'Curriculum & Vetted Instructors',
    detail:
      'Globally benchmarked 6-track curriculum for ages 7+, delivered by background- and reference-vetted instructors with guaranteed substitute coverage.',
  },
  {
    heading: 'End-to-End Business Operations',
    detail:
      'Digital and print marketing, parent onboarding, customer support, capped weekend power support, and 100% cashless Paystack billing.',
  },
  {
    heading: 'Portal, Demo Days & School Perks',
    detail:
      'LMS portal, monthly CBT assessments, End-of-Term Campus Demo Days, free upskilling for 1–2 existing school ICT teachers, and 2 complimentary scholarship seats per 40+ active cohort.',
  },
];

export const HUB_SPLIT_TIERS = [
  {
    key: 'launch',
    label: 'Launch Tier',
    range: '15 – 34 Students',
    minStudents: 15,
    maxStudents: 34,
    txPct: 75,
    schoolPct: 25,
    schoolNetPct: 22.5,
    coordPct: 2.5,
  },
  {
    key: 'target',
    label: 'Target Tier',
    range: '35 – 59 Students',
    minStudents: 35,
    maxStudents: 59,
    txPct: 70,
    schoolPct: 30,
    schoolNetPct: 27,
    coordPct: 3,
    highlight: true,
  },
  {
    key: 'scale',
    label: 'Scale Tier',
    range: '60+ Students',
    minStudents: 60,
    maxStudents: Infinity,
    txPct: 60,
    schoolPct: 40,
    schoolNetPct: 36,
    coordPct: 4,
  },
];

export function getHubSplitForStudents(students) {
  if (students >= 60) return HUB_SPLIT_TIERS[2];
  if (students >= 35) return HUB_SPLIT_TIERS[1];
  return HUB_SPLIT_TIERS[0];
}

export const HUB_REVENUE_TIERS = [
  { tier: '25 Students (Launch)', students: 25, fee: 35000 },
  { tier: '40 Students (Target)', students: 40, fee: 35000, highlight: true },
  { tier: '60 Students (Scale)', students: 60, fee: 35000 },
];

export const GOVERNANCE_PILLARS = [
  {
    key: 'roles',
    title: 'Clear Operating Roles',
    points: [
      'TechnoXian Nigeria manages curriculum updates, instructor payroll, central marketing, Paystack billing, monthly assessments, Campus Demo Days, and QA.',
      'School-Appointed Centre Coordinator (ideally the ICT Head) handles facility opening, base power check, and attendance sign-off—receiving a ring-fenced stipend (10% of the Host School’s share).',
      'Lead Instructor (TechnoXian) delivers classes, conducts monthly portal assessments, and leaves classrooms tidy and reset after every session.',
    ],
  },
  {
    key: 'cashless',
    title: 'Dual-Sided Cashless Transparency',
    points: [
      'Strict Zero-Cash Policy: all registrations and renewals flow via a dedicated Paystack link tagged with your school’s unique centre code (e.g., TECH-SCHOOL-01).',
      'Automated Paystack Split Payments (Subaccounts) or direct settlement within 5 business days of month-end with itemized reports.',
      'Proprietor/Principal receives live read-only Portal dashboard visibility into paid enrolments and attendance.',
    ],
  },
  {
    key: 'sla',
    title: 'TechnoXian Quality Guarantee (SLA)',
    points: [
      'Guaranteed qualified substitute instructor coverage—zero unannounced class cancellations.',
      'Host School holds the right to request an instructor swap within 7 days for conduct, punctuality, or quality concerns.',
      'Leave-It-Clean protocol after every session plus an End-of-Term Campus Demo Day showcasing student robots and apps to parents.',
    ],
  },
  {
    key: 'safety',
    title: 'Child Safety & Campus Indemnity',
    points: [
      'All TechnoXian instructors pass documented background and reference checks before campus deployment.',
      'Weekend and holiday bootcamps enforce strict check-in/check-out registers and mandatory parent/guardian ID verification at pickup.',
      'Every external learner completes an online Parental Indemnity Waiver & Emergency Medical Contact form during Paystack checkout.',
    ],
  },
  {
    key: 'custody',
    title: 'Mutual Hardware Custody & Set-Off',
    points: [
      'Stored equipment is logged in a mutually signed Asset Inventory Sheet inside the school’s designated lockable cabinet.',
      'TechnoXian covers normal wear and tear, classroom component wear, and any loss from TechnoXian staff negligence.',
      'Verified theft or facility negligence while properly locked in school custody is jointly investigated and settled via Right of Set-Off per the signed MOU.',
    ],
  },
  {
    key: 'terms',
    title: 'Launch Gate, Exclusivity & Growth Review',
    points: [
      '15-student Pre-Launch Viability Gate ensures cohorts open strong after a Free 1-Day Campus Robotics & AI Experience Day.',
      '12-month auto-renewable term with scoped external exclusivity (never restricts internal school ICT teachers or WAEC/NECO classes) and 12-month mutual non-solicitation.',
      'Collaborative Joint Enrolment Growth Review if active enrolment stays below 25 paying students for 3 consecutive months.',
    ],
  },
];

export const LAUNCH_STEPS = [
  {
    step: '01',
    title: '20-Minute Facility Walkthrough',
    detail: 'Inspect 1–3 candidate classrooms, confirm base power and lockable storage, and select the Hub or Franchise model.',
  },
  {
    step: '02',
    title: 'Free 1-Day Campus Experience Day',
    detail: 'TechnoXian brings robotics kits and instructors to your campus at ₦0 cost for a live demo with pupils and parents, opening instant Paystack pre-registration.',
  },
  {
    step: '03',
    title: 'Sign MOU & Launch Cohort',
    detail: 'Once the 15-student Launch Gate is cleared, we deploy co-branding, activate your Paystack centre code, onboard learners to the Portal, and begin Week 1.',
  },
];

export const PARTNER_TECH_CENTRES = [];

export function formatNaira(amount) {
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}

export function formatMillions(amount) {
  const m = amount / 1_000_000;
  return `₦${m.toFixed(2)}M`;
}
