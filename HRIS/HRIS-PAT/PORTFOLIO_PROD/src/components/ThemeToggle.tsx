import { useState, useEffect } from 'react';
import { Palette } from 'lucide-react';

interface ThemeOption {
  id: string;
  label: string;
  swatch: string;
}

const PORTFOLIO_THEMES: ThemeOption[] = [
  { id: 'plum', label: 'Plum', swatch: '#FFD1E8' },
  { id: 'monochrome', label: 'Noir', swatch: '#FAFAFA' },
  { id: 'teal', label: 'Teal', swatch: '#5EEAD4' },
  { id: 'amber', label: 'Amber', swatch: '#F59E0B' },
];

const STORAGE_KEY = 'portfolio-theme';

function getInitialTheme(): string {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && PORTFOLIO_THEMES.some((t) => t.id === saved)) {
      return saved;
    }
  } catch {
    // Ignore storage read restrictions
  }
  return 'plum';
}

export function ThemeToggle() {
  const [themeId, setThemeId] = useState<string>(getInitialTheme);

  useEffect(() => {
    if (themeId === 'plum') {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = themeId;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, themeId);
    } catch {
      // Ignore storage write restrictions
    }
  }, [themeId]);

  const currentIndex = PORTFOLIO_THEMES.findIndex((t) => t.id === themeId);
  const current = PORTFOLIO_THEMES[currentIndex] ?? PORTFOLIO_THEMES[0];
  const next = PORTFOLIO_THEMES[(currentIndex + 1) % PORTFOLIO_THEMES.length];

  return (
    <button
      type="button"
      onClick={() => setThemeId(next.id)}
      title={`Theme: ${current.label} (${currentIndex + 1}/${PORTFOLIO_THEMES.length}). Click for ${next.label}`}
      aria-label={`Switch color theme (current: ${current.label}, next: ${next.label})`}
      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold
                 bg-brand-surface/30 border border-brand-muted/30 text-brand-text
                 hover:bg-brand-surface/60 hover:text-brand-accent transition-all cursor-pointer"
    >
      <Palette className="w-3.5 h-3.5 text-brand-accent" />
      <span
        className="w-2 h-2 rounded-full border border-white/25"
        style={{ backgroundColor: current.swatch }}
        aria-hidden="true"
      />
      <span className="hidden sm:inline">{current.label}</span>
    </button>
  );
}
