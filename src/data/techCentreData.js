/**
 * Structured content and financial projection helpers for
 * TechnoXian Nigeria Co-Branded School Tech Centres.
 */

export const CURRICULUM_TRACKS = [
  {
    title: 'Coding & Programming',
    tools: 'Scratch & Python',
    summary: 'Logical thinking, algorithms, and real-world software builds tailored to ages 7–17.',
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
    description: 'High-impact Saturday cohorts open to both enrolled students and the surrounding community.',
  },
  {
    title: 'Holiday Tech Bootcamps',
    schedule: 'Agreed School Vacation Windows',
    description: 'Intensive holiday innovation camps that keep campus spaces productive year-round.',
  },
  {
    title: 'In-School Tech Club',
    schedule: 'Integrated Into School Timetable',
    description: 'Optional curriculum-aligned integration during regular school club periods.',
  },
];

export const HUB_HOST_PROVIDES = [
  {
    heading: 'Dedicated Space',
    detail:
      '1–3 classrooms or a hall (minimum 25-student capacity), available two days a week (After-school: 2:00 PM – 5:00 PM; Saturdays: 10:00 AM – 2:00 PM) plus agreed holiday bootcamp windows.',
  },
  {
    heading: 'Infrastructure & Utilities',
    detail:
      'Base power supply, 25 chairs and tables per space, and one lockable cabinet or storage room if TechnoXian hardware is kept on-site.',
  },
  {
    heading: 'Campus Security & Access',
    detail:
      'Standard gate security and controlled campus access during scheduled club and bootcamp hours.',
  },
  {
    heading: 'Community Engagement',
    detail:
      'Endorsement and permission to share programme communications with enrolled parents and the surrounding community.',
  },
];

export const HUB_TX_PROVIDES = [
  {
    heading: 'Hardware & Learning Kits',
    detail:
      'Robotics kits, extension boxes, and co-branded display materials (banners, standees). Operates on a BYOD laptop policy supplemented by 5 TechnoXian backup laptops per cohort (or a full TechnoXian fleet at an agreed ratio, if required).',
  },
  {
    heading: 'Curriculum & Vetted Instructors',
    detail:
      'Globally benchmarked curriculum (Scratch, Roblox, Figma, Robotics, Python, AI) delivered by trained, background-vetted instructors.',
  },
  {
    heading: 'End-to-End Business Operations',
    detail:
      'Digital and print marketing, student onboarding, customer support, and 100% cashless Paystack fee collection.',
  },
  {
    heading: 'Certification & Learning Portal',
    detail:
      'Student certificates, branded T-shirts, Learning Management Portal access, monthly assessments, and continuous quality assurance.',
  },
];

export const HUB_REVENUE_TIERS = [
  { tier: '25 Students (Minimum)', students: 25, fee: 35000 },
  { tier: '40 Students (Target)', students: 40, fee: 35000, highlight: true },
  { tier: '60 Students (Scale)', students: 60, fee: 35000 },
];

export const GOVERNANCE_PILLARS = [
  {
    key: 'roles',
    title: 'Clear Operating Roles',
    points: [
      'TechnoXian Nigeria handles curriculum delivery, instructor recruitment & payroll, central marketing, Paystack billing, examinations, and quality assurance.',
      'School-Appointed Centre Coordinator serves as single point of contact for opening the facility, verifying power, and signing attendance registers (paid a monthly stipend out of the school’s 25% share).',
      'Lead Instructor (TechnoXian) delivers classes, conducts monthly portal assessments, and manages classroom conduct.',
    ],
  },
  {
    key: 'cashless',
    title: 'Zero-Cash Financial Controls',
    points: [
      'Strictly no cash payments are accepted at any Tech Centre by either party.',
      'All registrations and renewals flow through a dedicated TechnoXian Paystack link tagged with a unique centre code (e.g., TECH-JAYPECSTAR-01).',
      'Automated transaction summaries and settlement transfers are delivered to the partner school at month-end.',
    ],
  },
  {
    key: 'branding',
    title: 'Official Co-Branding',
    points: [
      'Official designation: “TechnoXian Tech Centre @ [Partner School]”.',
      'Standardized backdrop, roll-up banners, and directional signage provided by TechnoXian.',
      'Positions your school as a premier technology-forward institution in its community.',
    ],
  },
  {
    key: 'safety',
    title: 'Child Safety & Safeguarding',
    points: [
      'All TechnoXian instructors complete background and reference checks before campus deployment.',
      'For weekend and holiday bootcamps involving external community learners, TechnoXian and campus security enforce a strict check-in/check-out register.',
      'Mandatory parent/guardian ID verification at pickup for all external bootcamp attendees.',
    ],
  },
  {
    key: 'custody',
    title: 'Hardware Custody & Liability',
    points: [
      'All on-site equipment is logged in a signed Asset Inventory Sheet and stored in the school’s designated lockable cabinet.',
      'TechnoXian covers normal wear and tear across robotics kits and backup devices.',
      'Loss or damage from theft, unauthorized access, or facility negligence while in school custody is jointly investigated and indemnified per the signed MOU.',
    ],
  },
  {
    key: 'terms',
    title: 'Term, Exclusivity & Standards',
    points: [
      '12-month initial term from launch, automatically renewable upon mutual agreement.',
      'Campus exclusivity for TechnoXian as the school’s external hands-on Tech Centre partner during the term, plus 12-month mutual non-solicitation of instructors and coordinators.',
      'Performance benchmark: if enrolment falls below 25 paying students for 3 consecutive months, the centre undergoes a joint review.',
    ],
  },
];

export const PARTNER_TECH_CENTRES = [
  {
    name: 'Jaypecstar Academy',
    location: 'FHA, Lugbe, Abuja',
    designation: 'TechnoXian Tech Centre @ Jaypecstar Academy',
    centreCode: 'TECH-JAYPECSTAR-01',
    model: 'Flagship Co-Branded Partner Centre',
    programs: ['After-School Tech Club', 'Saturday Bootcamps', 'Holiday Tech Bootcamps'],
    description:
      'Bringing hands-on Coding, Robotics, UI/UX Product Design, Web Development, Data Analysis, and AI to students aged 7–17 across FHA, Lugbe and surrounding Abuja communities.',
  },
];

export function formatNaira(amount) {
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}
