import { useState, useEffect } from 'react';
import { Palette } from 'lucide-react';

interface ThemeOption {
  id: string;
  label: string;
  swatch: string;
}

const PORTFOLIO_THEMES: ThemeOption[] = [
  { id: 'plum', label: 'Plum', swatch: '#FFD1E8' },
  { id: 'monochrome', label: 'Noir', swatch: '#18181B' },
  { id: 'teal', label: 'Teal', swatch: '#5EEAD4' },
  { id: 'amber', label: 'Amber', swatch: '#F59E0B' },
  { id: 'light', label: 'Google', swatch: '#1A73E8' },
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

interface ThemeToggleProps {
  compact?: boolean;
  className?: string;
}

export function ThemeToggle({ compact = false, className = '' }: ThemeToggleProps) {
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
      className={`inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold
                 bg-brand-surface/30 border border-brand-muted/30 text-brand-text
                 hover:bg-brand-surface/60 hover:text-brand-accent transition-all cursor-pointer ${className}`}
    >
      <Palette className="w-4 h-4 text-brand-accent shrink-0" />
      <span
        className="w-2.5 h-2.5 rounded-full border border-brand-muted/50 shrink-0"
        style={{ backgroundColor: current.swatch }}
        aria-hidden="true"
      />
      {!compact && <span>Theme: {current.label}</span>}
    </button>
  );
}
