"use client";

import { useSession } from "@/lib/auth-client";

// Disable static generation for this page
export const dynamic = "force-dynamic";

/**
 * Simple placeholder for authenticated dashboard content.
 */
export default function DashboardPage() {
  const { data: session, isPending } = useSession();

  if (isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background">
        <div className="animate-pulse">
          <div className="h-8 w-32 rounded bg-slate-700" />
        </div>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background p-8">
        <div className="max-w-md text-center">
          <h2 className="text-2xl font-bold text-foreground">Access Denied</h2>
          <p className="mt-4 text-muted-foreground">
            You need to sign in to view the dashboard.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <h1 className="text-3xl font-bold text-card-foreground">Dashboard</h1>
            <p className="mt-2 text-muted-foreground">
              Welcome back, <span className="font-semibold text-brand-500">{session.user?.email}</span>!
            </p>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <h3 className="text-sm font-medium text-muted-foreground">Total Projects</h3>
              <p className="mt-2 text-3xl font-bold text-card-foreground">0</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <h3 className="text-sm font-medium text-muted-foreground">Active Tasks</h3>
              <p className="mt-2 text-3xl font-bold text-card-foreground">0</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
              <h3 className="text-sm font-medium text-muted-foreground">Team Members</h3>
              <p className="mt-2 text-3xl font-bold text-card-foreground">1</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
