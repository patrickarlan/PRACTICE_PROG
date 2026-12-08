import { ArrowLeft, FolderGit2, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const projectList = [
    {
        title: 'HRIS — Human Resource Information System',
        description:
            'Backend Developer at Finteq Solutions Inc. Built OOP REST API endpoints in C# & ASP.NET Core with PostgreSQL for employee records, daily reports, and multi-tier approval workflows.',
        tags: ['C#', 'ASP.NET Core', 'PostgreSQL', 'React'],
    },
    {
        title: 'Automated Footwear Identification & Classification System (AFICS)',
        description:
            'Undergraduate Thesis at RTU – Pasig. CNN image recognition system paired with an Arduino camera prototype, visual display, and Text-to-Speech output validated against ISO 25010.',
        tags: ['Python', 'CNN', 'Arduino', 'C / C++'],
    },
    {
        title: 'Dynamics 365 Business Central ERP Customization',
        description:
            'Built custom business reports and extensions for Microsoft Dynamics 365 Business Central using AL language and RDLC Report Builder during developer internship.',
        tags: ['AL Language', 'Dynamics 365', 'RDLC Report Builder'],
    },
    {
        title: 'Production Developer Portfolio',
        description:
            'Personal portfolio built with React 19, TypeScript, Vite, and Tailwind CSS v4 featuring semantic design tokens and repeatable scroll-reveal animations.',
        tags: ['React 19', 'TypeScript', 'Tailwind CSS v4'],
    },
];

export function ProjectsPage() {
    return (
        <div className="h-full w-full overflow-y-auto">
            <div className="w-full max-w-5xl mx-auto px-6 pt-20 pb-16 md:py-12">
                <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent hover:text-brand-text transition-colors mb-6"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Presentation
                </Link>

                {/* Page Header */}
            <div className="mb-12">
                <span className="text-xs font-semibold text-brand-accent uppercase tracking-wider">
                    Portfolio Archive
                </span>
                <h1 className="text-4xl font-extrabold text-brand-text mt-1">All Projects &amp; Systems</h1>
                <p className="text-brand-text/75 mt-2 text-sm max-w-xl">
                    A collection of enterprise backend modules, ERP customizations, AI/hardware thesis work, and web systems.
                </p>
            </div>

            {/* Projects List with Appearing Focus/Hover Panels */}
            <div className="group/list grid grid-cols-1 md:grid-cols-2 gap-4">
                {projectList.map((project) => (
                    <div
                        key={project.title}
                        tabIndex={0}
                        className="group relative rounded-2xl p-7 flex flex-col justify-between panel-interactive
                                   md:group-hover/list:opacity-60 md:hover:!opacity-100 md:focus-visible:!opacity-100"
                    >
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <FolderGit2 className="w-6 h-6 text-brand-accent" />
                                <a
                                    href="https://github.com/patrickarlan"
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    aria-label={`Open ${project.title} on GitHub`}
                                >
                                    <ExternalLink className="w-4 h-4 text-brand-muted group-hover:text-brand-accent group-focus-visible:text-brand-accent transition-colors cursor-pointer" />
                                </a>
                            </div>
                            <h3 className="text-lg font-bold text-brand-text group-hover:text-brand-accent group-focus-visible:text-brand-accent transition-colors duration-300 mb-2">
                                {project.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-brand-text/80 leading-relaxed mb-6">
                                {project.description}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {project.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="px-3 py-1 rounded-full text-[11px] font-medium bg-brand-surface/35 text-brand-accent/90
                                               group-hover:bg-brand-surface/50 transition-colors"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            </div>
        </div>
    );
}
