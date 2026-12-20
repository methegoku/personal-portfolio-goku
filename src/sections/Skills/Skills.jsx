import styles from './SkillStyles.module.css';
import checkMarkIconDark from '../../assets/checkmark-dark.png';
import checkMarkIconLight from '../../assets/checkmark-light.png';
import SkillList from '../../common/SkillList';
import { useTheme } from '../../common/ThemeContext';
import skills from '../../data/skills';

// Skill groups come from src/data/skills.js.
function Skills() {
  const { theme } = useTheme();
  const checkMarkIcon = theme === 'light' ? checkMarkIconLight : checkMarkIconDark;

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
                <SkillList key={skill} src={checkMarkIcon} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
