import styles from './EducationStyles.module.css';
import { education, certifications } from '../../data/experience';

function Education() {
  return (
    <section id="education" className={styles.container}>
      <h1 className="sectionTitle reveal">Education</h1>
      <div className={styles.grid}>
        {education.map((e) => (
          <article key={e.degree} className={`${styles.card} reveal`}>
            <p className={styles.period}>{e.period}</p>
            <h3>{e.degree}</h3>
            <p>{e.school}</p>
            <p className={styles.highlight}>{e.detail}</p>
          </article>
        ))}

        <article className={`${styles.card} reveal`}>
          <p className={styles.period}>Certifications</p>
          <ul>
            {certifications.map((c) => (
              <li key={c.name}>
                <h3>{c.name}</h3>
                <p>{c.issuer}</p>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

export default Education;
