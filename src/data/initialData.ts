import {
  MonthlyPerformance,
  ThresholdConfig,
  UniversityItem,
  ExperienceItem,
  EducationItem,
  ResearchItem,
  ProjectItem,
} from '@/types/portfolio';
import { ASSETS } from '@/config/assets';

export const PROFILE_INFO = {
  name: 'Vansh Chauhan',
  role: 'Career Development Advisor',
  organization: 'College Vidya',
  headline: 'Career Development Advisor | Student Enrollment & University Relations | OLODL Education Specialist',
  tagline: 'Connecting Students with the Right Education. Turning Opportunities into Admissions.',
  summary:
    'I help students discover the right online and distance learning opportunities, make informed academic decisions, and complete their enrollment journey with confidence.',
  location: 'Noida, Uttar Pradesh, India',
  email: 'chauhsnvansh@gmail.com',
  phone: '9012858461',
  phoneFormatted: '+91 90128 58461',
  linkedin: 'https://www.linkedin.com/in/vansh-chauhan-bba-finance',
  linkedinDisplay: 'linkedin.com/in/vansh-chauhan-bba-finance',
  badges: [
    'College Vidya Professional',
    'Student Enrollment Specialist',
    'OLODL Education',
    'University Relations',
    'Performance Driven',
  ],
  about:
    'I am a motivated and career-focused professional working at College Vidya as a Career Development Advisor. My professional journey revolves around student counseling, university relationships, online and distance learning education, and admission enrollment. I guide students in selecting suitable academic programs based on their educational backgrounds, interests, and career aspirations. My responsibilities involve understanding student requirements, explaining university programs, supporting enrollment procedures, addressing student queries, and maintaining strong relationships throughout the admission journey. I believe that education is not just about choosing a university or degree. It is about helping individuals make decisions that shape their future. I am passionate about professional growth, business performance, communication, technology, and innovation.',
};

export const INITIAL_THRESHOLDS: ThresholdConfig = {
  needsImprovementMax: 49,
  progressingMax: 74,
  nearTargetMax: 99,
  targetAchievedMax: 100,
};

// Mandatory monthly performance cards (April 2026 to December 2026)
export const INITIAL_PERFORMANCE_DATA: MonthlyPerformance[] = [
  {
    id: '2026-04',
    month: 'April',
    year: 2026,
    label: 'April 2026',
    admissions: 5,
    targetAchievement: 76,
  },
  {
    id: '2026-05',
    month: 'May',
    year: 2026,
    label: 'May 2026',
    admissions: 9,
    targetAchievement: 141,
  },
  {
    id: '2026-06',
    month: 'June',
    year: 2026,
    label: 'June 2026',
    admissions: 7,
    targetAchievement: 104,
  },
  {
    id: '2026-07',
    month: 'July',
    year: 2026,
    label: 'July 2026',
    admissions: 8,
    targetAchievement: 121,
  },
  {
    id: '2026-08',
    month: 'August',
    year: 2026,
    label: 'August 2026',
    admissions: 7,
    targetAchievement: 101,
  },
  {
    id: '2026-09',
    month: 'September',
    year: 2026,
    label: 'September 2026',
    admissions: 6,
    targetAchievement: 123,
  },
  {
    id: '2026-10',
    month: 'October',
    year: 2026,
    label: 'October 2026',
    admissions: 4,
    targetAchievement: 96,
  },
  {
    id: '2026-11',
    month: 'November',
    year: 2026,
    label: 'November 2026',
    admissions: 7,
    targetAchievement: 167,
  },
  {
    id: '2026-12',
    month: 'December',
    year: 2026,
    label: 'December 2026',
    admissions: 6,
    targetAchievement: 106,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-college-vidya',
    company: 'College Vidya',
    role: 'Career Development Advisor',
    duration: 'December 2025 – Present',
    location: 'Noida, Uttar Pradesh, India',
    isCurrent: true,
    badge: 'Primary Current Role',
    responsibilities: [
      'Guiding students in selecting suitable online and distance learning degree programs based on background and aspirations.',
      'Providing personalized, unbiased career counseling for higher education candidates.',
      'Supporting students end-to-end throughout the admission and enrollment process.',
      'Explaining university programs, accreditations (UGC-DEB, NAAC), eligibility criteria, and educational opportunities.',
      'Handling student queries rapidly and empathetically through calls, WhatsApp messages, and CRM systems.',
      'Building enduring, trust-based relationships with students and parents.',
      'Supporting university admission targets and enrollment metrics.',
      'Maintaining proactive student communication, follow-ups, and documentation verification.',
      'Contributing actively to enrollment performance, student satisfaction, and business growth.',
    ],
    keyImpact: 'Pivotal role driving student enrollment conversion across premier UGC-DEB approved university partners.',
  },
  {
    id: 'exp-uu-crm-specialist',
    company: 'Uttaranchal University',
    role: 'Customer Relationship Management Specialist',
    duration: 'April 2025 – August 2025',
    location: 'Dehradun, Uttarakhand, India',
    responsibilities: [
      'Managing student and stakeholder relationships across multiple academic departments.',
      'Handling inquiries promptly and systematically resolving applicant and student concerns.',
      'Supporting institutional data management, lead tracking, and analytical reporting.',
      'Coordinating cross-functionally between academic counseling and administration wings.',
      'Improving communication touchpoints and driving higher student engagement rates.',
    ],
    keyImpact: 'Enhanced response consistency and streamlined student query resolution workflows.',
  },
  {
    id: 'exp-uu-crm-manager',
    company: 'Uttaranchal University',
    role: 'Customer Relationship Management Manager',
    duration: 'May 2024 – August 2024',
    location: 'Dehradun, Uttarakhand, India',
    responsibilities: [
      'Managed customer and applicant interaction records leveraging advanced CRM tools.',
      'Handled high-volume student queries across admission seasons with precision.',
      'Improved communication efficiency by 25% through refined response pipelines.',
      'Collaborated closely with admissions marketing teams on campaign outreach.',
      'Supported outreach initiatives and campus engagement drives for prospective learners.',
    ],
    keyImpact: 'Delivered a documented 25% increase in communication workflow efficiency.',
  },
  {
    id: 'exp-wayspire',
    company: 'Wayspire',
    role: 'Campus Ambassador',
    duration: 'November 2023 – December 2023',
    location: 'Campus Engagement',
    responsibilities: [
      'Represented the EdTech organization on campus to build student awareness.',
      'Promoted skill development workshops and fostered active student participation.',
      'Supported digital marketing activities, social media outreach, and peer engagement.',
    ],
    keyImpact: 'Successfully catalyzed student participation in professional development programs.',
  },
];

