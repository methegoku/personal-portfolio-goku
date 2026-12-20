// ─────────────────────────────────────────────────────────────
// Projects shown on the portfolio.
//
// To add a new project, copy one of the objects below, paste it
// into the list and fill in the fields. Nothing else needs to change.
//
//   title       – project name
//   label       – optional small label, e.g. 'Company Project'
//   description – one or two sentences on what it does
//   highlights  – optional short bullet points
//   icon        – a react-icons icon shown on the card (or use `image`
//                 with a picture imported from src/assets)
//   tech        – list of technologies (shown as small tags)
//   github      – repository link ('' hides the button)
//   live        – live demo link ('' hides the button)
// ─────────────────────────────────────────────────────────────
import { TbReceipt, TbChartBar } from 'react-icons/tb';

const projects = [
  {
    title: 'Billing Management System',
    label: 'Full-Stack · Deployed',
    description:
      'A full-stack billing system for a screen-printing business that replaced manual Excel invoicing with printable A4 and A5 bills.',
    highlights: [
      'REST APIs in Java 21 and Spring Boot with JPA, Hibernate and Bean Validation',
      'Spring Security with BCrypt hashing and lockout after failed logins',
      'PostgreSQL schema managed with Flyway, tested with JUnit',
      'Dockerized and deployed on Render, database on Neon',
    ],
    icon: <TbReceipt />,
    tech: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/methegoku/billing_system',
    live: '',
  },
  {
    title: 'Lead Intelligence Dashboard',
    label: 'Company Project · Nestavia',
    description:
      'An internal MIS dashboard that tracks leads across a 9-stage loan pipeline, broken down by state, branch and relationship manager.',
    highlights: [
      'Interactive Recharts charts for a live view of business performance',
      'Supabase auth with Microsoft SSO and role-based access',
      'Aggregations moved into PostgreSQL RPC functions and tuned views',
      'Built with agentic AI development, directing and reviewing the code',
    ],
    icon: <TbChartBar />,
    tech: ['Next.js', 'Supabase', 'Tailwind CSS', 'Recharts'],
    github: '',
    live: '',
  },
];

export default projects;
