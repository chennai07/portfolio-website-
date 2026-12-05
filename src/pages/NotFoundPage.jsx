import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent-blue">404 Error</p>
      <h1 className="mt-3 font-display text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-slate-600 dark:text-slate-400">
        The route you requested isn&apos;t available. Return to the main portfolio to explore
        projects, skills, and experience.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent-gradient px-6 py-3 text-sm font-semibold text-white shadow-glow-sm"
      >
        <ArrowLeft className="h-4 w-4" />
        Return Home
      </Link>
    </main>
  );
}
