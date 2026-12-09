import { useState } from 'react';
import {
    ArrowRight,
    FolderCode,
    GraduationCap,
    RotateCw,
    Sparkles,
    UserCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollReveal } from './ScrollReveal';

interface HeroProps {
    onGetInTouch?: () => void;
}

export function Hero({ onGetInTouch }: HeroProps) {
    const [showAbout, setShowAbout] = useState(false);
    const [spinCount, setSpinCount] = useState(0);

    const handleToggle = () => {
        setShowAbout((prev) => !prev);
        setSpinCount((prev) => prev + 1);
    };

    const handlePanelKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.target !== e.currentTarget) return;
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleToggle();
        }
    };

    return (
        <section className="w-full max-w-4xl mx-auto px-6 py-8 my-auto">
            <ScrollReveal>
                <div
                    role="button"
                    tabIndex={0}
                    aria-pressed={showAbout}
                    aria-label={
                        showAbout
                            ? 'About Patrick panel. Click to switch back to Intro view.'
                            : 'Intro panel. Click to switch to About Patrick view.'
                    }
                    onClick={handleToggle}
                    onKeyDown={handlePanelKeyDown}
                    className={`group relative rounded-3xl p-6 sm:p-10 panel-interactive cursor-pointer transition-all duration-300 ${
                        showAbout ? 'mt-12 sm:mt-14' : 'mt-0'
                    }`}
                >
                    {/* Ambient Glow (dark themes only) */}
                    <div className="[[data-theme=light]_&]:hidden absolute top-0 left-1/2 -translate-x-1/2 w-80 h-32 bg-brand-accent/5 group-hover:bg-brand-accent/15 rounded-full blur-3xl pointer-events-none transition-colors duration-300" />

                    {/* Top-Left Overlapping Circular Portrait — spins in on About Me */}
                    {showAbout && (
                        <div
                            className="float-left -mt-12 -ml-2 sm:-mt-16 sm:-ml-12 mr-3 mb-1
                                       w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden
                                       [shape-outside:circle(50%)] [shape-margin:10px]
                                       border-2 border-brand-bg ring-2 ring-brand-muted/75 [[data-theme=light]_&]:ring-[#3C4043]/65
                                       shadow-lg bg-brand-surface/20
                                       animate-[portraitPop_550ms_cubic-bezier(0.22,1,0.36,1)]"
                        >
                            <img
                                src="/Patrick.JPG"
                                alt="Patrick Arlan R. Brequillo"
                                className="w-full h-full object-cover object-[50%_18%] scale-[1.45] origin-[50%_22%] group-hover:scale-[1.52] transition-transform duration-300"
                            />
                        </div>
                    )}

                    {/* Subtle Top-Right Spinning Flip Indicator */}
                    <div
                        className="flex items-center justify-end gap-1.5 mb-2 text-[11px] font-semibold text-brand-muted group-hover:text-brand-accent transition-colors"
                        aria-hidden="true"
                    >
                        <RotateCw
                            className="w-3.5 h-3.5 transition-transform duration-500 ease-out"
                            style={{ transform: `rotate(${spinCount * 360}deg)` }}
                        />
                        <span>{showAbout ? 'Intro' : 'About Me'}</span>
                    </div>

                    {/* Swappable Hero Intro / About Patrick Body */}
                    <div
                        key={showAbout ? 'about' : 'intro'}
                        className="animate-[fadeSwap_320ms_ease-out]"
                    >
                        {!showAbout ? (
                            <div className="text-center flex flex-col items-center py-2 sm:py-4">
                                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-text max-w-3xl leading-tight">
                                    Patrick Arlan R. Brequillo
                                </h1>

                                <div
                                    className="w-28 h-px bg-gradient-to-r from-transparent via-brand-accent/60 to-transparent [[data-theme=light]_&]:bg-none [[data-theme=light]_&]:bg-[#DADCE0] my-4"
                                    aria-hidden="true"
                                />

                                <p className="text-xl sm:text-3xl font-bold tracking-tight bg-gradient-to-r from-brand-text via-brand-muted to-brand-accent bg-clip-text text-transparent [[data-theme=light]_&]:bg-none [[data-theme=light]_&]:text-[#1A73E8] mb-5">
                                    Computer Engineer
                                </p>

                                <p className="text-brand-text/80 max-w-2xl text-sm sm:text-base mb-7 leading-relaxed">
                                    Computer Engineering graduate with hands-on experience in backend engineering
                                    using C#, ASP.NET Core, and PostgreSQL, alongside Microsoft Dynamics 365
                                    Business Central ERP customization and hardware-software integration.
                                </p>

                                <div className="flex flex-wrap items-center justify-center gap-4">
                                    <Link
                                        to="/projects"
                                        onClick={(e) => e.stopPropagation()}
                                        className="btn-brand-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer"
                                    >
                                        <FolderCode className="w-4 h-4" />
                                        View My Projects
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onGetInTouch?.();
                                        }}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold
                                                   bg-brand-surface/30 border border-brand-muted/40 text-brand-text
                                                   hover:bg-brand-surface/60 hover:text-brand-accent transition-all cursor-pointer"
                                    >
                                        <Sparkles className="w-4 h-4 text-brand-accent" />
                                        Get In Touch
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="mb-1.5">
                                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-accent">
                                        <GraduationCap className="w-4 h-4 shrink-0" />
                                        <span>About Patrick</span>
                                    </span>
                                </div>

                                <h2 className="text-xl sm:text-2xl font-bold text-brand-text group-hover:text-brand-accent transition-colors duration-300 mb-2 leading-snug">
                                    Bridging Software, Systems, and hardware systems.
                                </h2>

                                <p className="clear-left sm:clear-none text-sm sm:text-base text-brand-text/85 leading-relaxed mb-6">
                                    I recently completed my Bachelor of Science in Computer Engineering at Rizal
                                    Technological University – Pasig, and I currently work as a Technical Support
                                    Representative at HSN Philippines handling Acer hardware, OS, and connectivity
                                    troubleshooting for Australian and New Zealand customers. Alongside my internship
                                    and thesis exposure to C#, ASP.NET Core, PostgreSQL, Microsoft Dynamics 365
                                    Business Central, and Arduino integration, I&apos;m eager to keep learning and
                                    growing in software and systems engineering.
                                </p>

                                <div className="clear-left flex flex-wrap items-center justify-center text-center gap-4 text-xs sm:text-sm text-brand-text/70 pt-3 border-t border-brand-surface/30">
                                    <span className="inline-flex items-center gap-1.5 font-medium text-brand-text">
                                        <UserCheck className="w-4 h-4 text-brand-accent" /> Open to Junior Backend &amp; Full-Stack Roles
                                    </span>
                                    <span>•</span>
                                    <span>Antipolo City, Rizal, Philippines 🇵🇭</span>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </ScrollReveal>
        </section>
    );
}
