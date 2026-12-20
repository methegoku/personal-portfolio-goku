import styles from './EducationStyles.module.css';
import { education, certifications } from '../../data/experience.jsx';

function Education() {
  return (
    <section id="education" className={styles.container}>
      <h1 className="sectionTitle reveal">Education</h1>
      <div className={styles.grid}>
        <article className={`${styles.card} reveal`}>
          <p className={styles.period}>Education</p>
          <ul>
            {education.map((e) => (
              <li key={e.degree}>
                <h3>{e.degree}</h3>
                <p>{e.school}</p>
                <p className={styles.meta}>{e.period} · <strong>{e.detail}</strong></p>
              </li>
            ))}
          </ul>
        </article>

        <article className={`${styles.card} reveal`}>
          <p className={styles.period}>Certifications</p>
          <ul>
            {certifications.map((c) => (
              <li key={c.name}>
                <h3>
                  {c.link ? (
                    <a href={c.link} target="_blank" rel="noreferrer">{c.name} ↗</a>
                  ) : (
                    c.name
                  )}
                </h3>
                <p className={styles.meta}>{c.issuer}</p>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

export default Education;
