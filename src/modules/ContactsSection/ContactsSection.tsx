import { useState } from 'react';
import { Mail, Send, Check, ExternalLink, Copy } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { useSound, type SoundKey } from '../../context/SoundContext';
import { RevealOnScroll } from '../../shared/components/RevealOnScroll';
import { trackEvent } from '../../utils/analytics';
import styles from './ContactsSection.module.scss';

export const ContactsSection = () => {
  const [copied, setCopied] = useState(false);
  const { playSound } = useSound();

  const email = 'maxim.golya@gmail.com';

  const handleCardHover = (soundKey: SoundKey) => {
    if (
      window.matchMedia('(hover: none)').matches ||
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0
    ) {
      return;
    }

    playSound(soundKey, { volume: 0.7 });
  };

  const handleCardClick = () => {
    playSound('enter', { volume: 0.4 });
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(email);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);

    playSound('mark', { volume: 1 });
  };

  const contacts: {
    icon: React.ReactNode;
    label: string;
    value: string;
    href: string;
    isEmail?: boolean;
    soundKey: SoundKey;
  }[] = [
    {
      icon: copied ? <Check size={32} color="var(--color-accent)" /> : <Mail size={32} />,
      label: 'Email',
      value: copied ? 'Copied to clipboard!' : email,
      href: `mailto:${email}`,
      isEmail: true,
      soundKey: 'tile1',
    },
    {
      icon: <Send size={32} />,
      label: 'Telegram',
      value: '@Kit3AWP',
      href: 'https://t.me/Kit3AWP',
      soundKey: 'tile2',
    },
    {
      icon: <FaLinkedin size={32} />,
      label: 'LinkedIn',
      value: 'Maksym Holia',
      href: 'https://www.linkedin.com/in/maksym-holia/',
      soundKey: 'tile4',
    },
    {
      icon: <SiGithub size={32} />,
      label: 'GitHub',
      value: 'Kit3AWP',
      href: 'https://github.com/Kit3AWP',
      soundKey: 'tile3',
    },
  ];

  return (
    <section id="contacts" className={styles.contactsSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <RevealOnScroll delay={100}>
            <h2 className={styles.title}>
              <span className={styles.tag}>&lt;h2&gt;</span>
              Let's Connect
              <span className={styles.tag}>&lt;/h2&gt;</span>
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={100}>
            <p className={styles.description}>
              I'm currently looking for new opportunities. Whether you have a question or just want
              to say hi, feel free to reach out!
            </p>
          </RevealOnScroll>
        </div>

        <div className={styles.grid}>
          {contacts.map((contact, index) => (
            <RevealOnScroll delay={100} key={index}>
              <a
                href={contact.href}
                target={contact.isEmail ? undefined : '_blank'}
                rel="noopener noreferrer"
                className={`${styles.contactCard} ${contact.isEmail && copied ? styles.copiedState : ''}`}
                onClick={(e) => {
                  if (contact.isEmail) {
                    handleCopyEmail(e);
                    trackEvent('contact_email_copy');
                  } else {
                    handleCardClick();
                    trackEvent('contact_link_click', { platform: contact.label });
                  }
                }}
                onMouseEnter={() => handleCardHover(contact.soundKey)}
              >
                <div className={styles.iconWrapper}>{contact.icon}</div>
                <div className={styles.contactInfo}>
                  <span className={styles.label}>{contact.label}</span>
                  <span className={styles.value}>{contact.value}</span>
                </div>

                <div className={styles.externalIcon}>
                  {contact.isEmail ? (
                    copied ? (
                      <Check size={20} />
                    ) : (
                      <Copy size={20} />
                    )
                  ) : (
                    <ExternalLink size={20} />
                  )}
                </div>
              </a>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
