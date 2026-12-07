import { Hero } from "../components/Hero";
import { BentoGrid } from "../components/BentoGrid";
import { ProjectsSection } from "../components/ProjectsSection";
import { SkillsSection } from "../components/SkillsSection";
import { ContactSection } from "../components/ContactSection";

function SectionDivider() {
    return (
        <div className="w-full max-w-4xl mx-auto px-6" aria-hidden="true">
            <div className="h-px bg-gradient-to-r from-transparent via-brand-muted/40 to-transparent" />
        </div>
    );
}

export function HomePage() {
    return (
        <>
            {/* 1. Home Section — anchor target for Navbar #home link */}
            <section id="home" className="scroll-mt-20">
                <Hero />
                <BentoGrid />
            </section>

            <SectionDivider />

            {/* 2. Projects Showcase Section — anchor target for Navbar #projects link */}
            <ProjectsSection />

            <SectionDivider />

            {/* 3. Skills, Tech Carousel & Education Section — anchor target for Navbar #skills link */}
            <SkillsSection />

            <SectionDivider />

            {/* 4. Contact & Socials Section — anchor target for Navbar #contact link */}
            <ContactSection />
        </>
    );
}
