import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[currentIndex];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (!project) {
    return (
      <main className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-5 pt-28 text-center">
        <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
          Project Not Found
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-400">
          The case study you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link
          to="/#projects"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent-gradient px-5 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </main>
    );
  }

  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <main className="pt-28 pb-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-accent-blue dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all projects
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-8 space-y-8"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-blue/10 px-3.5 py-1 font-mono text-xs font-semibold text-accent-blue dark:text-sky-400">
                <Layers className="h-3.5 w-3.5" />
                {project.category}
              </span>
              <span className="font-mono text-xs text-slate-500">Shipped {project.year}</span>
            </div>

            <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-5xl">
              {project.name}
            </h1>

            <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              {project.shortDescription}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {project.liveUrl.startsWith('/') ? (
                <Link
                  to={project.liveUrl}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent-gradient px-5 py-3 text-sm font-semibold text-white shadow-glow-sm"
                >
                  Launch Live Demo
                  <ExternalLink className="h-4 w-4" />
                </Link>
              ) : (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent-gradient px-5 py-3 text-sm font-semibold text-white shadow-glow-sm"
                >
                  Live Demo
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-white/15 bg-white dark:bg-obsidian-900 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-white hover:border-accent-blue/50"
              >
                <Github className="h-4 w-4" />
                View Repository
              </a>
            </div>
          </div>

          {/* Hero Showcase Image */}
          <div className="premium-card overflow-hidden p-2.5">
            <img
              src={project.thumbnail}
              alt={project.name}
              className="w-full rounded-xl object-cover max-h-[520px]"
            />
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-4">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="premium-card p-5 text-center">
                <p className="font-display text-2xl font-bold text-gradient sm:text-3xl">
                  {metric.value}
                </p>
                <p className="mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>

          {/* Architecture & Highlights */}
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-7 space-y-6">
              <div className="premium-card p-6 sm:p-8">
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Overview &amp; Engineering Architecture
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.fullDescription}
                </p>

                <h3 className="mt-6 mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Key Deliverables
                </h3>
                <ul className="space-y-3">
                  {project.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-blue" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="md:col-span-5 space-y-6">
              <div className="premium-card p-6">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500">
                  Technology Stack
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-obsidian-950 px-3 py-1.5 font-mono text-xs font-medium text-slate-800 dark:text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                to={`/projects/${nextProject.slug}`}
                className="premium-card group flex items-center justify-between p-6 hover:border-accent-blue/50"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-slate-500">
                    Next Case Study
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white group-hover:text-accent-blue transition-colors">
                    {nextProject.name}
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-accent-blue" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
