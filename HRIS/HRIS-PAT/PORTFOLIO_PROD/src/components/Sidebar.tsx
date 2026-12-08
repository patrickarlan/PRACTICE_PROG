import { useState } from 'react';
import {
  Code2,
  Cpu,
  Download,
  FolderGit2,
  Home,
  Mail,
  Menu,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SocialLinks } from './SocialLinks';
import { ThemeToggle } from './ThemeToggle';
import { PORTFOLIO_SLIDES } from '../utils/slides';

const SLIDE_ICONS = [Home, FolderGit2, Cpu, Mail];

interface SidebarProps {
  activeSlide: number;
  onSelectSlide: (index: number) => void;
}

export function Sidebar({ activeSlide, onSelectSlide }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isArchivePage = location.pathname === '/projects';

  const handleSlideClick = (index: number) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
    }
    onSelectSlide(index);
  };

  const renderSidebarBody = (collapsed: boolean) => (
    <div className="flex flex-col h-full py-5 px-3 overflow-y-auto">
      {/* Top Brand + Collapse Button */}
      <div
        className={`flex items-center shrink-0 ${
          collapsed ? 'justify-center' : 'justify-between px-2'
        }`}
      >
          {!collapsed && (
            <Link
              to="/"
              onClick={() => handleSlideClick(0)}
              className="flex items-center gap-2.5 group"
            >
              <div className="p-2 rounded-xl bg-brand-surface/40 border border-brand-muted/30 text-brand-accent group-hover:bg-brand-surface/60 transition-colors">
                <Code2 className="w-5 h-5" />
              </div>
              <div className="leading-tight">
                <span className="font-bold tracking-tight text-brand-text group-hover:text-brand-accent transition-colors block">
                  Patrick<span className="text-brand-accent">.dev</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider text-brand-muted">
                  Computer Engineer
                </span>
              </div>
            </Link>
          )}

          {/* Desktop Collapse/Expand Toggle */}
          <button
            type="button"
            onClick={() => setIsCollapsed((prev) => !prev)}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden md:inline-flex p-2 rounded-xl bg-brand-surface/30 border border-brand-muted/25 text-brand-text/80 hover:text-brand-accent hover:bg-brand-surface/50 transition-all cursor-pointer"
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>

        {/* Mobile Drawer Close */}
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation menu"
          className="md:hidden inline-flex p-2 rounded-xl bg-brand-surface/30 border border-brand-muted/25 text-brand-text/80 hover:text-brand-accent"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* PlayStation / Presentation Slide Navigation — Centered Vertically */}
      <nav aria-label="Portfolio slides" className="flex-1 flex flex-col justify-center space-y-1.5 py-6">
          {!collapsed && (
            <span className="block px-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-brand-muted">
              Presentation Deck
            </span>
          )}
          {PORTFOLIO_SLIDES.map((slide, index) => {
            const Icon = SLIDE_ICONS[index];
            const isActive = !isArchivePage && activeSlide === index;

            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => handleSlideClick(index)}
                title={collapsed ? `${slide.number} · ${slide.label}` : undefined}
                className={`w-full flex items-center ${
                  collapsed ? 'justify-center px-2 py-3' : 'justify-between px-3 py-2.5'
                } rounded-xl text-left transition-all duration-200 cursor-pointer group ${
                  isActive
                    ? 'bg-brand-surface/55 border border-brand-accent/40 text-brand-accent shadow-lg shadow-black/15 [[data-theme=light]_&]:bg-[#E8F0FE] [[data-theme=light]_&]:border-[#D2E3FC] [[data-theme=light]_&]:text-[#1967D2] [[data-theme=light]_&]:shadow-none'
                    : 'border border-transparent text-brand-text/75 hover:bg-brand-surface/30 hover:text-brand-text'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isActive
                        ? 'text-brand-accent scale-110'
                        : 'text-brand-muted group-hover:text-brand-accent'
                    }`}
                  />
                  {!collapsed && (
                    <div className="truncate">
                      <div className="text-sm font-semibold leading-tight">{slide.label}</div>
                      <div className="text-[11px] text-brand-text/55 truncate">
                        {slide.subtitle}
                      </div>
                    </div>
                  )}
                </div>

                {!collapsed && (
                  <span
                    className={`text-[11px] font-mono font-bold ${
                      isActive ? 'text-brand-accent' : 'text-brand-muted/70'
                    }`}
                  >
                    {slide.number}
                  </span>
                )}
              </button>
            );
          })}
      </nav>

      {/* Bottom Compact Footer Actions */}
      <div className="shrink-0 space-y-3 pt-4 border-t border-brand-surface/40">
        {/* Theme Switcher */}
        <ThemeToggle compact={collapsed} className="w-full" />

        {/* Resume & Chat */}
        <div className={`flex ${collapsed ? 'flex-col' : 'flex-row'} gap-2`}>
          <a
            href="/Patrick_Arlan_Resume.pdf"
            download
            title="Download Resume"
            aria-label="Download Resume"
            className="btn-brand-primary flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            {!collapsed && <span>Resume</span>}
          </a>

          <button
            type="button"
            onClick={() =>
              alert('Homelab Live Chat is currently in development! Feel free to reach out via email.')
            }
            title="Chat (Coming Soon)"
            aria-label="Chat (Coming Soon)"
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold
                       bg-brand-surface/30 border border-brand-muted/30 text-brand-text
                       hover:bg-brand-surface/60 hover:text-brand-accent transition-all cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5 text-brand-accent shrink-0" />
            {!collapsed && <span>Chat</span>}
          </button>
        </div>

        {/* Social Links */}
        <SocialLinks
          className={
            collapsed
              ? 'flex-col items-center gap-1.5'
              : 'justify-between px-1'
          }
        />

        {!collapsed && (
          <p className="text-[11px] text-center text-brand-muted pt-1">
            Patrick Arlan • © 2026
          </p>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Compact Header Bar */}
      <header className="md:hidden fixed top-0 inset-x-0 z-40 h-14 px-4 flex items-center justify-between border-b border-brand-surface/40 bg-brand-bg/85 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-brand-surface/35 border border-brand-muted/30 text-brand-text text-xs font-semibold"
        >
          <Menu className="w-4 h-4 text-brand-accent" />
          <span>Menu</span>
        </button>

        <Link
          to="/"
          onClick={() => handleSlideClick(0)}
          className="font-bold tracking-tight text-sm text-brand-text"
        >
          Patrick<span className="text-brand-accent">.dev</span>
        </Link>

        <ThemeToggle compact />
      </header>

      {/* Mobile Slide-Out Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full border-r border-brand-surface/40 bg-brand-bg/95 backdrop-blur-xl shadow-2xl">
            {renderSidebarBody(false)}
          </aside>
        </div>
      )}

      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden md:block shrink-0 h-full border-r border-brand-surface/40 bg-brand-bg/65 backdrop-blur-xl transition-all duration-300 ease-out z-40 ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {renderSidebarBody(isCollapsed)}
      </aside>
    </>
  );
}