export const UNIVERSITIES: UniversityItem[] = [
  {
    id: 'uttaranchal',
    name: 'Uttaranchal University',
    shortName: 'UU',
    tagline: 'Excellence in Online & Distance Higher Education',
    description:
      'Premier institution accredited NAAC A+ offering industry-aligned online and distance learning degrees with modern digital pedagogy.',
    offerings: [
      'Online BBA & MBA (Multiple Specializations)',
      'Online BCA & MCA (Cloud & AI Focus)',
      'Online BA & MA Programs',
    ],
    accreditation: 'NAAC A+ Grade | UGC-DEB Entitled',
    logo: ASSETS.universities.uttaranchal.logo,
    brandColor: ASSETS.universities.uttaranchal.brandColor,
    glowColor: ASSETS.universities.uttaranchal.glowColor,
    officialSite: 'https://onlineuu.in',
  },
  {
    id: 'lpu',
    name: 'Lovely Professional University',
    shortName: 'LPU Online',
    tagline: 'Transforming Education Through Next-Gen Technology',
    description:
      'Ranked among India’s top universities, LPU Online provides globally recognized, UGC-entitled programs with a robust LMS and live interactive sessions.',
    offerings: [
      'Online MBA (Dual Specialization)',
      'Online MCA & BCA (Software Engg & Data Science)',
      'Online B.Com, M.Com & Arts Degrees',
    ],
    accreditation: 'NAAC A++ Grade | NIRF Ranked Top 50',
    logo: ASSETS.universities.lpu.logo,
    brandColor: ASSETS.universities.lpu.brandColor,
    glowColor: ASSETS.universities.lpu.glowColor,
    officialSite: 'https://www.lpuonline.com',
  },
  {
    id: 'manipal',
    name: 'Manipal University (Online Manipal)',
    shortName: 'Online Manipal',
    tagline: 'Legacy of Academic Excellence Delivered Online',
    description:
      'A legendary name in higher education offering cutting-edge online degrees from Manipal University Jaipur with global alumni access.',
    offerings: [
      'Online MBA with Coursera Professional Certifications',
      'Online MCA & BCA (Full Stack & Analytics)',
      'Online BBA & B.Com with BFSI Focus',
    ],
    accreditation: 'NAAC A+ Grade | UGC-Entitled | AICTE Approved',
    logo: ASSETS.universities.manipal.logo,
    brandColor: ASSETS.universities.manipal.brandColor,
    glowColor: ASSETS.universities.manipal.glowColor,
    officialSite: 'https://www.onlinemanipal.com',
  },
  {
    id: 'amity',
    name: 'Amity University Online',
    shortName: 'Amity Online',
    tagline: 'India’s 1st UGC-Recognized Online University',
    description:
      'Global standard curriculum with international faculty masterclasses, career webinars, and QS 5-star rated online learning management.',
    offerings: [
      'Online MBA (Global Accreditations - WASC & QAA)',
      'Online MCA, BCA & B.Tech Integration',
      'Online Journalism & Mass Communication',
    ],
    accreditation: 'NAAC A+ Grade | QS World Ranked | WASC USA',
    logo: ASSETS.universities.amity.logo,
    brandColor: ASSETS.universities.amity.brandColor,
    glowColor: ASSETS.universities.amity.glowColor,
    officialSite: 'https://amityonline.com',
  },
  {
    id: 'nmims',
    name: 'NMIMS CDOE',
    shortName: 'NMIMS Online',
    tagline: 'Benchmark in Executive & Distance Management Education',
    description:
      'The Centre for Distance and Online Education at SVKM’s NMIMS is celebrated for premier management credentials, case studies, and corporate network.',
    offerings: [
      'Online MBA (Marketing, Finance, Operations, HR)',
      'Executive Management Programs (1-Year Diplomas)',
      'Online B.Com & BBA in Capital Markets',
    ],
    accreditation: 'NAAC A+ Grade | Category-1 Autonomy by UGC',
    logo: ASSETS.universities.nmims.logo,
    brandColor: ASSETS.universities.nmims.brandColor,
    glowColor: ASSETS.universities.nmims.glowColor,
    officialSite: 'https://online.nmims.edu',
  },
  {
    id: 'dpu',
    name: 'DPU Pune (Dr. D. Y. Patil Vidyapeeth)',
    shortName: 'DPU COL',
    tagline: 'Excellence in Healthcare, Management & Tech Education',
    description:
      'Centre for Online Learning at Dr. D. Y. Patil Vidyapeeth Pune delivers world-class accredited flexible degrees designed for working professionals.',
    offerings: [
      'Online MBA (Hospital & Healthcare, Finance, IT)',
      'Online BBA (Global Business & Retail)',
      'Certificate Programs in Digital Marketing & Logistics',
    ],
    accreditation: 'NAAC A++ Grade (CGPA 3.64) | UGC-DEB Approved',
    logo: ASSETS.universities.dpu.logo,
    brandColor: ASSETS.universities.dpu.brandColor,
    glowColor: ASSETS.universities.dpu.glowColor,
    officialSite: 'https://www.dpuonline.com',
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Student & Business Skills',
    description: 'Advisory, relationship cultivation, and enrollment execution expertise',
    icon: 'Users',
    skills: [
      'Career Development',
      'Student Counseling',
      'Student Enrollment',
      'Admission Management',
      'Relationship Management',
      'Communication',
      'Brand Awareness',
      'Cross-functional Coordination',
    ],
  },
  {
    title: 'Technical & Analytical Skills',
    description: 'Technology stacks, data management, and operational problem solving',
    icon: 'BarChart3',
    skills: [
      'CRM Systems',
      'Data Management',
      'Data Analysis',
      'Research',
      'Digital Marketing',
      'Business Problem Solving',
    ],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'edu-uu-bba',
    institution: 'Uttaranchal University',
    degree: 'Bachelor of Business Administration (BBA)',
    specialization: 'Banking and Financial Support Services',
    duration: 'August 2023 – June 2026',
    location: 'Dehradun, Uttarakhand, India',
    description:
      'Core academic coursework focused on financial analysis, banking operations, investment management, and corporate business strategy.',
    logoText: 'UU',
  },
  {
    id: 'edu-angels-12',
    institution: "Angel's Academy School",
    degree: '12th Grade – Higher Secondary Certificate',
    specialization: 'Commerce Stream',
    duration: 'August 2022 – April 2023',
    location: 'Bahadrabad, Haridwar, Uttarakhand',
    description:
      'Specialized focus on Accountancy, Economics, Business Studies, and Mathematics with distinguished academic performance.',
    logoText: 'AA',
  },
  {
    id: 'edu-angels-10',
    institution: 'Angels Academy',
    degree: 'High School Diploma (10th Standard)',
    specialization: 'Business / Commerce Foundation',
    duration: 'Secondary Education',
    location: 'Bahadrabad, Haridwar, Uttarakhand',
    description:
      'Foundational secondary education with emphasis on analytical reasoning, languages, and general commerce fundamentals.',
    logoText: 'AA',
  },
];

