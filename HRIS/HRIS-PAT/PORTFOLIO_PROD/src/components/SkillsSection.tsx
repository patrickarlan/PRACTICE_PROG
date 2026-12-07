import { Briefcase, GraduationCap } from 'lucide-react';
import { TechCarousel } from './TechCarousel';
import { ScrollReveal } from './ScrollReveal';

export function SkillsSection() {
  return (
    <section id="skills" className="w-full max-w-4xl mx-auto px-6 py-12 scroll-mt-20">
      {/* Section Header */}
      <ScrollReveal>
        <div className="text-center mb-8">
          <span className="text-xs font-bold text-brand-accent uppercase tracking-wider">
            Technical Stack &amp; Background
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-text mt-1">
            Skills, Experience &amp; Education
          </h2>
        </div>
      </ScrollReveal>

      {/* Logo Marquee */}
      <ScrollReveal delayMs={60}>
        <TechCarousel />
      </ScrollReveal>

      {/* Stacked Experience & Education Panels */}
      <div className="group/list flex flex-col gap-4 mt-10">
        <ScrollReveal delayMs={80}>
          <div
            tabIndex={0}
            className="group relative rounded-2xl p-6 sm:p-8
                       bg-transparent transition-all duration-300 ease-out outline-none
                       md:group-hover/list:opacity-60 md:hover:!opacity-100 md:focus-visible:!opacity-100
                       hover:scale-[1.015] hover:bg-brand-surface/25 hover:backdrop-blur-sm
                       hover:shadow-2xl hover:shadow-brand-bg/60
                       focus-visible:scale-[1.015] focus-visible:bg-brand-surface/25 focus-visible:backdrop-blur-sm
                       focus-visible:shadow-2xl focus-visible:shadow-brand-bg/60"
          >
            <div className="flex items-center gap-2 mb-5 text-brand-accent">
              <Briefcase className="w-5 h-5" />
              <h3 className="text-lg font-bold text-brand-text group-hover:text-brand-accent group-focus-visible:text-brand-accent transition-colors duration-300">
                Experience
              </h3>
            </div>
            <div className="border-l-2 border-brand-muted/40 pl-4 space-y-6">
              <div>
                <span className="text-xs text-brand-accent font-semibold">
                  June 25, 2026 – Present • Full-Time
                </span>
                <h4 className="text-base font-bold text-brand-text">
                  Technical Support Representative — HSN Philippines
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-brand-text/75 list-disc list-inside leading-relaxed">
                  <li>
                    Delivering Acer technical support for Australian and New Zealand customers, diagnosing hardware, OS, driver, and connectivity issues remotely.
                  </li>
                  <li>
                    Guiding end users through structured step-by-step troubleshooting, warranty verification, and accurate incident documentation.
                  </li>
                </ul>
              </div>

              <div>
                <span className="text-xs text-brand-muted font-semibold">
                  February 2026 – May 2026 • Internship
                </span>
                <h4 className="text-base font-bold text-brand-text">
                  Developer Intern — Finteq Solutions Inc.
                </h4>
                <ul className="mt-2 space-y-1.5 text-xs sm:text-sm text-brand-text/75 list-disc list-inside leading-relaxed">
                  <li>
                    Developed backend features for a web-based HRIS using C#, ASP.NET Core, and PostgreSQL across 3+ core modules including employee records and approval workflows.
                  </li>
                  <li>
                    Worked on Microsoft Dynamics 365 Business Central ERP customization using AL language and RDLC Report Builder to generate business reports.
                  </li>
                  <li>
                    Participated in QA testing and debugging sessions alongside senior developers following Agile team practices.
                  </li>
                </ul>
              </div>

              <div>
                <span className="text-xs text-brand-muted font-semibold">
                  September 2022 – May 2026
                </span>
                <h4 className="text-base font-bold text-brand-text">
                  Crew Member — McDonald&apos;s Eastland Heights
                </h4>
                <p className="text-xs sm:text-sm text-brand-text/75 mt-1.5 leading-relaxed">
                  Handled customer orders and food preparation in a fast-paced environment while completing my Computer Engineering degree; awarded Certificate of Commendation and Service Sunshine award for consistent performance.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={120}>
          <div
            tabIndex={0}
            className="group relative rounded-2xl p-6 sm:p-8
                       bg-transparent transition-all duration-300 ease-out outline-none
                       md:group-hover/list:opacity-60 md:hover:!opacity-100 md:focus-visible:!opacity-100
                       hover:scale-[1.015] hover:bg-brand-surface/25 hover:backdrop-blur-sm
                       hover:shadow-2xl hover:shadow-brand-bg/60
                       focus-visible:scale-[1.015] focus-visible:bg-brand-surface/25 focus-visible:backdrop-blur-sm
                       focus-visible:shadow-2xl focus-visible:shadow-brand-bg/60"
          >
            <div className="flex items-center gap-2 mb-5 text-brand-accent">
              <GraduationCap className="w-5 h-5" />
              <h3 className="text-lg font-bold text-brand-text group-hover:text-brand-accent group-focus-visible:text-brand-accent transition-colors duration-300">
                Education
              </h3>
            </div>
            <div className="border-l-2 border-brand-muted/40 pl-4 space-y-5">
              <div>
                <span className="text-xs text-brand-accent font-semibold">
                  2022 – 2026 • Pasig City, Philippines
                </span>
                <h4 className="text-base font-bold text-brand-text">
                  Bachelor of Science in Computer Engineering
                </h4>
                <p className="text-xs sm:text-sm text-brand-text/75 mt-1">
                  Rizal Technological University – Pasig • Dean&apos;s List (1st Year, 1st Semester)
                </p>
                <p className="text-xs text-brand-text/60 mt-1">
                  Undergraduate Thesis: Automated Footwear Identification and Classification System (AFICS) using CNN, Arduino, and Text-to-Speech.
                </p>
              </div>

              <div>
                <span className="text-xs text-brand-muted font-semibold">
                  2020 – 2022 • Antipolo City, Rizal
                </span>
                <h4 className="text-base font-bold text-brand-text">
                  Science, Technology, Engineering, and Mathematics (STEM)
                </h4>
                <p className="text-xs sm:text-sm text-brand-text/75 mt-1">
                  Antipolo City Senior High School • Student with Honors (12th Grade)
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
