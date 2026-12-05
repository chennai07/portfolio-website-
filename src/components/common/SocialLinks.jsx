import { Github, Linkedin, Twitter, Dribbble, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

const ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  dribbble: Dribbble,
  mail: Mail,
};

const ICON_COLOR_MAP = {
  github: 'text-slate-900 dark:text-slate-100 hover:border-slate-900/50 hover:text-slate-950 dark:hover:text-white',
  linkedin: 'text-[#0A66C2] hover:border-[#0A66C2]/50',
  twitter: 'text-[#1DA1F2] hover:border-[#1DA1F2]/50',
  dribbble: 'text-[#EA4C89] hover:border-[#EA4C89]/50',
  mail: 'text-emerald-600 dark:text-emerald-400 hover:border-emerald-500/50',
};

export default function SocialLinks({ size = 'md', showEmail = false, className = '' }) {
  const dim = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const iconDim = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';

  const items = showEmail
    ? [
        ...PERSONAL_INFO.socials,
        { name: 'Email', url: `mailto:${PERSONAL_INFO.email}`, icon: 'mail' },
      ]
    : PERSONAL_INFO.socials;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {items.map((social) => {
        const Icon = ICON_MAP[social.icon] || Github;
        return (
          <a
            key={social.name}
            href={social.url}
            target={social.icon === 'mail' ? undefined : '_blank'}
            rel={social.icon === 'mail' ? undefined : 'noopener noreferrer'}
            aria-label={social.name}
            title={social.name}
            className={`${dim} group relative inline-flex items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-obsidian-900/80 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-sm ${ICON_COLOR_MAP[social.icon] || 'text-slate-600 dark:text-slate-400 hover:border-accent-blue/50 hover:text-accent-blue'}`}
          >
            <Icon className={`${iconDim} transition-transform duration-300 group-hover:scale-110`} />
          </a>
        );
      })}
    </div>
  );
}
