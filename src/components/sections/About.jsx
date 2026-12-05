import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Compass,
  Cpu,
  Download,
  Eye,
  Layers,
  Sparkles,
  X,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { EXPERIENCE, PERSONAL_INFO } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';

const STRENGTH_ICONS = [Compass, Sparkles, Layers, Cpu];

export default function About() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Crafting software with architectural clarity and visual depth."
          description={PERSONAL_INFO.about.headline}
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Profile Photo + Highlights */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="premium-card overflow-hidden p-3">
              <div className="relative aspect-[4/4.3] overflow-hidden rounded-xl bg-obsidian-950">
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={`Portrait of ${PERSONAL_INFO.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/10 bg-obsidian-950/70 px-4 py-3 backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs text-slate-200">
                    <MapPin className="h-3.5 w-3.5 text-accent-blue" />
                    <span>{PERSONAL_INFO.location}</span>
                  </div>
                  <span className="font-mono text-[11px] text-emerald-400">
                    &bull; Ready to Build
                  </span>
                </div>
              </div>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-2 gap-3.5">
              {PERSONAL_INFO.about.highlights.map((item) => (
                <div
                  key={item.label}
                  className="premium-card p-4 hover:border-accent-blue/40"
                >
                  <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {item.value}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Journey, Strengths & Resume Actions */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              {PERSONAL_INFO.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Key Strengths Bento */}
            <div>
              <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Core Strengths &amp; Interests
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {PERSONAL_INFO.about.strengths.map((strength, idx) => {
                  const Icon = STRENGTH_ICONS[idx % STRENGTH_ICONS.length];
                  return (
                    <motion.div
                      key={strength.title}
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2 }}
                      className="premium-card p-5 hover:border-accent-blue/40"
                    >
                      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-blue/10 text-accent-blue dark:text-sky-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                        {strength.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {strength.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Resume CTA Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={PERSONAL_INFO.resumeUrl}
                download="Venkatesan_C_Resume.pdf"
                className="inline-flex items-center gap-2.5 rounded-xl bg-accent-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-glow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-md"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>

              <button
                type="button"
                onClick={() => setResumeModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-obsidian-900 px-5 py-3.5 text-sm font-semibold text-slate-800 dark:text-white transition-all hover:border-accent-blue/60 hover:text-accent-blue dark:hover:text-sky-400"
              >
                <Eye className="h-4 w-4" />
                Quick Resume Preview
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Resume Preview Modal */}
      <AnimatePresence>
        {resumeModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setResumeModalOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Resume preview"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-obsidian-900 p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-5">
                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-sm text-accent-blue dark:text-sky-400 font-medium">
                    {PERSONAL_INFO.title} &mdash; {PERSONAL_INFO.subtitle}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-500">
                    {PERSONAL_INFO.location} &bull; {PERSONAL_INFO.email}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setResumeModalOpen(false)}
                  aria-label="Close resume preview"
                  className="rounded-xl border border-slate-200 dark:border-white/10 p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 space-y-6 text-sm text-slate-600 dark:text-slate-300">
                <div>
                  <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Experience Summary
                  </h4>
                  <div className="space-y-4">
                    {EXPERIENCE.map((exp) => (
                      <div
                        key={exp.id}
                        className="rounded-xl border border-slate-200/80 dark:border-white/[0.08] bg-slate-50 dark:bg-obsidian-950/60 p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-semibold text-slate-900 dark:text-white">
                            {exp.role} &mdash; {exp.company}
                          </p>
                          <span className="font-mono text-xs text-slate-500">{exp.duration}</span>
                        </div>
                        <ul className="mt-2 space-y-1.5">
                          {exp.achievements.slice(0, 2).map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs leading-relaxed">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-blue" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-white/10 pt-5">
                  <span className="text-xs text-slate-500">
                    Formatted PDF ready for offline viewing
                  </span>
                  <a
                    href={PERSONAL_INFO.resumeUrl}
                    download="Venkatesan_C_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-xl bg-accent-gradient px-5 py-2.5 text-xs font-semibold text-white shadow-glow-sm"
                  >
                    <Download className="h-4 w-4" />
                    Download PDF Resume
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
