import styles from './SkillStyles.module.css';
import SkillList from '../../common/SkillList';
import skills from '../../data/skills.jsx';

// Skill groups and their icons come from src/data/skills.jsx.
function Skills() {
  return (
    <section id="skills" className={styles.container}>
      <h1 className="sectionTitle reveal">Skills</h1>
      <div className={styles.grid}>
        {skills.map((group) => (
          <div key={group.category} className={`${styles.group} reveal`}>
            <h2>{group.category}</h2>
            <hr />
            <div className={styles.skillList}>
              {group.items.map((skill) => (
                <SkillList key={skill.name} icon={skill.icon} skill={skill.name} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
