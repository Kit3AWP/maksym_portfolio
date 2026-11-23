import type { ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';
import styles from './RevealOnScroll.module.scss';

interface RevealOnScrollProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export const RevealOnScroll = ({
  children,
  delay = 0,
  className = '',
}: RevealOnScrollProps) => {
  const { ref, isInView } = useInView();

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