export const RESEARCH_DATA: ResearchItem = {
  title:
    'The Impact of Humanoid Robots on Human Collaboration and Workflow Optimization W.R.T. TESLA Company',
  publication: 'IEEE Xplore',
  status: 'Published Academic Research',
  paperContext:
    'This research paper examines how humanoid robotics, specifically examining Tesla’s robotic workflows (such as Tesla Optimus and manufacturing automation), reshape human-robot collaborative ergonomics, operational efficiency, and scalable industrial workforce optimization.',
  researchInterests: [
    'Human-Robot Collaboration',
    'Workflow Optimization',
    'Business Technology',
    'Artificial Intelligence',
    'Organizational Efficiency',
  ],
  ieeeUrl: 'https://ieeexplore.ieee.org',
};

export const PROJECT_DATA: ProjectItem = {
  name: 'Fitme – Meal Delivery App',
  category: 'Entrepreneurial Concept & Business Model',
  tagline: 'Healthy Nutrition, Precision Calorie Matching, Seamless Doorstep Delivery',
  description:
    'An entrepreneurial concept focused on fitness, food technology, and convenient meal delivery solutions. Conceptualized to bridge the gap between busy urban professionals and personalized, macro-counted nutritional meal plans.',
  technologies: ['Mobile UI/UX', 'Nutritional Analytics', 'Supply Chain Logistics', 'Consumer Tech'],
  keyHighlights: [
    'Subscription-based culinary logistics model tailored to personal fitness goals.',
    'Curated nutrient tracking matched with regional kitchens.',
    'Streamlined digital customer onboarding and daily meal customization flow.',
  ],
};
