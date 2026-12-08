import { useState } from 'react';
import type { ComponentType, SVGProps } from 'react';
import {
  Braces,
  ChevronDown,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  Headset,
  Layers,
  Terminal,
  Wrench,
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

interface TechItem {
  name: string;
  icon: IconComponent;
}

const BrandIcons = {
  ReactLogo: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    </svg>
  ),
  TypeScriptLogo: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7.5 11h4M9.5 11v6" />
      <path d="M16.5 11.5c-.5-.5-1.2-.7-1.9-.5-.8.2-1.2.8-1.1 1.5.1.8.8 1.1 1.6 1.4.8.3 1.5.6 1.5 1.5 0 .9-.8 1.6-1.9 1.6-.8 0-1.5-.3-2-.8" />
    </svg>
  ),
  JavaScriptLogo: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M10.5 11v4.5c0 1-.6 1.5-1.5 1.5-.7 0-1.2-.3-1.5-.8" />
      <path d="M16.5 11.5c-.5-.5-1.2-.7-1.9-.5-.8.2-1.2.8-1.1 1.5.1.8.8 1.1 1.6 1.4.8.3 1.5.6 1.5 1.5 0 .9-.8 1.6-1.9 1.6-.8 0-1.5-.3-2-.8" />
    </svg>
  ),
  TailwindLogo: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M7 10c1.2-2.7 3.2-4 6-4 3.6 0 4.4 2.7 6 3 1.1.2 2-.2 3-1.3-1.2 2.7-3.2 4-6 4-3.6 0-4.4-2.7-6-3-1.1-.2-2 .2-3 1.3z" />
      <path d="M2 16c1.2-2.7 3.2-4 6-4 3.6 0 4.4 2.7 6 3 1.1.2 2-.2 3-1.3-1.2 2.7-3.2 4-6 4-3.6 0-4.4-2.7-6-3-1.1-.2-2 .2-3 1.3z" />
    </svg>
  ),
  PythonLogo: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 3c-3 0-3 1.5-3 3v2h5v1H7c-2 0-4 1.2-4 4s1.5 4 4 4h2v-2.2c0-1.8 1.4-2.8 3-2.8h4c1.5 0 2-1.2 2-2.5V6c0-1.8-1.3-3-3-3h-3z" />
      <path d="M12 21c3 0 3-1.5 3-3v-2h-5v-1h7c2 0 4-1.2 4-4s-1.5-4-4-4h-2v2.2c0 1.8-1.4 2.8-3 2.8H8c-1.5 0-2 1.2-2 2.5V18c0 1.8 1.3 3 3 3h3z" />
      <circle cx="10.2" cy="5.5" r="0.6" fill="currentColor" />
      <circle cx="13.8" cy="18.5" r="0.6" fill="currentColor" />
    </svg>
  ),
  CSharpLogo: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5z" />
      <path d="M11.5 9.5a3.2 3.2 0 1 0 0 5" />
      <path d="M14.5 10.5v3M16.5 10.5v3M13.5 11.5h4M13.5 12.8h4" />
    </svg>
  ),
  CppLogo: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5z" />
      <path d="M10.5 9.5a3 3 0 1 0 0 5" />
      <path d="M13.5 12h2.4M14.7 10.8v2.4M17.2 12h2.4M18.4 10.8v2.4" />
    </svg>
  ),
  JavaLogo: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M6 12h10v3.5a4 4 0 0 1-4 4h-2a4 4 0 0 1-4-4V12z" />
      <path d="M16 13h1.5a2 2 0 0 1 0 4H16" />
      <path d="M9 8.5c0-1.5 1.5-1.5 1.5-3M13 8.5c0-1.5 1.5-1.5 1.5-3" />
    </svg>
  ),
  PhpLogo: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <ellipse cx="12" cy="12" rx="10" ry="6" />
      <path d="M6.5 14V10h1.6a1.1 1.1 0 0 1 0 2.2H6.5M11 10v4M11 12h2v2M15.5 14V10h1.6a1.1 1.1 0 0 1 0 2.2h-1.6" />
    </svg>
  ),
  DockerLogo: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M2 13h14c.8-1.5 2.5-2 4.5-1.5-.3 2.7-2 5.5-5.5 7-4 1.6-9.5.8-12-2.5-.7-1-1-2-1-3z" />
      <path d="M6 10h3v3H6zM9 10h3v3H9zM12 10h3v3h-3zM9 7h3v3H9z" />
    </svg>
  ),
  GitHubLogo: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  ),
  ArduinoLogo: (props: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M7.5 16a4 4 0 1 1 3.4-6.1L13.1 14a4 4 0 1 0 3.4-6 4 4 0 0 0-3.4 1.9L10.9 14a4 4 0 0 1-3.4 2z" />
      <path d="M6.3 12h2.4M15.3 12h2.4M16.5 10.8v2.4" />
    </svg>
  ),
};

const stackItems: TechItem[] = [
  { name: 'C#', icon: BrandIcons.CSharpLogo },
  { name: 'ASP.NET Core', icon: Layers },
  { name: 'Entity Framework Core', icon: Database },
  { name: 'React', icon: BrandIcons.ReactLogo },
  { name: 'TypeScript', icon: BrandIcons.TypeScriptLogo },
  { name: 'JavaScript', icon: BrandIcons.JavaScriptLogo },
  { name: 'Tailwind CSS', icon: BrandIcons.TailwindLogo },
  { name: 'Bootstrap', icon: Code2 },
  { name: 'Java', icon: BrandIcons.JavaLogo },
  { name: 'PHP', icon: BrandIcons.PhpLogo },
  { name: 'Python', icon: BrandIcons.PythonLogo },
  { name: 'C / C++', icon: BrandIcons.CppLogo },
  { name: 'AL (Business Central)', icon: Terminal },
];

