import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function PageLoader() {
  const [loading, setLoading] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!loading) return;
    const timer = setTimeout(() => setLoading(false), 950);
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', opacity: 0.95 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian-950 text-white"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="flex flex-col items-center gap-5"
          >
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-obsidian-900 shadow-glow-sm">
              <span className="font-display text-2xl font-bold tracking-tight text-gradient">
                VC
              </span>
              <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-full bg-accent-blue animate-ping" />
              <span className="absolute -bottom-1 -right-1 h-2.5 w-2.5 rounded-full bg-accent-blue" />
            </div>

            <div className="flex flex-col items-center gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-slate-400">
                Venkatesan C &bull; Portfolio
              </p>
              <div className="h-0.5 w-40 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full bg-accent-gradient"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
