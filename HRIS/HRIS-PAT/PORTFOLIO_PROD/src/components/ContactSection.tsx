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
      // Fallback: open mail client in a new tab if clipboard access is blocked
      window.open(`mailto:${email}`, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="contact" className="w-full max-w-4xl mx-auto px-6 py-8 my-auto scroll-mt-20">
      <ScrollReveal>
        <div
          tabIndex={0}
          className="group relative rounded-3xl p-7 sm:p-10 text-center overflow-hidden panel-interactive"
        >
          {/* Ambient Glow — completely hidden until panel is hovered or keyboard-focused (and off in plain White theme) */}
          <div className="[[data-theme=light]_&]:hidden absolute top-0 left-1/2 -translate-x-1/2 w-80 h-32 bg-brand-accent/10 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 rounded-full blur-3xl pointer-events-none transition-opacity duration-300" />

          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium bg-brand-surface/50 text-brand-accent border border-brand-muted/40 [[data-theme=light]_&]:bg-[#E8F0FE] [[data-theme=light]_&]:border-[#D2E3FC] [[data-theme=light]_&]:text-[#1967D2] mb-4 shadow-sm [[data-theme=light]_&]:shadow-none">
            <span className="w-2 h-2 rounded-full bg-brand-accent [[data-theme=light]_&]:bg-[#34A853] animate-pulse [[data-theme=light]_&]:animate-none" />
            Open to Junior Software Developer & Entry-Level Engineering Roles
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-text group-hover:text-brand-accent group-focus-visible:text-brand-accent transition-colors duration-300 tracking-tight mb-3.5">
            Let's Build Something Together.
          </h2>

          <p className="text-sm sm:text-base text-brand-text/80 max-w-xl mx-auto mb-7 leading-relaxed">
            Whether you're offering a junior developer opportunity, looking for someone to collaborate with, or simply interested in exchanging ideas, I'd be happy to connect. I'm always open to learning, building, and growing alongside others.
          </p>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-7">
            {/* Copy Email Button */}
            <button
              type="button"
              onClick={handleCopy}
              className="btn-brand-primary w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>{email}</span>
              {copied ? (
                <span className="inline-flex items-center gap-1 text-xs text-emerald-400 [[data-theme=light]_&]:text-emerald-600 font-bold ml-2">
                  <Check className="w-3.5 h-3.5" /> Copied!
                </span>
              ) : (
                <Copy className="w-3.5 h-3.5 opacity-60 ml-2" />
              )}
            </button>

            {/* Direct Mailto */}
            <a
              href={`mailto:${email}`}
              target="_blank"
              rel="noreferrer noopener"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold
                         bg-brand-bg/60 border border-brand-surface/60 text-brand-text
                         hover:border-brand-accent/50 hover:text-brand-accent transition-all"
            >
              <Send className="w-4 h-4" />
              Send Direct Email
            </a>
          </div>

          {/* Socials & Location */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 pt-6 border-t border-brand-surface/30 text-xs text-brand-text/70">
            <SocialLinks />
            <span className="hidden sm:inline">•</span>
            <div className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-brand-accent" />
              <span>Antipolo City, Rizal, Philippines • Open to Remote & On-Site</span>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
