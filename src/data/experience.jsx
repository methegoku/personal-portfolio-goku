// Work experience, education and certifications.
// To add a new job, copy one object in `experience` and fill it in.
export const experience = [
  {
    role: 'Executive – IT Analyst',
    company: 'Nestavia Home Finance Private Limited',
    period: 'July 2025 – Present',
    location: 'Chennai, Tamil Nadu',
    points: [
      'Built a bank-balance fetch feature in core Java on the OneMoney Account Aggregator REST API, replacing an unreliable in-app balance check.',
      'Integrate and test vendor APIs (Signzy, Account Aggregator, MNRL, Airtel messaging, payment gateway) across loan verification workflows: KYC checks, message templates and consent-based data fetch.',
      'Built a web app on top of these APIs so non-technical teams can run verification checks and data fetches without manual effort.',
      'Designed and maintain a Supabase (PostgreSQL) reporting database with Row Level Security, SQL views and turnaround-time tracking from login to disbursement.',
      'Test and validate the Loan Origination and Loan Management Systems, taking requirements from request to release and tracing bugs to their root cause with the vendor team.',
      'Took part in migrating LOS document storage from AWS EC2 to Amazon S3, and in 2 BCP/DR failover drills; automated manual Excel workflows with Python.',
    ],
    tech: ['Java', 'REST APIs', 'Supabase', 'PostgreSQL', 'AWS S3', 'Python'],
  },
  {
    role: 'Web Development Intern (Remote, Part-time)',
    company: 'The Idea Company',
    period: 'June 2025 – Oct 2025',
    location: 'Remote',
    points: [
      'Developed responsive React.js web applications in a MERN stack environment, guiding AI coding tools (ChatGPT, then Claude) through each feature and reviewing and testing the code before shipping.',
      'Built and maintained landing pages and website components with mobile responsiveness and cross-browser compatibility.',
      'Used Supabase as the backend in place of a custom Express/Node.js server, speeding up development with built-in authentication and security.',
    ],
    tech: ['React.js', 'Supabase', 'AI-assisted development'],
  },
];

export const education = [
  {
    degree: 'B.E. Computer Science and Engineering',
    school: 'Easwari Engineering College',
    period: '2021 – 2025',
    detail: 'CGPA 8.0',
  },
  {
    degree: 'Higher Secondary (HSC)',
    school: 'K.P.C.V.S.S.S.',
    period: '2020 – 2021',
    detail: '75%',
  },
  {
    degree: 'Secondary School (SSLC)',
    school: 'K.P.C.V.S.S.S.',
    period: '2018 – 2019',
    detail: '76%',
  },
];

export const certifications = [
  {
    name: 'PostgreSQL Bootcamp',
    issuer: 'Udemy · Oct 2026',
    link: 'https://www.udemy.com/certificate/UC-7d1c5865-a01e-4bff-8a45-6ce6f2f617e9/',
  },
  {
    name: 'Java Full Stack',
    issuer: 'Greens Technologies · Jan – May 2025',
    link: '',
  },
  {
    name: 'Java (Basic)',
    issuer: 'HackerRank · Jan 2025',
    link: 'https://www.hackerrank.com/certificates/9189ab95fa1f',
  },
  {
    name: 'Responsive Web Design',
    issuer: 'freeCodeCamp · July 2024',
    link: 'https://www.freecodecamp.org/certification/methegoku/responsive-web-design',
  },
];
