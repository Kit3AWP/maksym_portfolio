import { useState } from 'react';
import { useActiveSection } from '../../hooks/useActiveSection';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { useSound, type SoundKey } from '../../../context/SoundContext';
import styles from './Header.module.scss';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isSoundEnabled, toggleSound, playSound } = useSound();

  const activeSection = useActiveSection(['home', 'about', 'skills', 'projects', 'contacts']);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSound = () => {
    if (!isSoundEnabled) {
      playSound('speakerOn', { volume: 1, force: true });
    } else {
      playSound('speakerOff', { volume: 1, force: true });
    }

    toggleSound();
  };

  const navItems: { id: string; label: string; soundKey: SoundKey }[] = [
    { id: 'home', label: 'Home', soundKey: 'link1' },
    { id: 'about', label: 'About', soundKey: 'link2' },
    { id: 'skills', label: 'Skills', soundKey: 'link3' },
    { id: 'projects', label: 'Projects', soundKey: 'link4' },
    { id: 'contacts', label: 'Contact', soundKey: 'link5' },
  ];

  const handleNavClick = (id: string, soundKey: SoundKey) => {
    setIsMenuOpen(false);
    if (id === 'home') {
      scrollToTop();
    } else {
      scrollTo(id);
    }

    playSound(soundKey, { volume: 1 });
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo} onClick={scrollToTop}>
        &lt;M /&gt;
      </div>

      <div className={styles.rightSection}>
        <button className={styles.soundButton} onClick={handleToggleSound}>
          {isSoundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>

        <button className={styles.menuToggle} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`${styles.navLink} ${activeSection === item.id ? styles.active : ''}`}
              onClick={() => handleNavClick(item.id, item.soundKey)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};