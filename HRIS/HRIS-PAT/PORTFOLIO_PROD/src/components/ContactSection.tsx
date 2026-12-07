import { useState, useRef, useEffect } from 'react';
import { Mail, Check, Copy, MapPin, Send } from 'lucide-react';
import { SocialLinks } from './SocialLinks';
import { ScrollReveal } from './ScrollReveal';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const email = 'patrickAB28th@gmail.com';

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback: open mail client if clipboard access is blocked
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <section id="contact" className="w-full max-w-4xl mx-auto px-6 pt-12 pb-16 scroll-mt-20">
      <ScrollReveal>
        <div
          tabIndex={0}
          className="group relative rounded-3xl p-8 sm:p-14 text-center overflow-hidden
                     bg-transparent transition-all duration-300 ease-out outline-none
                     hover:scale-[1.015] hover:bg-brand-surface/25 hover:backdrop-blur-sm
                     hover:shadow-2xl hover:shadow-brand-bg/60
                     focus-visible:scale-[1.015] focus-visible:bg-brand-surface/25 focus-visible:backdrop-blur-sm
                     focus-visible:shadow-2xl focus-visible:shadow-brand-bg/60"
        >
          {/* Ambient Glow — completely hidden until panel is hovered or keyboard-focused */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-32 bg-brand-accent/10 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 rounded-full blur-3xl pointer-events-none transition-opacity duration-300" />

          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-brand-surface/50 text-brand-accent border border-brand-muted/40 mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
            Open to Backend, Full-Stack &amp; Junior Software Engineer Roles
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-brand-text group-hover:text-brand-accent group-focus-visible:text-brand-accent transition-colors duration-300 tracking-tight mb-4">
            Let&apos;s Build Something Together.
          </h2>

          <p className="text-sm sm:text-base text-brand-text/80 max-w-xl mx-auto mb-10 leading-relaxed">
            Whether you have a software engineering role, a project to collaborate on, or just want to discuss C#, ASP.NET Core, or hardware systems — my inbox is always open!
          </p>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            {/* Copy Email Button */}
            <button
              type="button"
              onClick={handleCopy}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold
                         bg-gradient-to-r from-brand-surface to-brand-muted text-brand-text
                         border border-brand-muted/40 hover:from-brand-muted hover:to-brand-accent hover:text-brand-bg
                         transition-all shadow-lg shadow-brand-bg/60 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>{email}</span>
              {copied ? (
                <span className="inline-flex items-center gap-1 text-xs text-emerald-300 font-bold ml-2">
                  <Check className="w-3.5 h-3.5" /> Copied!
                </span>
              ) : (
                <Copy className="w-3.5 h-3.5 text-brand-text/60 ml-2" />
              )}
            </button>

            {/* Direct Mailto */}
            <a
              href={`mailto:${email}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold
                         bg-brand-bg/60 border border-brand-surface/60 text-brand-text
                         hover:border-brand-accent/50 hover:text-brand-accent transition-all"
            >
              <Send className="w-4 h-4" />
              Send Direct Email
            </a>
          </div>

          {/* Socials & Location */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8 border-t border-brand-surface/30 text-xs text-brand-text/70">
            <SocialLinks />
            <span className="hidden sm:inline">•</span>
            <div className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-brand-accent" />
              <span>Antipolo City, Rizal, Philippines 🇵🇭 • Open to Remote &amp; On-Site</span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
