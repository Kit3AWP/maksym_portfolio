import { useEffect, useRef, useState } from 'react';
import { SiGithub } from 'react-icons/si';
import { ExternalLink } from 'lucide-react';
import { useSound, type SoundKey } from '../../../context/SoundContext';
import { RevealOnScroll } from '../../../shared/components/RevealOnScroll';
import { trackEvent } from '../../../utils/analytics';
import styles from '../ProjectsSection.module.scss';

interface Project {
  title: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  demo?: string;
  demoTooltip?: string;
  isDemoDisabled?: boolean;
}

interface ProjectCardProps {
  project: Project;
  soundKey: SoundKey;
}

export const ProjectCard = ({ project, soundKey }: ProjectCardProps) => {
  const tileRef = useRef<HTMLDivElement>(null);
  const cardAudioRef = useRef<HTMLAudioElement | null>(null);
  const { isSoundEnabled, createAudioInstance } = useSound();

  // !!! Changed code !!!

  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    if (!showTooltip) return;

    const timer = setTimeout(() => {
      setShowTooltip(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, [showTooltip]);

  // !!! Changed code above !!!

  const isTouchOrSmallScreen = () =>
    window.innerWidth <= 1024 ||
    window.matchMedia('(hover: none)').matches ||
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0;

  const handleMouseEnter = () => {
    if (isTouchOrSmallScreen() || !isSoundEnabled) return;

    if (!cardAudioRef.current) {
      cardAudioRef.current = createAudioInstance(soundKey) ?? null;
    }

    const audio = cardAudioRef.current;
    if (audio) {
      audio.volume = 0.8;
      if (audio.paused) {
        audio.playbackRate = 1;
      }
      audio.play().catch((err) => console.log('Browser waiting for a click:', err));
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchOrSmallScreen() || !tileRef.current) return;

    const rect = tileRef.current.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    const rotateX = y * -2.5;
    const rotateY = x * 2.5;

    tileRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;

    const audio = cardAudioRef.current;
    if (audio && !audio.paused) {
      const intensity = Math.sqrt(x * x + y * y);
      audio.playbackRate = 1 + intensity * 0.3;
    }

    const percentX = ((e.clientX - rect.left) / rect.width) * 100;
    const percentY = ((e.clientY - rect.top) / rect.height) * 100;

    tileRef.current.style.setProperty('--mouse-x', `${percentX}%`);
    tileRef.current.style.setProperty('--mouse-y', `${percentY}%`);
  };

  const handleMouseLeave = () => {
    if (!tileRef.current) return;

    tileRef.current.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    tileRef.current.style.setProperty('--mouse-x', '50%');
    tileRef.current.style.setProperty('--mouse-y', '50%');
  };

  return (
    <article className={styles.projectRow}>
      <div className={styles.previewColumn}>
        <RevealOnScroll delay={100}>
          <div
            ref={tileRef}
            className={styles.previewTile}
            onMouseEnter={handleMouseEnter}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div className={styles.glare} />

            <div className={styles.imageWrapper}>
              <img src={project.image} alt={project.title} className={styles.image} />
            </div>
          </div>
        </RevealOnScroll>
      </div>

      <div className={styles.infoColumn}>
        <RevealOnScroll delay={100}>
          <h3 className={styles.projectTitle}>{project.title}</h3>
        </RevealOnScroll>
        <RevealOnScroll delay={100}>
          <p className={styles.projectDesc}>{project.description}</p>
        </RevealOnScroll>

        <RevealOnScroll delay={100}>
          <div className={styles.techStack}>
            {project.tech.map((tech, i) => (
              <span key={i} className={styles.techTag}>
                {tech}
              </span>
            ))}
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={100}>
          <div className={styles.links}>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkBtn}
              data-umami-event="project_code_click"
              data-umami-event-project={project.title}
            >
              <SiGithub size={18} />
              <span>Code</span>
            </a>
            {/* !!! changed code !!! */}
            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.linkBtn}
                onClick={() => trackEvent('project_demo_click', { project: project.title })}
              >
                <ExternalLink size={18} />
                <span>Live Demo</span>
              </a>
            ) : (
              <div className={styles.tooltipWrapper}>
                <button
                  type="button"
                  className={`${styles.linkBtn} ${project.isDemoDisabled ? styles.disabledBtn : ''}`}
                  onClick={() => {
                    setShowTooltip((prev) => !prev);
                    trackEvent(
                      project.isDemoDisabled
                        ? 'project_demo_offline_click'
                        : 'project_demo_self_click',
                      { project: project.title }
                    );
                  }}
                  onMouseLeave={() => setShowTooltip(false)}
                  aria-label={project.demoTooltip}
                >
                  <ExternalLink size={18} />
                  <span>Live Demo</span>
                </button>

                <span
                  className={`${styles.tooltip} ${showTooltip ? styles.tooltipVisible : ''}`}
                  role="tooltip"
                >
                  {project.demoTooltip}
                </span>
              </div>
            )}
          </div>
        </RevealOnScroll>
      </div>
    </article>
  );
};
