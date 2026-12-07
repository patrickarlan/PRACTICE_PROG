let activeScrollFrame: number | null = null;

/**
 * Smoothly scrolls to a section by ID using eased requestAnimationFrame steps
 * so navigation glides visibly past intermediate sections regardless of CSS scroll settings.
 */
export function smoothScrollToId(sectionId: string, duration = 700) {
  const target = document.getElementById(sectionId);
  if (!target) return;

  if (activeScrollFrame !== null) {
    window.cancelAnimationFrame(activeScrollFrame);
    activeScrollFrame = null;
  }

  const navbarOffset = 80; // Matches scroll-mt-20 (5rem) sticky header offset
  const startY = window.scrollY;
  const targetY = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - navbarOffset
  );
  const distance = targetY - startY;

  if (Math.abs(distance) < 2) return;

  let startTime: number | null = null;

  const cancelOnUserInput = () => {
    if (activeScrollFrame !== null) {
      window.cancelAnimationFrame(activeScrollFrame);
      activeScrollFrame = null;
    }
  };

  window.addEventListener('wheel', cancelOnUserInput, { once: true, passive: true });
  window.addEventListener('touchstart', cancelOnUserInput, { once: true, passive: true });

  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (timestamp: number) => {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);

    window.scrollTo({
      top: startY + distance * eased,
      behavior: 'instant',
    });

    if (progress < 1) {
      activeScrollFrame = window.requestAnimationFrame(step);
    } else {
      activeScrollFrame = null;
      window.removeEventListener('wheel', cancelOnUserInput);
      window.removeEventListener('touchstart', cancelOnUserInput);
    }
  };

  activeScrollFrame = window.requestAnimationFrame(step);
}
