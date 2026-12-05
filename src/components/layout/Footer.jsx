import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Heart } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../../data/portfolioData';
import SocialLinks from '../common/SocialLinks';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const handleLinkClick = (id) => {
    if (isHome) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate(`/#${id}`);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  };

  return (
    <footer className="relative border-t border-slate-200/80 dark:border-white/[0.08] bg-white/60 dark:bg-obsidian-950">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          {/* Personal Branding */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-obsidian-900 shadow-sm">
                <span className="font-display text-lg font-bold text-gradient">
                  {PERSONAL_INFO.monogram}
                </span>
              </span>
              <div>
                <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {PERSONAL_INFO.name}
                </p>
                <p className="font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  {PERSONAL_INFO.subtitle}
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Designing and engineering resilient digital products, spatial web experiences, and
              refined interfaces from {PERSONAL_INFO.location}.
            </p>
            <SocialLinks size="sm" showEmail />
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Quick Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    className="group inline-flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400 hover:text-accent-blue dark:hover:text-white transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Availability CTA */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Availability
            </h3>
            <div className="rounded-2xl border border-slate-200 dark:border-white/[0.08] bg-slate-50 dark:bg-obsidian-900/70 p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                Open to opportunities
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Have an ambitious product or engineering challenge? Let&apos;s build something
                remarkable.
              </p>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent-blue hover:underline"
              >
                {PERSONAL_INFO.email}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 dark:border-white/[0.07] pt-8 text-xs text-slate-500 dark:text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            Crafted with <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" /> using React,
            Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
