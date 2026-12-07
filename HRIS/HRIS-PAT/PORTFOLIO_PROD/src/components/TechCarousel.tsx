const techList = [
  'C#',
  'ASP.NET Core',
  'Entity Framework Core',
  'PostgreSQL',
  'MySQL',
  'SQLite',
  'Java',
  'PHP',
  'Python',
  'JavaScript',
  'C / C++',
  'AL (Business Central)',
  'Dynamics 365 ERP',
  'React',
  'Tailwind CSS',
  'Docker',
  'Swagger',
  'RDLC Report Builder',
  'Arduino',
  'Raspberry Pi',
  'Hardware Troubleshooting',
  'Technical Support (ANZ)',
  'Git / GitHub',
];

/**
 * Continuous horizontal tech stack marquee with edge fade masks.
 * Pauses smoothly whenever the carousel is hovered or focused.
 */
export function TechCarousel() {
  // Duplicate the list so translating by -50% creates a seamless infinite loop
  const duplicatedTech = [...techList, ...techList];

  return (
    <div className="marquee-container w-full overflow-hidden py-6 marquee-mask">
      <div className="flex gap-4 pr-4 animate-marquee whitespace-nowrap">
        {duplicatedTech.map((tech, idx) => {
          const isDuplicate = idx >= techList.length;
          return (
            <span
              key={`${tech}-${idx}`}
              tabIndex={isDuplicate ? undefined : 0}
              aria-hidden={isDuplicate ? true : undefined}
              className="inline-flex items-center px-4 py-2 rounded-xl text-xs font-semibold
                         bg-brand-surface/25 border border-brand-surface/50 text-brand-text/90
                         hover:border-brand-accent/50 hover:text-brand-accent
                         focus:outline-none focus-visible:border-brand-accent focus-visible:text-brand-accent
                         transition-all shadow-sm cursor-default"
            >
              {tech}
            </span>
          );
        })}
      </div>
    </div>
  );
}
