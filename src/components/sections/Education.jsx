import { motion } from 'framer-motion';
import { Award, BadgeCheck, GraduationCap, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Credentials"
          title="Education, certifications & achievements."
          description="Academic foundation in computer science complemented by cloud, UX, and creative web credentials."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Academic Qualifications */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-accent-blue" />
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Academic Qualifications
              </h3>
            </div>

            <div className="space-y-5">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="premium-card p-6 hover:border-accent-blue/40"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-accent-blue/10 px-3 py-1 font-mono text-xs font-semibold text-accent-blue dark:text-sky-400">
                      {edu.duration}
                    </span>
                    <span className="font-mono text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      {edu.grade}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                    {edu.institution}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                    {edu.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-violet" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>

            {/* Achievements */}
            <div className="pt-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <Trophy className="h-5 w-5 text-amber-500" />
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Notable Achievements
                </h3>
              </div>

              <div className="space-y-3.5">
                {ACHIEVEMENTS.map((ach, idx) => (
                  <motion.div
                    key={ach.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.07 }}
                    className="premium-card p-5 hover:border-amber-500/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {ach.title}
                      </h4>
                      <span className="font-mono text-xs text-slate-500">{ach.year}</span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {ach.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Certifications */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-accent-violet" />
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Certifications &amp; Licenses
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ x: 4 }}
                  className="premium-card flex items-start justify-between gap-4 p-5 hover:border-accent-violet/45"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-violet/10 text-accent-violet">
                      <BadgeCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                        {cert.title}
                      </h4>
                      <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
                        {cert.issuer}
                      </p>
                      <p className="mt-2 font-mono text-[11px] text-slate-500">
                        Credential ID: {cert.credentialId}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-obsidian-950 px-2.5 py-1 font-mono text-xs text-slate-600 dark:text-slate-300">
                    {cert.year}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
