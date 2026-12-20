import styles from '../sections/Projects/ProjectsStyles.module.css';

function ProjectCard({ title, description, image, tech = [], github, live }) {
  return (
    <article className={`${styles.card} reveal`}>
      <div className={styles.imageBox}>
        <img src={image} alt={`${title} preview`} />
      </div>
      <div className={styles.body}>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="tags">
          {tech.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
        <div className={styles.links}>
          {github && (
            <a href={github} target="_blank" rel="noreferrer" className={styles.primary}>
              GitHub
            </a>
          )}
          {live && (
            <a href={live} target="_blank" rel="noreferrer" className={styles.secondary}>
              Live Demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
