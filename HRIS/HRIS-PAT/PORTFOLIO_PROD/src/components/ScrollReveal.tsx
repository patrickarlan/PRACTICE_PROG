import type { ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

interface ScrollRevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
  threshold?: number;
}

/**
 * Smoothly blurs, scales, and fades content in/out as it enters and exits the visible slide area.
 */
export function ScrollReveal({
  children,
  delayMs = 0,
  className = '',
  threshold = 0.08,
}: ScrollRevealProps) {
  const { ref, isVisible } = useInView(threshold);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: isVisible ? `${delayMs}ms` : '0ms' }}
      className={`transition-all duration-500 ease-out will-change-[opacity,transform,filter] ${
        isVisible
          ? 'opacity-100 translate-y-0 blur-0 scale-100'
          : 'opacity-0 translate-y-4 blur-[8px] scale-[0.95]'
      } ${className}`}
    >
      {children}
    </div>
  );
}
