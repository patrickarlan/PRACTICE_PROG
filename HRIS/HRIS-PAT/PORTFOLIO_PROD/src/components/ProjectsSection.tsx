import { ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from './ScrollReveal';

const featuredProjects = [
  {
    title: 'HRIS — Human Resource Information System',
    description:
      'Backend Developer at Finteq Solutions Inc. (May 2026). Built REST API endpoints using OOP principles to connect the React frontend with C# / ASP.NET Core, and designed PostgreSQL query logic to filter and route employee records, daily reports, and multi-tier approval workflows.',
    tags: ['C#', 'ASP.NET Core', 'PostgreSQL', 'React', 'REST APIs'],
    link: 'https://github.com/patrickarlan',
    highlight: 'Finteq Solutions Inc. • May 2026',
  },
  {
    title: 'Automated Footwear Identification & Classification System (AFICS)',
    description:
      'Undergraduate Thesis at RTU – Pasig (April 2026). Built an AI-powered CNN image recognition system classifying footwear by type, size, and color for small shoe shops in Marikina City, integrated with an Arduino camera prototype, visual display, and Text-to-Speech output tested against ISO 25010.',
    tags: ['Python', 'CNN', 'Arduino', 'C / C++', 'ISO 25010'],
    link: 'https://github.com/patrickarlan',
    highlight: 'Undergraduate Thesis • April 2026',
  },
  {
    title: 'Microsoft Dynamics 365 Business Central ERP Reports',
    description:
      'Developed custom business reports and ERP extensions during internship at Finteq Solutions Inc. using AL language and RDLC Report Builder alongside Agile QA and debugging sessions.',
    tags: ['AL Language', 'Dynamics 365', 'RDLC Report Builder', 'ERP'],
    link: 'https://github.com/patrickarlan',
    highlight: 'ERP Customization • 2026',
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="w-full max-w-4xl mx-auto px-6 py-12 scroll-mt-20">
      {/* Section Header */}
      <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold text-brand-accent uppercase tracking-wider">
              Featured Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-text mt-1">
              Projects &amp; Systems
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent hover:text-brand-text transition-colors"
          >
            View All Projects Archive <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </ScrollReveal>

      {/* Stacked Project List with Appearing Focus/Hover Panels */}
      <div className="group/list flex flex-col gap-4">
        {featuredProjects.map((project, index) => (
          <ScrollReveal key={project.title} delayMs={index * 75}>
            <div
              tabIndex={0}
              className="group relative rounded-2xl p-6 sm:p-8 flex flex-col justify-between
                         bg-transparent transition-all duration-300 ease-out outline-none
                         md:group-hover/list:opacity-60 md:hover:!opacity-100 md:focus-visible:!opacity-100
                         hover:scale-[1.015] hover:bg-brand-surface/25 hover:backdrop-blur-sm
                         hover:shadow-2xl hover:shadow-brand-bg/60
                         focus-visible:scale-[1.015] focus-visible:bg-brand-surface/25 focus-visible:backdrop-blur-sm
                         focus-visible:shadow-2xl focus-visible:shadow-brand-bg/60"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-brand-accent uppercase tracking-wider">
                    {project.highlight}
                  </span>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Open ${project.title} on GitHub`}
                    className="text-brand-muted group-hover:text-brand-accent group-focus-visible:text-brand-accent transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <h3 className="text-xl font-bold text-brand-text group-hover:text-brand-accent group-focus-visible:text-brand-accent transition-colors duration-300 mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-brand-text/80 leading-relaxed mb-5">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-brand-surface/35 text-brand-accent/90
                               group-hover:bg-brand-surface/50 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
