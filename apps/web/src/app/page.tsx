import Link from "next/link";

/**
 * Public landing page.
 */
export default function LandingPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <section className="max-w-2xl space-y-8 text-center">
        <div className="space-y-4">
          <h1 className="text-6xl font-bold tracking-tight text-white sm:text-7xl">
            Performo<span className="text-brand-500">.tech</span>
          </h1>
          <p className="text-xl text-slate-300 text-balance">
            Build and scale performant teams with clarity.
          </p>
        </div>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/login"
            className="rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="rounded-lg border border-slate-600 bg-slate-800/50 px-6 py-3 font-semibold text-white transition-colors hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:ring-offset-slate-900"
          >
            Create account
          </Link>
        </div>
      </section>
    </main>
  );
}
