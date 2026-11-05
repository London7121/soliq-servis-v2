import type { ElementType, ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Kechikish, ms (ketma-ket kartochkalar uchun: index * 60) */
  delay?: number;
  as?: ElementType;
}

/** Scroll qilinganda pastdan yumshoq paydo bo'lish animatsiyasi */
export function Reveal({ children, className = '', delay = 0, as: Tag = 'div' }: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <Tag
      ref={ref}
      className={`${className} ${inView ? 'animate-fade-up' : 'opacity-0'}`}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
