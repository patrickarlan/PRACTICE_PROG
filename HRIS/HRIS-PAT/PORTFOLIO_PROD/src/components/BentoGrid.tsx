import { AboutCard } from './AboutCard';
import { ScrollReveal } from './ScrollReveal';

export function BentoGrid() {
    return (
        <div className="w-full max-w-4xl mx-auto px-6 pb-12">
            <ScrollReveal>
                <AboutCard />
            </ScrollReveal>
        </div>
    );
}
