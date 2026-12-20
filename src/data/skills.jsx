// Skill groups shown in the Skills section, each skill with its icon.
// Add a skill by adding { name, icon } to a group. Icons come from
// react-icons: browse them at https://react-icons.github.io/react-icons
import { FaJava, FaAws } from 'react-icons/fa';
import {
  SiJavascript, SiPython, SiReact, SiNextdotjs, SiHtml5, SiCss, SiTailwindcss,
  SiSpringboot, SiSpringsecurity, SiHibernate, SiSupabase, SiPostgresql,
  SiGit, SiGithub, SiPostman, SiApachemaven, SiDocker, SiClaude, SiFlyway, SiVite,
} from 'react-icons/si';
import { TbSql, TbApi, TbBrandOpenai, TbRobot } from 'react-icons/tb';

const skills = [
  {
    category: 'Languages',
    items: [
      { name: 'Java', icon: <FaJava /> },
      { name: 'SQL', icon: <TbSql /> },
      { name: 'JavaScript', icon: <SiJavascript /> },
      { name: 'Python', icon: <SiPython /> },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { name: 'React.js', icon: <SiReact /> },
      { name: 'Next.js', icon: <SiNextdotjs /> },
      { name: 'HTML', icon: <SiHtml5 /> },
      { name: 'CSS', icon: <SiCss /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
      { name: 'Vite', icon: <SiVite /> },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Spring Boot', icon: <SiSpringboot /> },
      { name: 'Spring Security', icon: <SiSpringsecurity /> },
      { name: 'Hibernate / JPA', icon: <SiHibernate /> },
      { name: 'RESTful APIs', icon: <TbApi /> },
      { name: 'Supabase', icon: <SiSupabase /> },
    ],
  },
  {
    category: 'Databases',
    items: [
      { name: 'PostgreSQL', icon: <SiPostgresql /> },
      { name: 'Flyway', icon: <SiFlyway /> },
    ],
  },
  {
    category: 'Tools & Cloud',
    items: [
      { name: 'Git', icon: <SiGit /> },
      { name: 'GitHub', icon: <SiGithub /> },
      { name: 'Postman', icon: <SiPostman /> },
      { name: 'Maven', icon: <SiApachemaven /> },
      { name: 'Docker', icon: <SiDocker /> },
      { name: 'AWS (Fundamentals)', icon: <FaAws /> },
    ],
  },
  {
    category: 'AI-Assisted Development',
    items: [
      { name: 'Claude', icon: <SiClaude /> },
      { name: 'ChatGPT', icon: <TbBrandOpenai /> },
      { name: 'Python Automation', icon: <SiPython /> },
      { name: 'Reviewing AI Code', icon: <TbRobot /> },
    ],
  },
];

export default skills;
