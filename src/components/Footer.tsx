import { Linkedin, Mail, Phone, ArrowUp } from 'lucide-react';
import { PROFILE, NAV_LINKS } from '@/data/portfolio';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-violet-400/10 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:items-start">
          <div className="text-center md:text-left">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="font-display text-2xl font-bold text-gradient-static"
            >
              VMS<span className="text-violet-400">.</span>
            </a>
            <p className="mt-2 max-w-xs text-sm text-violet-100/60">
              Information Science & Engineering student building practical, futuristic software.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-sm text-violet-100/60 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-violet-400/30 bg-violet-500/10 p-2.5 text-violet-200 transition-all hover:bg-violet-500/20 hover:shadow-glow"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="rounded-lg border border-violet-400/30 bg-violet-500/10 p-2.5 text-violet-200 transition-all hover:bg-violet-500/20 hover:shadow-glow"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={`tel:${PROFILE.phone}`}
              aria-label="Phone"
              className="rounded-lg border border-violet-400/30 bg-violet-500/10 p-2.5 text-violet-200 transition-all hover:bg-violet-500/20 hover:shadow-glow"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-violet-400/10 pt-6 sm:flex-row">
          <p className="text-xs text-violet-100/50">
            © {year} Vandana M S. Designed & built with care.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-violet-400/30 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-200 transition-all hover:bg-violet-500/20"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
