import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Code2, Layers, Sparkles, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import SocialLinks from '../common/SocialLinks';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Animated Background Elements */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-70 dark:opacity-100 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_60%,transparent_100%)]" />
        <div className="absolute inset-0 bg-hero-glow" />
        <motion.div
          animate={{
            x: [0, 35, -20, 0],
            y: [0, -25, 20, 0],
            scale: [1, 1.08, 0.96, 1],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-accent-blue/20 blur-[120px] dark:bg-accent-blue/20"
        />
        <motion.div
          animate={{
            x: [0, -40, 25, 0],
            y: [0, 30, -20, 0],
            scale: [1, 0.94, 1.1, 1],
          }}
          transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-10 right-1/5 h-[28rem] w-[28rem] rounded-full bg-accent-violet/20 blur-[130px] dark:bg-accent-violet/20"
        />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Typography & CTAs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 space-y-7"
        >
          {/* Status + Professional Title Pill */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              {PERSONAL_INFO.availability}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-blue/30 bg-accent-blue/10 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-accent-blue dark:text-sky-400">
              <Terminal className="h-3.5 w-3.5" />
              {PERSONAL_INFO.title}
            </span>
          </motion.div>

          {/* Large Introduction */}
          <motion.div variants={itemVariants} className="space-y-3">
            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-6xl xl:text-[4.25rem] xl:leading-[1.06]">
              Hi, I&apos;m{' '}
              <span className="text-gradient inline-block">{PERSONAL_INFO.name}</span>
            </h1>
            <p className="font-display text-xl font-medium text-slate-700 dark:text-slate-300 sm:text-2xl">
              {PERSONAL_INFO.title} &mdash;{' '}
              <span className="text-slate-500 dark:text-slate-400">
                {PERSONAL_INFO.subtitle}
              </span>
            </p>
          </motion.div>

          {/* Compelling Intro */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg"
          >
            {PERSONAL_INFO.heroIntro}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-accent-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-glow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-md focus:outline-none focus:ring-2 focus:ring-accent-blue/60"
            >
              <span>View My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-obsidian-900/80 px-6 py-3.5 text-sm font-semibold text-slate-800 dark:text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-blue/60 hover:text-accent-blue dark:hover:text-sky-400"
            >
              Contact Me
            </button>
          </motion.div>

          {/* Social Links & Quick Stack */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-6 pt-3 border-t border-slate-200/80 dark:border-white/[0.08]"
          >
            <SocialLinks showEmail />
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-accent-violet" />
              <span>React &bull; TypeScript &bull; Node.js &bull; Three.js</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Creative Profile Card & Visual Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-[410px]">
            {/* Outer ambient border glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-[2rem] bg-gradient-to-tr from-accent-blue/40 via-accent-violet/30 to-cyan-400/30 opacity-60 blur-xl dark:opacity-75"
            />

            {/* Main Visual Card */}
            <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200/90 dark:border-white/15 bg-white dark:bg-obsidian-900 p-3 shadow-2xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-obsidian-950">
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.subtitle}`}
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-obsidian-950/15 to-transparent" />

                {/* Bottom Overlay Info */}
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-sky-400">
                      {PERSONAL_INFO.location}
                    </p>
                    <p className="font-display text-lg font-bold text-white">
                      {PERSONAL_INFO.name}
                    </p>
                  </div>
                  <span className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[11px] text-slate-200 backdrop-blur-md">
                    v2026.1
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Interactive Badge 1 */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-4 top-10 hidden sm:flex items-center gap-2.5 rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white/90 dark:bg-obsidian-900/90 px-3.5 py-2.5 shadow-xl backdrop-blur-xl"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-blue/15 text-accent-blue">
                <Code2 className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-white">Full-Stack</p>
                <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  React &bull; Node &bull; TS
                </p>
              </div>
            </motion.div>

            {/* Floating Interactive Badge 2 */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="absolute -right-4 bottom-20 hidden sm:flex items-center gap-2.5 rounded-2xl border border-slate-200/90 dark:border-white/15 bg-white/90 dark:bg-obsidian-900/90 px-3.5 py-2.5 shadow-xl backdrop-blur-xl"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-violet/15 text-accent-violet">
                <Layers className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-white">UI/UX &amp; 3D</p>
                <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  Motion &bull; WebGL
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.button
        type="button"
        onClick={() => scrollToSection('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-accent-blue dark:hover:text-white transition-colors md:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  );
}
