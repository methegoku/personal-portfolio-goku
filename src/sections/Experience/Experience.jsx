import styles from './ExperienceStyles.module.css';
import { experience } from '../../data/experience.jsx';

function Experience() {
  return (
    <section id="experience" className={styles.container}>
      <h1 className="sectionTitle reveal">Experience</h1>
      <div className={styles.timeline}>
        {experience.map((job) => (
          <article key={job.role + job.company} className={`${styles.card} reveal`}>
            <div className={styles.header}>
              <div>
                <h3>{job.role}</h3>
                <p className={styles.company}>{job.company}</p>
              </div>
              <div className={styles.meta}>
                <p>{job.period}</p>
                <p>{job.location}</p>
              </div>
            </div>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="tags">
              {job.tech.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
