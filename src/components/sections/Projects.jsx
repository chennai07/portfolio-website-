import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers,
  Play,
  Sparkles,
  X,
  CheckCircle2,
} from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import SectionHeading from '../common/SectionHeading';

export default function Projects() {
  const categories = ['All', ...new Set(PROJECTS.map((p) => p.category))];
  const [activeCategory, setActiveCategory] = useState('All');
  const [demoProject, setDemoProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured projects & case studies."
            description="Production applications engineered for speed, spatial interactivity, and tactile user experiences."
          />

          {/* Category Filter */}
          <div className="mb-12 flex flex-wrap gap-2 lg:mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-accent-gradient text-white shadow-glow-sm'
                    : 'border border-slate-200 dark:border-white/10 bg-white dark:bg-obsidian-900 text-slate-600 dark:text-slate-400 hover:border-accent-blue/50 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="premium-card group flex flex-col overflow-hidden hover:border-accent-blue/45"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] overflow-hidden bg-obsidian-950">
                <img
                  src={project.thumbnail}
                  alt={project.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-obsidian-950/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />

                {/* Top Badges */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian-950/75 px-3 py-1 font-mono text-[11px] font-medium text-slate-200 backdrop-blur-md">
                    <Layers className="h-3 w-3 text-accent-blue" />
                    {project.category}
                  </span>
                  <span className="rounded-full border border-white/15 bg-obsidian-950/75 px-2.5 py-1 font-mono text-[11px] text-slate-300 backdrop-blur-md">
                    {project.year}
                  </span>
                </div>

                {/* Hover Quick Action Overlay */}
                <div className="absolute bottom-4 right-4 flex items-center gap-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-obsidian-950 shadow-lg transition-transform hover:scale-105"
                  >
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <Link to={`/projects/${project.slug}`} className="group/title">
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white transition-colors group-hover/title:text-accent-blue sm:text-2xl">
                        {project.name}
                      </h3>
                    </Link>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {project.shortDescription}
                  </p>

                  {/* Metrics Row */}
                  <div className="mt-5 grid grid-cols-3 gap-2.5">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-slate-200/80 dark:border-white/[0.07] bg-slate-50 dark:bg-obsidian-950/60 px-3 py-2 text-center"
                      >
                        <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          {metric.value}
                        </p>
                        <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/80 dark:border-white/[0.08] pt-5">
                  {project.liveUrl.startsWith('/') ? (
                    <Link
                      to={project.liveUrl}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent-gradient px-4 py-2.5 text-xs font-semibold text-white shadow-glow-sm transition-all hover:opacity-95"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Live Demo
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDemoProject(project)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent-gradient px-4 py-2.5 text-xs font-semibold text-white shadow-glow-sm transition-all hover:opacity-95"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Live Demo
                    </button>
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-obsidian-950 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors hover:border-accent-blue/50 hover:text-accent-blue dark:hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub Repo
                  </a>

                  <Link
                    to={`/projects/${project.slug}`}
                    aria-label={`Read case study for ${project.name}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/15 text-slate-600 dark:text-slate-400 transition-colors hover:border-accent-blue/50 hover:text-accent-blue dark:hover:text-white"
                    title="Full Case Study"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Interactive Live Demo Preview Modal */}
      <AnimatePresence>
        {demoProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setDemoProject(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Live preview of ${demoProject.name}`}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 dark:border-white/15 bg-white dark:bg-obsidian-900 shadow-2xl"
            >
              {/* Mock Browser Chrome */}
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-obsidian-950 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="hidden sm:flex items-center gap-2 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-obsidian-900 px-3 py-1 font-mono text-[11px] text-slate-500">
                  <Sparkles className="h-3 w-3 text-accent-blue" />
                  {demoProject.liveUrl}
                </div>
                <button
                  type="button"
                  onClick={() => setDemoProject(null)}
                  aria-label="Close live demo preview"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200 dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">
                  <img
                    src={demoProject.thumbnail}
                    alt={demoProject.name}
                    className="w-full max-h-[340px] object-cover"
                  />
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                      {demoProject.name}
                    </h3>
                    <span className="rounded-full bg-accent-blue/10 px-3 py-1 font-mono text-xs font-medium text-accent-blue">
                      {demoProject.category}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {demoProject.fullDescription}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Engineering Highlights
                  </h4>
                  <ul className="space-y-2">
                    {demoProject.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 dark:border-white/10 pt-5">
                  <Link
                    to={`/projects/${demoProject.slug}`}
                    onClick={() => setDemoProject(null)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/15 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-white hover:border-accent-blue/50"
                  >
                    Open Full Case Study
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  {demoProject.liveUrl.startsWith('/') ? (
                    <Link
                      to={demoProject.liveUrl}
                      onClick={() => setDemoProject(null)}
                      className="inline-flex items-center gap-2 rounded-xl bg-accent-gradient px-5 py-2.5 text-xs font-semibold text-white shadow-glow-sm"
                    >
                      Launch Live 3D Studio
                      <ExternalLink className="h-4 w-4" />
                    </Link>
                  ) : (
                    <a
                      href={demoProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-accent-gradient px-5 py-2.5 text-xs font-semibold text-white shadow-glow-sm"
                    >
                      Launch External App
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
