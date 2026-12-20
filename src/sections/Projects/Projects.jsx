import styles from './ProjectsStyles.module.css';
import ProjectCard from '../../common/ProjectCard';
import projects from '../../data/projects.jsx';

// Projects come from src/data/projects.jsx. Add new ones there.
function Projects() {
  return (
    <section id="projects" className={styles.container}>
      <h1 className="sectionTitle reveal">Projects</h1>
      <div className={styles.projectsContainer}>
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
