export const PROFILE = {
  name: 'Sethan G',
  monogram: 'SG',
  email: 'sethan.bug@gmail.com',
  github: 'https://github.com/sethan-hash',
  linkedin: 'https://linkedin.com/in/sethan-g-546357270',
  avatarPath: `${import.meta.env.BASE_URL}avatar.jpg`,
  heroBadge: 'SRIT · B.TECH AI & DATA SCIENCE',
  heroSubtext:
    'B.Tech AI & DS undergraduate at SRIT focused on Python development, phishing detection utilities, and structured database-backed applications.',
  credentialsGrid: [
    {
      label: 'DEGREE & CGPA',
      value: 'B.Tech AI & DS · 7.6',
      isAccent: false,
      tabular: true,
    },
    {
      label: 'ORIGIN',
      value: 'Vellore / Coimbatore',
      isAccent: false,
      tabular: false,
    },
    {
      label: 'CORE STACK',
      // Top 3 languages/technologies detected across phishing-email-detector (Python)
      // and Hospital-Appointment-System (JavaScript/React/Express + MySQL/SQL)
      value: 'PYTHON · JS · SQL',
      isAccent: true,
      tabular: false,
    },
    {
      label: 'FOCUS',
      value: 'AI · Security · Systems',
      isAccent: false,
      tabular: false,
    },
  ],
};

export const FEATURED_PROJECTS = [
  {
    id: 'project-1',
    code: 'P-01 // SECURITY + PYTHON',
    demoTag: 'DEMO 01 · CLI V1',
    title: 'Phishing Email Detector',
    year: '2026',
    description:
      'Rule-based Python cybersecurity CLI tool that parses .eml files and raw email headers/bodies to detect sender spoofing, Reply-To mismatches, deceptive or IP-based URLs, and phishing keyword indicators.',
    highlights: [
      'Parses .eml & multipart emails to flag brand-domain sender spoofing and From vs. Reply-To mismatches.',
      'Scores link-text/href mismatches, IP-based URLs, and 5 scam keyword sets into LOW / MEDIUM / HIGH verdicts.',
    ],
    stack: ['Python', 'Regex (re)', 'email.parser', 'argparse CLI'],
    repoUrl: 'https://github.com/sethan-hash/phishing-email-detector',
    initialProgressClass: 'w-1/4',
    telemetryLines: [
      'STAGE 01 · PARSE .EML HEADERS & MULTIPART BODY',
      'STAGE 02 · SENDER / REPLY-TO / URL / KEYWORD RULES',
      'STAGE 03 · WEIGHTED VERDICT (LOW / MEDIUM / HIGH)',
    ],
  },
  {
    id: 'project-2',
    code: 'P-02 // SYSTEM',
    demoTag: 'DEMO 02 · FULL-STACK',
    title: 'Hospital Appointment System',
    year: '2026',
    description:
      'End-to-end hospital appointment booking and management system for scheduling patient visits, managing real-time doctor availability, and synchronizing role-based clinical records.',
    highlights: [
      'Role-isolated Patient, Doctor, Receptionist & Admin portals with 409 conflict-safe slot scheduling.',
      'Express + MySQL REST backend secured with JWT/bcrypt auth, Helmet headers, and rate limiting.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MySQL', 'JWT', 'Helmet'],
    repoUrl: 'https://github.com/sethan-hash/Hospital-Appointment-System',
    initialProgressClass: 'w-1/3',
    telemetryLines: [
      'PORTALS · PATIENT / DOCTOR / RECEPTIONIST / ADMIN',
      'API · EXPRESS + JWT RBAC + HELMET RATE-LIMIT',
      'STORAGE · MYSQL SCHEDULING & CLINICAL RECORDS',
    ],
  },
];

export const CERTIFICATIONS_AND_HACKATHONS = [
  {
    id: 'google-cybersec',
    tagLeft: 'CERTIFICATION',
    tagRight: 'COURSERA / CREDLY',
    title: 'Google Cybersecurity Certificate',
    subtitle: 'SIEM · LINUX · SQL · THREAT DETECTION',
    bullets: [
      'Hands-on training across SIEM dashboards, packet analysis, and incident detection workflows.',
      'Applied Linux administration, SQL security log querying, and automated threat triage.',
    ],
  },
  {
    id: 'ibm-clean-coding',
    tagLeft: 'SEP 22, 2026',
    tagRight: 'IBM · CECLCOIN',
    title: 'IBM — Clean Coding',
    subtitle: 'IBM CAREER EDUCATION PROGRAM · SKILLS NETWORK',
    bullets: [
      'Completed IBM Career Education training on readable, modular software structure, clear naming conventions, and single-responsibility functions.',
      'Applied systematic refactoring and maintainable code-quality practices to reduce technical debt across application codebases.',
    ],
  },
  {
    id: 'ibm-devops-agile-design-thinking',
    tagLeft: 'SEP 23, 2026',
    tagRight: 'IBM · CEDEAIIN',
    title: 'IBM — DevOps, Agile & Design Thinking',
    subtitle: 'IBM CAREER EDUCATION PROGRAM · SKILLS NETWORK',
    bullets: [
      'Trained in human-centered Design Thinking problem framing, user-focused ideation, and iterative delivery.',
      'Covered Agile sprint planning workflows and modern CI/CD DevOps engineering lifecycles.',
    ],
  },
];

