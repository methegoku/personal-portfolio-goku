// ─────────────────────────────────────────────────────────────
// Projects shown on the portfolio.
//
// To add a new project, copy one of the objects below, paste it
// into the list and fill in the fields. Nothing else needs to change.
//
//   title       – project name
//   description – one or two sentences on what it does
//   image       – import a picture from src/assets at the top of this file
//   tech        – list of technologies (shown as small tags)
//   github      – link to the repository
//   live        – link to a live demo (optional, leave '' to hide the button)
// ─────────────────────────────────────────────────────────────
import reposnapImg from '../assets/github-logo.png';
import courseImg from '../assets/course-image.jpg';

const projects = [
  {
    title: 'Reposnap',
    description:
      'A responsive GitHub profile viewer that fetches real-time user data and repositories through the GitHub REST API, built from reusable UI components.',
    image: reposnapImg,
    tech: ['ReactJS', 'REST API', 'JavaScript', 'CSS'],
    github: 'https://github.com/methegoku/reposnap',
    live: '',
  },
  {
    title: 'Course Registration System',
    description:
      'A full-stack course management system with RESTful APIs for course registration, student enrollment and course data, with backend validation on every form.',
    image: courseImg,
    tech: ['Spring Boot', 'Hibernate', 'MySQL', 'JavaScript'],
    github: 'https://github.com/methegoku/Course-Registration-System',
    live: '',
  },
];

export default projects;
