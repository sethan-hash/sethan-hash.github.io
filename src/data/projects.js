export const CASE_STUDIES = [
  {
    id: 'phishing-email-detector',
    code: 'PROJECT 01 // SECURITY + PYTHON',
    domainTags: ['CYBERSECURITY', 'PYTHON CLI'],
    title: 'Phishing Email Detector',
    year: '2026',
    description:
      'Rule-based Python 3 CLI security tool (zero external dependencies) that parses .eml files and raw multipart/plain-text emails to detect brand impersonation, Reply-To mismatches, deceptive or IP-based links, and phishing keywords across tiered LOW/MEDIUM/HIGH risk verdicts.',
    metrics: [
      { label: 'RUNTIME DEPS', value: 'Zero (Python Stdlib)' },
      { label: 'RULE GROUPS', value: '7 Scoring Checks' },
      { label: 'SCAM TAXONOMY', value: '5 Keyword Sets' },
      { label: 'INPUT MODES', value: '.eml / --text / CLI' },
    ],
    toggleLabel: 'Inspect Architecture',
    toggleIcon: 'account_tree',
    panelHeader: 'DETECTION PIPELINE // 5-STAGE RULE & SCORING FLOW',
    panelFlow: 'PARSE → KEYWORDS → SPOOF CHECKS → URL AUDIT → RISK VERDICT',
    stages: [
      {
        index: '01',
        step: 'STAGE 1',
        title: 'Email Header & Body Parsing',
        detail:
          'Uses Python email.message_from_string and parseaddr to extract From, Reply-To, Subject, and multipart or plain-text bodies from .eml files or raw input.',
      },
      {
        index: '02',
        step: 'STAGE 2',
        title: 'Keyword & Scam Bait Scan',
        detail:
          'Scans subject and body across 5 curated phishing sets: urgency, credential theft, financial prizes, education/internship scams, and banking/KYC/OTP bait (+2 pts/match).',
      },
      {
        index: '03',
        step: 'STAGE 3',
        title: 'Sender & Reply-To Spoof Checks',
        detail:
          'Flags sender display-name vs. domain brand impersonation (+5 pts) and mismatched From vs. Reply-To reply redirection (+3 pts).',
      },
      {
        index: '04',
        step: 'STAGE 4',
        title: 'URL & Formatting Audit',
        detail:
          'Extracts HTML and plain URLs via regex to flag link-text vs. href domain mismatches (+3 pts), IP-address URLs (+4 pts), and excessive caps/exclamations (+2 pts).',
      },
      {
        index: '05',
        step: 'STAGE 5',
        title: 'Weighted Score & CLI Verdict',
        detail:
          'Totals rule weights into LOW RISK (0–4), MEDIUM RISK (5–9), or HIGH RISK (10+) verdicts with itemized explanations in the terminal report.',
      },
    ],
    stack: ['Python', 'Regex (re)', 'email.parser', 'argparse CLI'],
    repoUrl: 'https://github.com/sethan-hash/phishing-email-detector',
    youtubeId: '26NyCvGriY4',
    demoDuration: 'LIVE DEMO',
  },
  {
    id: 'hospital-appointment-system',
    code: 'PROJECT 02 // FULL-STACK / SYSTEM',
    domainTags: ['FULL-STACK', 'MYSQL & RBAC'],
    title: 'Hospital Appointment System',
    year: '2026',
    description:
      'End-to-end hospital appointment booking and clinical records system connecting role-isolated Patient, Doctor, Receptionist, and Admin portals over a JWT-authenticated, rate-limited Node.js/Express and MySQL architecture.',
    metrics: [
      { label: 'ROLE PORTALS', value: '4 RBAC Portals' },
      { label: 'SLOT ENGINE', value: '409-Safe Scheduling' },
      { label: 'CLINICAL SYNC', value: 'Vitals + Rx Records' },
      { label: 'API HARDENING', value: 'JWT · Helmet · Limiter' },
    ],
    toggleLabel: 'System Overview',
    toggleIcon: 'lan',
    panelHeader:
      'SYSTEM OVERVIEW // PATIENT → BOOKING → DOCTOR SCHEDULE & CLINICAL SYNC',
    panelFlow: 'AUTH & RBAC → DISCOVERY → BOOKING → CLINICAL SYNC → CORE API',
    stages: [
      {
        index: '01',
        step: 'AUTH & RBAC',
        title: '4-Role JWT Access Isolation',
        detail:
          'Server-decoded JWT and bcrypt authentication isolating Patient, Doctor, Receptionist, and Admin portals across multi-tenant boundaries.',
      },
      {
        index: '02',
        step: 'DISCOVERY',
        title: 'Doctor Search & Live Schedule Sync',
        detail:
          'Patients search specialists and query real-time weekly availability synchronized directly with doctor schedule configurations.',
      },
      {
        index: '03',
        step: 'BOOKING',
        title: 'Conflict-Safe Appointment Lifecycle',
        detail:
          'Atomic slot booking with 409 double-booking prevention and instant slot release upon rescheduling or cancellation.',
      },
      {
        index: '04',
        step: 'CLINICAL SYNC',
        title: 'Diagnosis, Vitals & Medication Records',
        detail:
          'Doctors record consultation notes, vitals (BP, HR, SpO2), and prescriptions that sync immediately to patient medical histories.',
      },
      {
        index: '05',
        step: 'BACKEND CORE',
        title: 'Hardened Express + MySQL Persistence',
        detail:
          'Modular REST API protected with Helmet headers and express-rate-limit backed by relational MySQL clinical, review, and billing tables.',
      },
    ],
    stack: ['React', 'Node.js', 'Express', 'MySQL', 'JWT', 'Helmet'],
    repoUrl: 'https://github.com/sethan-hash/Hospital-Appointment-System',
    youtubeId: 'Q7dbZklAn-Q',
    demoDuration: 'LIVE DEMO',
  },
  /*
   * TEMPLATE — Uncomment and fill in to add Project #3 from https://github.com/sethan-hash in 30 seconds:
   * {
   *   id: 'project-03-slug',
   *   code: 'PROJECT 03 // DOMAIN',
   *   domainTags: ['AI & ML', 'SYSTEMS'],
   *   title: 'Project Title',
   *   year: '2026',
   *   description:
   *     'One-paragraph technical case study summarizing problem scope, architecture, and measurable outcomes.',
   *   metrics: [
   *     { label: 'METRIC 01', value: 'Value' },
   *     { label: 'METRIC 02', value: 'Value' },
   *     { label: 'METRIC 03', value: 'Value' },
   *     { label: 'METRIC 04', value: 'Value' },
   *   ],
   *   toggleLabel: 'Inspect Architecture',
   *   toggleIcon: 'account_tree',
   *   panelHeader: 'SYSTEM ARCHITECTURE // PIPELINE OVERVIEW',
   *   panelFlow: 'STAGE 01 → STAGE 02 → STAGE 03 → STAGE 04 → STAGE 05',
   *   stages: [
   *     { index: '01', step: 'STAGE 01', title: 'Component', detail: 'Brief engineering responsibility.' },
   *     { index: '02', step: 'STAGE 02', title: 'Component', detail: 'Brief engineering responsibility.' },
   *     { index: '03', step: 'STAGE 03', title: 'Component', detail: 'Brief engineering responsibility.' },
   *     { index: '04', step: 'STAGE 04', title: 'Component', detail: 'Brief engineering responsibility.' },
   *     { index: '05', step: 'STAGE 05', title: 'Component', detail: 'Brief engineering responsibility.' },
   *   ],
   *   stack: ['Python', 'JavaScript', 'SQL'],
   *   repoUrl: 'https://github.com/sethan-hash/your-repo-name',
   *   youtubeId: '',
   *   demoDuration: 'PENDING',
   * },
   */
];
