import { useEffect, useRef } from 'react';

/**
 * Renders a smooth, pointer-tracking ambient radial spotlight clipped strictly inside
 * its parent container (.window-stage) so it never affects the outer backdrop.
 */
export function CursorSpotlight() {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = overlayRef.current;
    const container = element?.parentElement;
    if (!element || !container) return;

    let frameId: number | null = null;
    let nextX = container.clientWidth / 2;
    let nextY = container.clientHeight / 2;

    const updateSpotlight = () => {
      element.style.setProperty('--cursor-x', `${nextX}px`);
      element.style.setProperty('--cursor-y', `${nextY}px`);
      frameId = null;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      nextX = e.clientX - rect.left;
      nextY = e.clientY - rect.top;
      element.style.opacity = '1';
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateSpotlight);
      }
    };

    const handlePointerLeave = () => {
      element.style.opacity = '0';
    };

    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="[[data-theme=light]_&]:hidden pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-300"
      style={{
        background:
          'radial-gradient(600px circle at var(--cursor-x, 50%) var(--cursor-y, 50%), color-mix(in oklab, var(--color-brand-accent) var(--spotlight-alpha, 10%), transparent), color-mix(in oklab, var(--color-brand-muted) 4%, transparent) 35%, transparent 70%)',
      }}
    />
  );
}
