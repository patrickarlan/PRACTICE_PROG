import { useEffect, useRef } from 'react';

/**
 * Renders a smooth, pointer-tracking ambient radial spotlight across the workspace
 * using CSS variables updated via requestAnimationFrame (zero React re-renders).
 */
export function CursorSpotlight() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = overlayRef.current;
    if (!element) return;

    let frameId: number | null = null;
    let nextX = window.innerWidth / 2;
    let nextY = window.innerHeight / 2;

    const updateSpotlight = () => {
      element.style.setProperty('--cursor-x', `${nextX}px`);
      element.style.setProperty('--cursor-y', `${nextY}px`);
      frameId = null;
    };

    const handlePointerMove = (e: PointerEvent) => {
      nextX = e.clientX;
      nextY = e.clientY;
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateSpotlight);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="[[data-theme=light]_&]:hidden pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{
        background:
          'radial-gradient(600px circle at var(--cursor-x, 50%) var(--cursor-y, 50%), color-mix(in oklab, var(--color-brand-accent) var(--spotlight-alpha, 10%), transparent), color-mix(in oklab, var(--color-brand-muted) 4%, transparent) 35%, transparent 70%)',
      }}
    />
  );
}
