import { ArrowRight, Sparkles, FolderCode } from 'lucide-react';
import { Link } from 'react-router-dom';
import { smoothScrollToId } from '../utils/smoothScroll';

export function Hero() {
    return (
        <div className="relative w-full py-16 sm:py-20 px-6 flex flex-col items-center text-center overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-surface/30 rounded-full blur-3xl pointer-events-none -z-10" />

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-brand-surface/50 text-brand-accent border border-brand-muted/40 mb-6 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
                My React Portfolio
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-text max-w-3xl leading-tight">
                Patrick Arlan R. Brequillo
            </h1>

            <div
                className="w-28 h-px bg-gradient-to-r from-transparent via-brand-accent/60 to-transparent my-4"
                aria-hidden="true"
            />

            <p className="text-xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-brand-text via-brand-muted to-brand-accent bg-clip-text text-transparent mb-6">
                Computer Engineer
            </p>

            <p className="text-brand-text/80 max-w-2xl text-base sm:text-lg mb-8 leading-relaxed">
                Computer Engineering graduate with hands-on experience in backend engineering using C#,
                ASP.NET Core, and PostgreSQL, alongside Microsoft Dynamics 365 Business Central ERP
                customization and hardware-software integration.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold
                               bg-gradient-to-r from-brand-surface to-brand-muted text-brand-text
                               border border-brand-muted/40 hover:from-brand-muted hover:to-brand-accent hover:text-brand-bg
                               transition-all shadow-lg shadow-brand-bg/60 cursor-pointer"
                >
                    <FolderCode className="w-4 h-4" />
                    View My Projects
                    <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                    type="button"
                    onClick={() => smoothScrollToId('contact')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold
                               bg-brand-surface/30 border border-brand-muted/40 text-brand-text
                               hover:bg-brand-surface/60 hover:text-brand-accent transition-all cursor-pointer"
                >
                    <Sparkles className="w-4 h-4 text-brand-accent" />
                    Get In Touch
                </button>
            </div>
        </div>
    );
}
