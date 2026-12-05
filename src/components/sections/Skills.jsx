import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Database,
  Layout,
  Palette,
  Server,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Server,
  mobile: Smartphone,
  languages: Code,
  database: Database,
  tools: Wrench,
  uiux: Palette,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="relative border-y border-slate-200/70 dark:border-white/[0.06] bg-slate-100/60 dark:bg-obsidian-900/30 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Technical Arsenal"
          title="Skills & engineering disciplines."
          description="A full-spectrum stack refined across frontend craft, mobile app development (React Native & Flutter), backend services, bug fixing, and human-centered UI/UX design."
        />

        {/* Interactive Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
              selectedCategory === 'all'
                ? 'bg-accent-gradient text-white shadow-glow-sm'
                : 'border border-slate-200 dark:border-white/10 bg-white dark:bg-obsidian-900 text-slate-600 dark:text-slate-400 hover:border-accent-blue/50 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            All Categories ({SKILL_CATEGORIES.length})
          </button>

          {SKILL_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || Code;
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-accent-gradient text-white shadow-glow-sm'
                    : 'border border-slate-200 dark:border-white/10 bg-white dark:bg-obsidian-900 text-slate-600 dark:text-slate-400 hover:border-accent-blue/50 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {cat.category}
              </button>
            );
          })}
        </div>

        {/* Category Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visibleCategories.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.id] || Code;
            return (
              <motion.article
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className="premium-card group relative overflow-hidden p-6 hover:border-accent-blue/40"
              >
                {/* Top gradient accent hairline */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${cat.accent} opacity-80`}
                />

                <div className="mb-5 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-obsidian-950 text-accent-blue dark:text-sky-400 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        {cat.category}
                      </h3>
                      <p className="font-mono text-[11px] text-slate-500">
                        {cat.items.length} Core Technologies
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {cat.description}
                </p>

                {/* Skill Badges & Proficiency Bars */}
                <div className="space-y-3">
                  {cat.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-slate-200/70 dark:border-white/[0.06] bg-slate-50/80 dark:bg-obsidian-950/60 px-3.5 py-2.5 transition-colors hover:border-accent-blue/35"
                    >
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          {skill.name}
                        </span>
                        <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {skill.level}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/[0.07]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.proficiency}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                          className={`h-full rounded-full bg-gradient-to-r ${cat.accent}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
