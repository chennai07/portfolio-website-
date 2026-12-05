import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative border-y border-slate-200/70 dark:border-white/[0.06] bg-slate-100/60 dark:bg-obsidian-900/30 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Career Timeline"
          title="Work experience & impact."
          description="Roles where I led frontend architecture, built high-throughput full-stack systems, and shipped measurable product outcomes."
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute left-5 top-3 bottom-3 w-px bg-gradient-to-b from-accent-blue via-accent-violet/60 to-transparent sm:left-7"
          />

          <div className="space-y-10">
            {EXPERIENCE.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative pl-14 sm:pl-20"
              >
                {/* Glowing Timeline Node */}
                <div
                  aria-hidden="true"
                  className="absolute left-2.5 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-accent-blue bg-white dark:bg-obsidian-950 shadow-glow-sm sm:left-4.5"
                >
                  <span className="h-2 w-2 rounded-full bg-accent-blue" />
                </div>

                {/* Experience Card */}
                <div className="premium-card p-6 sm:p-8 hover:border-accent-blue/40">
                  <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 dark:border-white/[0.08] pb-5 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-blue/10 px-3 py-1 font-mono text-[11px] font-semibold text-accent-blue dark:text-sky-400">
                          <Briefcase className="h-3 w-3" />
                          {item.type}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                          <MapPin className="h-3.5 w-3.5" />
                          {item.location}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-base font-semibold text-accent-blue dark:text-sky-400">
                        {item.company}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-obsidian-950 px-3.5 py-2 font-mono text-xs font-medium text-slate-700 dark:text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-accent-violet" />
                      {item.duration}
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                    {item.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {item.achievements.map((achievement, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-obsidian-950/70 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
