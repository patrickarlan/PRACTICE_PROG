import { UserCheck, GraduationCap } from 'lucide-react';

export function AboutCard() {
    return (
        <div
            tabIndex={0}
            className="group relative rounded-2xl p-6 sm:p-8 flex flex-col justify-between
            bg-transparent transition-all duration-300 ease-out outline-none
            hover:scale-[1.015] hover:bg-brand-surface/25 hover:backdrop-blur-sm
            hover:shadow-2xl hover:shadow-brand-bg/60
            focus-visible:scale-[1.015] focus-visible:bg-brand-surface/25 focus-visible:backdrop-blur-sm
            focus-visible:shadow-2xl focus-visible:shadow-brand-bg/60"
        >
            <div className="flex items-center gap-2.5 mb-4 text-brand-accent">
                <GraduationCap className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider text-brand-accent">
                    About Patrick
                </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-brand-text group-hover:text-brand-accent group-focus-visible:text-brand-accent transition-colors duration-300 mb-3">
                Bridging enterprise backend systems, ERP solutions, and embedded hardware.
            </h2>

            <p className="text-sm sm:text-base text-brand-text/85 leading-relaxed mb-6">
                As a fresh Bachelor of Science in Computer Engineering graduate from Rizal Technological
                University – Pasig, I bring practical experience building REST APIs and multi-tier HRIS
                workflows with C#, ASP.NET Core, and PostgreSQL, customizing Microsoft Dynamics 365
                Business Central using AL, and engineering CNN-powered Arduino hardware prototypes.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-brand-text/70">
                <span className="inline-flex items-center gap-1.5 font-medium text-brand-text">
                    <UserCheck className="w-4 h-4 text-brand-accent" /> Open to Junior Backend &amp; Full-Stack Roles
                </span>
                <span>•</span>
                <span>Antipolo City, Rizal, Philippines 🇵🇭</span>
            </div>
        </div>
    );
}
