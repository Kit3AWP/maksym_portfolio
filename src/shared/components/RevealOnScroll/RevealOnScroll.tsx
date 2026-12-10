import type { ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';
import styles from './RevealOnScroll.module.scss';

interface RevealOnScrollProps {
  children: ReactNode;
  delay?: number;
  threshold?: number;
  className?: string;
}

export const RevealOnScroll = ({
  children,
  delay = 0,
  threshold = 0.2,
  className = '',
}: RevealOnScrollProps) => {
  const { ref, isInView } = useInView({ threshold });

  return (
    <div
      ref={ref}
      className={`${styles.reveal} ${isInView ? styles.visible : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};