export const EDUCATION_RECORDS = [
  {
    id: 'srit-btech',
    tagLeft: 'B.TECH · AI & DS',
    tagRight: '7.6 CGPA',
    title: 'Sri Ramakrishna Institute of Technology (SRIT)',
    subtitle: 'B.TECH ARTIFICIAL INTELLIGENCE & DATA SCIENCE',
    description:
      'Core focus on machine learning pipelines, statistical analysis, SQL/Python data engineering, and explainable cybersecurity systems.',
  },
  {
    id: 'vidhyalakshmi-cbse',
    tagLeft: '2023 & 2025',
    tagRight: 'CBSE BOARD',
    title: 'Vidhyalakshmi School (CBSE)',
    subtitle: 'HIGHER SECONDARY & SECONDARY EDUCATION',
    bullets: [
      'Class XII (2025) — 72%',
      'Class X (2023) — 78%',
    ],
  },
];

export const ABOUT_BIO = {
  headline:
    'AI & Data Science undergraduate combining practical Python tooling with full-stack systems and cybersecurity fundamentals.',
  body:
    'Originally from Vellore, I am pursuing a B.Tech in Artificial Intelligence & Data Science at Sri Ramakrishna Institute of Technology (SRIT). My shipped work focuses on rule-based phishing detection utilities in Python, structured MySQL/Express/React applications, and foundational cybersecurity practices.',
  facts: [
    { label: 'ORIGIN', value: 'Vellore, Tamil Nadu' },
    { label: 'INSTITUTE', value: 'SRIT, Coimbatore' },
    { label: 'DEGREE & CGPA', value: 'B.Tech AI & DS · 7.6' },
  ],
};

export const SKILLS_MATRIX = [
  {
    code: '01 // LANGUAGES',
    title: 'Languages',
    skills: ['Python', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    code: '02 // LIBRARIES & DATA',
    title: 'Libraries & Data',
    skills: [
      'React',
      'React Router',
      'Node.js',
      'Express',
      'MySQL',
      'Regex (re)',
      'email.parser',
      'argparse',
    ],
  },
  {
    code: '03 // TOOLS & SECURITY',
    title: 'Tools & Security Foundations',
    skills: [
      'Git',
      'GitHub',
      'Vite',
      'JWT & bcryptjs',
      'Helmet',
      'Linux',
      'Threat Detection',
    ],
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'srit-btech-timeline',
    period: 'UNDERGRADUATE · CURRENT',
    metric: '7.6 CGPA',
    institution: 'Sri Ramakrishna Institute of Technology (SRIT)',
    program: 'B.Tech in Artificial Intelligence & Data Science',
    location: 'Coimbatore, Tamil Nadu',
    notes:
      'Focus across machine learning systems, statistical data modeling, relational DBMS engineering, and applied cybersecurity.',
  },
  {
    id: 'vidhyalakshmi-xii',
    period: '2025 · CBSE',
    metric: '72%',
    institution: 'Vidhyalakshmi School (CBSE)',
    program: 'Class XII — Higher Secondary',
    location: 'Vellore, Tamil Nadu',
    notes: 'Completed senior secondary STEM curriculum under the CBSE board.',
  },
  {
    id: 'vidhyalakshmi-x',
    period: '2023 · CBSE',
    metric: '78%',
    institution: 'Vidhyalakshmi School (CBSE)',
    program: 'Class X — Secondary School',
    location: 'Vellore, Tamil Nadu',
    notes: 'Core academic foundation in mathematics, sciences, and analytical computing.',
  },
];

export const CODING_PROFILES = [
  { label: 'LeetCode', href: 'https://leetcode.com/' },
  { label: 'HackerRank', href: 'https://www.hackerrank.com/' },
  { label: 'GeeksforGeeks', href: 'https://www.geeksforgeeks.org/' },
];