const skillItems: TechItem[] = [
  { name: 'PostgreSQL', icon: Database },
  { name: 'MySQL', icon: Database },
  { name: 'SQLite', icon: Database },
  { name: 'Docker', icon: BrandIcons.DockerLogo },
  { name: 'Git / GitHub', icon: BrandIcons.GitHubLogo },
  { name: 'Swagger', icon: Braces },
  { name: 'Dynamics 365 ERP', icon: Layers },
  { name: 'RDLC Report Builder', icon: FileSpreadsheet },
  { name: 'Arduino', icon: BrandIcons.ArduinoLogo },
  { name: 'Raspberry Pi', icon: Cpu },
  { name: 'Hardware Troubleshooting', icon: Wrench },
  { name: 'Technical Support (ANZ)', icon: Headset },
];

interface CarouselPanelProps {
  title: string;
  items: TechItem[];
  headerIcon: IconComponent;
  reverse?: boolean;
  delayMs?: number;
}

function CarouselPanel({
  title,
  items,
  headerIcon: HeaderIcon,
  reverse = false,
  delayMs = 0,
}: CarouselPanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const duplicated = [...items, ...items];

  return (
    <ScrollReveal delayMs={delayMs} threshold={isExpanded ? 0.05 : 0.35}>
      <div
        className="group relative rounded-2xl p-6 sm:p-8 panel-interactive
                   md:group-hover/list:opacity-60 md:hover:!opacity-100 md:focus-within:!opacity-100"
      >
        {/* Independent Toggle Header + Marquee Track */}
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="w-full text-left outline-none cursor-pointer"
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-brand-accent">
              <HeaderIcon className="w-5 h-5" />
              <h3 className="text-lg font-bold text-brand-text group-hover:text-brand-accent transition-colors duration-300">
                {title}
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent/90 shrink-0">
              <span>{isExpanded ? 'Show Carousel' : `View All (${items.length})`}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
              />
            </span>
          </div>

          <div
            aria-hidden={isExpanded}
            className={`grid transition-all duration-300 ease-out ${
              isExpanded
                ? 'grid-rows-[0fr] opacity-0 mt-0 pointer-events-none'
                : 'grid-rows-[1fr] opacity-100 mt-4'
            }`}
          >
            <div className="overflow-hidden">
              <div className="marquee-container w-full overflow-hidden py-1.5 marquee-mask">
                <div
                  className={`flex gap-4 pr-4 whitespace-nowrap ${
                    reverse ? 'animate-marquee-reverse' : 'animate-marquee'
                  }`}
                >
                  {duplicated.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <span
                        key={`${item.name}-${idx}`}
                        aria-hidden={idx >= items.length ? true : undefined}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold
                                   bg-brand-surface/25 border border-brand-surface/50 text-brand-text/90
                                   group-hover:border-brand-muted/50 transition-colors shadow-sm"
                      >
                        <Icon className="w-4 h-4 text-brand-accent shrink-0" aria-hidden="true" />
                        <span>{item.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </button>

        {/* Independent Expanded Grid for This Track Only */}
        <div
          aria-hidden={!isExpanded}
          className={`grid transition-all duration-300 ease-out ${
            isExpanded
              ? 'grid-rows-[1fr] opacity-100 mt-4'
              : 'grid-rows-[0fr] opacity-0 mt-0 pointer-events-none'
          }`}
        >
          <div className="overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-1">
              {items.map((item) => {
                const Icon = item.icon;
                const isSelected = selectedName === item.name;
                return (
                  <button
                    key={item.name}
                    type="button"
                    tabIndex={isExpanded ? 0 : -1}
                    onClick={() =>
                      setSelectedName((prev) => (prev === item.name ? null : item.name))
                    }
                    className={`flex items-center gap-2.5 text-left rounded-xl px-3.5 py-2.5 border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-brand-surface/50 border-brand-accent/60 text-brand-accent shadow-md [[data-theme=light]_&]:bg-[#E8F0FE] [[data-theme=light]_&]:border-[#D2E3FC] [[data-theme=light]_&]:text-[#1967D2] [[data-theme=light]_&]:shadow-none'
                        : 'bg-brand-bg/50 border-brand-surface/50 text-brand-text hover:border-brand-muted/60 hover:bg-brand-surface/30 [[data-theme=light]_&]:bg-[#FFFFFF] [[data-theme=light]_&]:border-[#DADCE0] [[data-theme=light]_&]:hover:bg-[#F8F9FA]'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-brand-accent shrink-0" aria-hidden="true" />
                    <span className="text-xs sm:text-sm font-semibold">{item.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

/**
 * Renders two independent counter-scrolling carousel panels:
 * expanding one swaps only its own marquee for its full item grid.
 */
export function TechCarousel() {
  return (
    <>
      <CarouselPanel
        title="Languages & Frameworks"
        items={stackItems}
        headerIcon={Code2}
        delayMs={40}
      />
      <CarouselPanel
        title="Databases, Tools & Technical Skills"
        items={skillItems}
        headerIcon={Wrench}
        reverse
        delayMs={70}
      />
    </>
  );
}
