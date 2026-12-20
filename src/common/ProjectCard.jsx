import styles from '../sections/Projects/ProjectsStyles.module.css';

function ProjectCard({ title, label, description, highlights = [], icon, image, tech = [], github, live }) {
  return (
    <article className={`${styles.card} reveal`}>
      <div className={styles.imageBox}>
        {image ? (
          <img src={image} alt={`${title} preview`} />
        ) : (
          <span className={styles.icon} aria-hidden="true">{icon}</span>
        )}
      </div>
      <div className={styles.body}>
        {label && <p className={styles.label}>{label}</p>}
        <h3>{title}</h3>
        <p>{description}</p>
        {highlights.length > 0 && (
          <ul className={styles.highlights}>
            {highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <div className="tags">
          {tech.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
        {(github || live) && (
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
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
