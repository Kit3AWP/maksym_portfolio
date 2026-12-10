import { useSound, type SoundKey } from '../../context/SoundContext';
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiRedux,
  SiHtml5,
  SiSass,
  SiDocker,
  SiGithub,
  SiGit,
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';
import { BsRobot } from 'react-icons/bs';
import { MonitorSmartphone } from 'lucide-react';
import { RevealOnScroll } from '../../shared/components/RevealOnScroll';
import styles from './SkillsSection.module.scss';

export const SkillsSection = () => {
  const skills: {
    name: string;
    icon: React.ReactNode;
    color: string;
    soundKey: SoundKey;
  }[] = [
    { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E', soundKey: 'skill1' },
    { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6', soundKey: 'skill2' },
    { name: 'React', icon: <SiReact />, color: '#61DAFB', soundKey: 'skill3' },
    { name: 'Redux.js', icon: <SiRedux />, color: '#764ABC', soundKey: 'skill4' },
    { name: 'HTML5', icon: <SiHtml5 />, color: '#E34F26', soundKey: 'skill5' },
    { name: 'SCSS', icon: <SiSass />, color: '#CC6699', soundKey: 'skill6' },
    {
      name: 'Responsive Design',
      icon: <MonitorSmartphone size="1em" />,
      color: 'var(--color-accent)',
      soundKey: 'skill12',
    },
    {
      name: 'REST API & Axios',
      icon: <TbApi />,
      color: 'var(--color-accent)',
      soundKey: 'skill11',
    },
    { name: 'Git', icon: <SiGit />, color: '#F05032', soundKey: 'skill10' },
    { name: 'GitHub', icon: <SiGithub />, color: '#ffffff', soundKey: 'skill9' },
    { name: 'Docker', icon: <SiDocker />, color: '#2496ED', soundKey: 'skill8' },
    { name: 'AI & Prompts', icon: <BsRobot />, color: '#881c87', soundKey: 'skill7' },
  ];

  const { playSound } = useSound();

  const isMobile = window.innerWidth < 639;

  return (
    <section id="skills" className={styles.skillsSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <RevealOnScroll delay={100}>
            <span className={styles.subtitle}>SKILLS & EXPERTISE</span>
          </RevealOnScroll>
          <RevealOnScroll delay={100}>
            <h2 className={styles.title}>
              <span className={styles.tag}>&lt;h2&gt;</span>
              My Tech Stack
              <span className={styles.tag}>&lt;/h2&gt;</span>
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={100}>
            <p className={styles.description}>
              Proficient in modern web technologies and frameworks, constantly expanding my skill
              set.
            </p>
          </RevealOnScroll>
        </div>

        <div className={styles.grid}>
          {skills.map((skill, index) => (
            <RevealOnScroll key={skill.name} delay={isMobile ? 100 : 100 + index * 50}>
              <div
                className={styles.card}
                style={{ '--hover-color': skill.color } as React.CSSProperties}
                onClick={() => playSound(skill.soundKey, { volume: 1 })}
              >
                <div className={styles.iconWrapper}>{skill.icon}</div>
                <span className={styles.skillName}>{skill.name}</span>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
