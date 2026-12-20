import styles from './HeroStyles.module.css';
import heroimg from '../../assets/hero-profile-image.jpg';
import instagramLight from '../../assets/instagram-light.png';
import instagramDark from '../../assets/instagram-dark.png';
import githubLight from '../../assets/github-light.svg';
import githubDark from '../../assets/github-dark.svg';
import linkedinLight from '../../assets/linkedin-light.svg';
import linkedinDark from '../../assets/linkedin-dark.svg';
import CV from '../../assets/cv.pdf';
import { useTheme } from '../../common/ThemeContext';

function Hero() {
  const { theme } = useTheme();

  const instagramIcon = theme === 'light' ? instagramLight : instagramDark;
  const githubIcon = theme === 'light' ? githubLight : githubDark;
  const linkedinIcon = theme === 'light' ? linkedinLight : linkedinDark;

  return (
    <section id="hero" className={styles.container}>
      <div className={styles.imageWrapper}>
        <img className={styles.hero} src={heroimg} alt="Gokul Elumalai" />
      </div>

      <div className={styles.info}>
        <p className={styles.greeting}>Hi, I&apos;m</p>
        <h1>Gokul Elumalai</h1>
        <h2>Java &amp; Spring Boot Developer</h2>
        <p className={styles.stack}>IT Analyst @ Nestavia Home Finance</p>

        <span className={styles.socials}>
          <a href="https://www.instagram.com/creatureofcomfort._._/" target="_blank" rel="noreferrer">
            <img src={instagramIcon} alt="Instagram" />
          </a>
          <a href="https://github.com/methegoku" target="_blank" rel="noreferrer">
            <img src={githubIcon} alt="GitHub" />
          </a>
          <a href="https://www.linkedin.com/in/gokul-elumalai-12a203267/" target="_blank" rel="noreferrer">
            <img src={linkedinIcon} alt="LinkedIn" />
          </a>
        </span>

        <p className={styles.description}>
          Java-focused developer with 1.5 years building features for loan
          systems at a housing-finance startup. I integrate vendor APIs, design
          PostgreSQL databases and ship full-stack apps with Spring Boot and React.
        </p>

        <div className={styles.actions}>
          <a href={CV} target="_blank" rel="noreferrer">
            <button>Resume</button>
          </a>
          <a href="#contact">
            <button className={styles.secondary}>Hire me</button>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
